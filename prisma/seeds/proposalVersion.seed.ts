import { PrismaClient, VersionStatus } from '../../src/generated/prisma/client';
import { Faker, en } from '@faker-js/faker';

const faker = new Faker({ locale: [en] });

export async function seedProposalVersions(prisma: PrismaClient, proposalIds: string[]) {
  console.log('Seeding proposal versions...');

  const statuses: VersionStatus[] = ['PENDING', 'ACCEPTED', 'NEGOTIATING'];

  const proposalVersions = [];

  // Create 2-3 versions for each proposal
  for (const proposalId of proposalIds) {
    const numVersions = faker.number.int({ min: 1, max: 3 });
    for (let v = 1; v <= numVersions; v++) {
      const status = v === numVersions ? statuses[1] : statuses[0]; // Last version is accepted
      proposalVersions.push({
        proposalId,
        version: v,
        message: `Version ${v}: ${faker.lorem.sentence()}`,
        amount: faker.number.float({ min: 500, max: 50000, fractionDigits: 2 }),
        status,
      });
    }
  }

  const createdVersions = [];
  for (const version of proposalVersions) {
    const created = await prisma.proposalVersion.create({
      data: version,
    });
    createdVersions.push(created);
  }

  console.log(`Inserted ${createdVersions.length} proposal versions`);
  return createdVersions;
}