import { PrismaClient, serviceStatus } from '../../src/generated/prisma/client';
import { Faker, en } from '@faker-js/faker';

const faker = new Faker({ locale: [en] });

export async function seedServices(prisma: PrismaClient, serviceProviderIds: string[]) {
  console.log('Seeding services...');

  const serviceNames = [
    'Web Development',
    'Mobile App Development',
    'UI/UX Design',
    'Cloud Infrastructure Setup',
    'Database Design',
    'API Development',
    'DevOps Consulting',
    'Security Audit',
    'Performance Optimization',
    'Software Architecture',
    'Data Analytics',
    'Machine Learning Integration',
    'Blockchain Development',
    'IoT Solutions',
    'Quality Assurance',
    'Project Management',
    'Technical Writing',
    'System Integration',
    'Legacy System Migration',
    'E-commerce Solutions',
    'Content Management System',
    'CRM Implementation',
    'ERP Development',
    'Payment Gateway Integration',
    'Third-party API Integration',
    'Microservices Architecture',
    'Serverless Application Development',
    'Real-time Communication Systems',
    'Video Streaming Platform',
    'Social Media Integration',
  ];

  const services = serviceNames.map((name, index) => {
    const description = faker.lorem.paragraph();
    return {
      clientId: serviceProviderIds[index % serviceProviderIds.length],
      ServiceName: name,
      Description: description,
      status: (index % 5 === 0 ? 'INACTIVE' : 'ACTIVE') as serviceStatus,
    };
  });

  const createdServices = [];
  for (const service of services) {
    const created = await prisma.services.create({
      data: service,
    });
    createdServices.push(created);
  }

  console.log(`Inserted ${createdServices.length} services`);
  return createdServices;
}