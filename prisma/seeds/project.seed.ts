import { PrismaClient, ProjectStatus } from '../../src/generated/prisma/client';
import { Faker, en } from '@faker-js/faker';

const faker = new Faker({ locale: [en] });

export async function seedProjects(
  prisma: PrismaClient,
  data: Array<{
    client_request_id: string;
    service_id: string;
    proposal_id: string;
    client_id: string;
  }>
) {
  console.log('Seeding projects...');

  const statuses: ProjectStatus[] = [
    'PLANNING',
    'IN_PROGRESS',
    'ON_HOLD',
    'COMPLETED',
    'CANCELLED',
  ];

  const projects = [];

  // Use only the available data without exceeding bounds
  const numProjects = Math.min(data.length, 40);
  for (let i = 0; i < numProjects; i++) {
    const item = data[i];
    const status = statuses[i % statuses.length];
    const endDate =
      status === 'COMPLETED' || status === 'CANCELLED'
        ? faker.date.past({ years: 1 })
        : faker.date.future({ years: 1 });

    projects.push({
      client_request_id: item.client_request_id,
      service_id: item.service_id,
      proposal_id: item.proposal_id,
      client_id: item.client_id,
      title: faker.company.buzzPhrase(),
      projectStatus: status,
      endDate,
      progress: status === 'COMPLETED' ? 100 : faker.number.int({ min: 0, max: 99 }),
    });
  }

  const createdProjects = [];
  for (const project of projects) {
    const created = await prisma.project.create({
      data: project,
    });
    createdProjects.push(created);
  }

  console.log(`Inserted ${createdProjects.length} projects`);
  return createdProjects;
}