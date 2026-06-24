import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from '../src/generated/prisma/client';
import {
  seedRoles,
  seedUsers,
  seedServices,
  seedClientRequests,
  seedProposals,
  seedProposalVersions,
  seedNegotiations,
  seedProjects,
  seedMileStones,
  seedInvoices,
  seedTickets,
  seedTicketComments,
} from './seeds';

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error("DATABASE_URL must be set before creating PrismaClient");
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: databaseUrl }),
});

async function main() {
  console.log('Starting database seed...');

  // Clean up existing data (in reverse order of dependencies)
  console.log('Cleaning up existing data...');
  await prisma.ticketComments.deleteMany();
  await prisma.tickets.deleteMany();
  await prisma.invoice.deleteMany();
  await prisma.mileStone.deleteMany();
  await prisma.project.deleteMany();
  await prisma.negotiate.deleteMany();
  await prisma.proposalVersion.deleteMany();
  await prisma.proposal.deleteMany();
  await prisma.clientRequest.deleteMany();
  await prisma.services.deleteMany();
  await prisma.user.deleteMany();
  await prisma.role.deleteMany();
  console.log('Cleanup completed.');

  // 1. Seed roles (no dependencies)
  const roles = await seedRoles(prisma);

  // 2. Seed users (depends on roles)
  const users = await seedUsers(prisma, roles);

  // Filter users by role for later use
  const clientRole = roles.find((r) => r.name === 'Client');
  const serviceProviderRole = roles.find((r) => r.name === 'Service Provider');

  const clientUsers = users.filter((u) => u.roleId === clientRole?.id);
  const serviceProviderUsers = users.filter((u) => u.roleId === serviceProviderRole?.id);

  // 3. Seed services (depends on service provider users)
  const serviceProviderIds = serviceProviderUsers.map((u) => u.id);
  const services = await seedServices(prisma, serviceProviderIds);

  // 4. Seed client requests (depends on clients and services)
  const clientIds = clientUsers.map((u) => u.id);
  const serviceIds = services.map((s) => s.id);
  const clientRequests = await seedClientRequests(prisma, clientIds, serviceIds);

  // Prepare data for proposals with all required foreign keys
  const clientRequestsWithDetails = clientRequests.map((cr, index) => ({
    id: cr.id,
    client_request_id: cr.id,
    service_id: cr.serviceId,
    client_id: cr.clientId,
  }));

  // 5. Seed proposals (depends on client requests, services, and clients)
  const proposals = await seedProposals(prisma, clientRequestsWithDetails);

  // 6. Seed proposal versions (depends on proposals)
  const proposalIds = proposals.map((p) => p.id);
  await seedProposalVersions(prisma, proposalIds);

  // 7. Seed negotiations (depends on clients, client requests, proposals, and services)
  const negotiationData = proposals
    .filter((p) => p.status === 'NEGOTIATING')
    .map((p) => ({
      clientId: p.client_id,
      client_request_id: p.client_request_id,
      proposal_id: p.id,
      serviceId: p.service_id,
    }));
  await seedNegotiations(prisma, negotiationData);

  // 8. Seed projects (depends on client requests, services, proposals, and clients)
  const projectData = proposals
    .filter((p) => p.status === 'ACCEPTED')
    .slice(0, 40)
    .map((p) => ({
      client_request_id: p.client_request_id,
      service_id: p.service_id,
      proposal_id: p.id,
      client_id: p.client_id,
    }));
  const projects = await seedProjects(prisma, projectData);

  // 9. Seed milestones (depends on projects)
  const projectIds = projects.map((p) => p.id);
  const milestones = await seedMileStones(prisma, projectIds);

  // 10. Seed invoices (depends on projects and milestones)
  const invoiceData = milestones.map((m) => ({
    projectId: m.projectId,
    mileStoneId: m.id,
  }));
  await seedInvoices(prisma, invoiceData);

  // 11. Seed tickets (depends on users and projects)
  const userIds = users.map((u) => u.id);
  const tickets = await seedTickets(prisma, userIds, projectIds);

  // 12. Seed ticket comments (depends on tickets and users)
  const ticketCommentData = tickets.slice(0, 100).map((t) => ({
    ticketId: t.id,
    userId: userIds[Math.floor(Math.random() * userIds.length)],
  }));
  await seedTicketComments(prisma, ticketCommentData);

  console.log('Seed completed successfully.');
}

main()
  .catch((e) => {
    console.error('Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });