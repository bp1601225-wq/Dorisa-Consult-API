import { PrismaClient } from '../../src/generated/prisma/client';
import { Faker, en } from '@faker-js/faker';

const faker = new Faker({ locale: [en] });

export async function seedTicketComments(
  prisma: PrismaClient,
  data: Array<{ ticketId: string; userId: string }>
) {
  console.log('Seeding ticket comments...');

  const comments = data.map((item) => ({
    ticketId: item.ticketId,
    userId: item.userId,
    message: faker.lorem.paragraph(),
  }));

  const createdComments = [];
  for (const comment of comments) {
    const created = await prisma.ticketComments.create({
      data: comment,
    });
    createdComments.push(created);
  }

  console.log(`Inserted ${createdComments.length} ticket comments`);
  return createdComments;
}