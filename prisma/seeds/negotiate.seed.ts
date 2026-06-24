import { PrismaClient } from '../../src/generated/prisma/client';
import { Faker, en } from '@faker-js/faker';

const faker = new Faker({ locale: [en] });

export async function seedNegotiations(
  prisma: PrismaClient,
  data: Array<{
    clientId: string;
    client_request_id: string;
    proposal_id: string;
    serviceId: string;
  }>
) {
  console.log('Seeding negotiations...');

  const negotiations = data.map((item) => ({
    clientId: item.clientId,
    client_request_id: item.client_request_id,
    proposal_id: item.proposal_id,
    serviceId: item.serviceId,
    NegotiatingText: faker.lorem.paragraph(),
  }));

  const createdNegotiations = [];
  for (const negotiation of negotiations) {
    const created = await prisma.negotiate.create({
      data: negotiation,
    });
    createdNegotiations.push(created);
  }

  console.log(`Inserted ${createdNegotiations.length} negotiations`);
  return createdNegotiations;
}