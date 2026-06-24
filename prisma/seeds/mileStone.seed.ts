import { PrismaClient, MileStoneStatus } from '../../src/generated/prisma/client';
import { Faker, en } from '@faker-js/faker';

const faker = new Faker({ locale: [en] });

export async function seedMileStones(prisma: PrismaClient, projectIds: string[]) {
  console.log('Seeding milestones...');

  const statuses: MileStoneStatus[] = ['PENDING', 'IN_PROGRESS', 'COMPLETED'];

  const mileStones = [];

  // Create 2-4 milestones per project
  for (const projectId of projectIds) {
    const numMileStones = faker.number.int({ min: 2, max: 4 });
    for (let i = 0; i < numMileStones; i++) {
      const status = statuses[i % statuses.length];
      mileStones.push({
        title: `Milestone ${i + 1}: ${faker.lorem.words(3)}`,
        description: faker.lorem.paragraph(),
        projectId,
        amount: faker.number.int({ min: 1000, max: 10000 }),
        status,
      });
    }
  }

  const createdMileStones = [];
  for (const mileStone of mileStones) {
    const created = await prisma.mileStone.create({
      data: mileStone,
    });
    createdMileStones.push(created);
  }

  console.log(`Inserted ${createdMileStones.length} milestones`);
  return createdMileStones;
}