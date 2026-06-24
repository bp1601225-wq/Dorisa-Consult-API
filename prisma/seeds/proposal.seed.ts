import { PrismaClient, ProposalStatus } from '../../src/generated/prisma/client';
import { Faker, en } from '@faker-js/faker';

const faker = new Faker({ locale: [en] });

export async function seedProposals(
  prisma: PrismaClient,
  clientRequestsWithDetails: Array<{
    id: string;
    client_request_id: string;
    service_id: string;
    client_id: string;
  }>
) {
  console.log('Seeding proposals...');

  const statuses: ProposalStatus[] = [
    'PENDING',
    'APPROVED',
    'DECLINED',
    'NEGOTIATING',
    'ACCEPTED',
  ];

  const proposals = [];

  for (let i = 0; i < 80; i++) {
    const request = clientRequestsWithDetails[i % clientRequestsWithDetails.length];
    const status = statuses[i % statuses.length];

    proposals.push({
      client_request_id: request.client_request_id,
      service_id: request.service_id,
      client_id: request.client_id,
      scope: faker.lorem.paragraph(),
      deliverables: faker.lorem.paragraph(),
      timeline: `${faker.number.int({ min: 1, max: 12 })} ${faker.helpers.arrayElement(['weeks', 'months'])}`,
      pricing: faker.number.int({ min: 500, max: 50000 }),
      status,
      termsAndConditions: faker.lorem.paragraphs(2),
      contract_id: status === 'ACCEPTED' ? faker.string.uuid() : null,
    });
  }

  const createdProposals = [];
  for (const proposal of proposals) {
    const created = await prisma.proposal.create({
      data: proposal,
    });
    createdProposals.push(created);
  }

  console.log(`Inserted ${createdProposals.length} proposals`);
  return createdProposals;
}