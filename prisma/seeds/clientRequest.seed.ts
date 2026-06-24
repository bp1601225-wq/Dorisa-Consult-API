import { PrismaClient, ClientRequestStatus } from '../../src/generated/prisma/client';
import { Faker, en } from '@faker-js/faker';

const faker = new Faker({ locale: [en] });

export async function seedClientRequests(
  prisma: PrismaClient,
  clientIds: string[],
  serviceIds: string[]
) {
  console.log('Seeding client requests...');

  const statuses: ClientRequestStatus[] = [
    'DRAFT',
    'PENDING',
    'ONGOING',
    'COMPLETED',
    'CHANGES_REQUESTED',
  ];

  const clientRequests = [];

  for (let i = 0; i < 100; i++) {
    const serviceId = serviceIds[i % serviceIds.length];
    const clientId = clientIds[i % clientIds.length];
    const status = statuses[i % statuses.length];

    clientRequests.push({
      serviceId,
      clientId,
      request_status: status,
    });
  }

  const createdClientRequests = [];
  for (const request of clientRequests) {
    const created = await prisma.clientRequest.create({
      data: request,
    });
    createdClientRequests.push(created);
  }

  console.log(`Inserted ${createdClientRequests.length} client requests`);
  return createdClientRequests;
}