import { PrismaClient, TicketPriority, TicketStatus } from '../../src/generated/prisma/client';
import { Faker, en } from '@faker-js/faker';

const faker = new Faker({ locale: [en] });

export async function seedTickets(
  prisma: PrismaClient,
  userIds: string[],
  projectIds: string[]
) {
  console.log('Seeding tickets...');

  const priorities: TicketPriority[] = ['HIGH', 'MEDIUM', 'LOW'];
  const statuses: TicketStatus[] = [
    'OPEN',
    'IN_PROGRESS',
    'WAITING_FOR_CLIENT',
    'RESOLVED',
    'CLOSED',
  ];

  const tickets = [];
  const usedTicketNumbers = new Set<string>();

  for (let i = 0; i < 50; i++) {
    const userId = userIds[i % userIds.length];
    const projectId = projectIds.length > 0 ? projectIds[i % projectIds.length] : null;

    let ticketNumber: string;
    do {
      ticketNumber = `TKT-${faker.string.alphanumeric(6).toUpperCase()}`;
    } while (usedTicketNumbers.has(ticketNumber));
    usedTicketNumbers.add(ticketNumber);

    const status = statuses[i % statuses.length];
    const priority = priorities[i % priorities.length];

    tickets.push({
      ticketNumber,
      userId,
      title: faker.lorem.sentence(),
      description: faker.lorem.paragraph(),
      priority,
      status,
      assignedTo: faker.helpers.maybe(() => faker.person.fullName(), { probability: 0.5 }),
      projectId,
    });
  }

  const createdTickets = [];
  for (const ticket of tickets) {
    const created = await prisma.tickets.create({
      data: ticket,
    });
    createdTickets.push(created);
  }

  console.log(`Inserted ${createdTickets.length} tickets`);
  return createdTickets;
}