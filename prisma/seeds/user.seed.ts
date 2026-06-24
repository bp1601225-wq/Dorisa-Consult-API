import { PrismaClient, UserTypeEnum } from '../../src/generated/prisma/client';
import { Faker, en } from '@faker-js/faker';

const faker = new Faker({ locale: [en] });

export async function seedUsers(prisma: PrismaClient, roleIds: { id: string; name: string }[]) {
  console.log('Seeding users...');

  const users = [];
  const clientRole = roleIds.find((r) => r.name === 'Client');
  const serviceProviderRole = roleIds.find((r) => r.name === 'Service Provider');
  const adminRole = roleIds.find((r) => r.name === 'Admin');
  const projectManagerRole = roleIds.find((r) => r.name === 'Project Manager');
  const contractorRole = roleIds.find((r) => r.name === 'Contractor');

  if (!clientRole || !serviceProviderRole || !adminRole || !projectManagerRole || !contractorRole) {
    throw new Error('Required roles not found. Please seed roles first.');
  }

  // Create 50 users with different roles
  for (let i = 0; i < 50; i++) {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const email = faker.internet.email({ firstName, lastName }).toLowerCase();

    let roleId: string;
    let type: UserTypeEnum | undefined;
    let companyName: string | undefined;
    let contactPerson: string | undefined;
    let companyWebsite: string | undefined;
    let industry: string | undefined;

    // Distribute users across roles
    if (i < 5) {
      roleId = adminRole.id;
    } else if (i < 15) {
      roleId = clientRole.id;
      type = i % 2 === 0 ? 'INDIVIDUAL' : 'CORPORATE';
      if (type === 'CORPORATE') {
        companyName = faker.company.name();
        contactPerson = `${firstName} ${lastName}`;
        companyWebsite = faker.internet.url();
        industry = faker.company.buzzPhrase().split(' ')[0];
      }
    } else if (i < 35) {
      roleId = serviceProviderRole.id;
      type = i % 2 === 0 ? 'INDIVIDUAL' : 'CORPORATE';
      if (type === 'CORPORATE') {
        companyName = faker.company.name();
        contactPerson = `${firstName} ${lastName}`;
        companyWebsite = faker.internet.url();
        industry = faker.company.buzzPhrase().split(' ')[0];
      }
    } else if (i < 45) {
      roleId = projectManagerRole.id;
    } else {
      roleId = contractorRole.id;
    }

    users.push({
      email,
      phone: faker.phone.number(),
      password: '$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW', // "password" hashed
      country: faker.location.country(),
      companyName,
      contactPerson,
      fullName: `${firstName} ${lastName}`,
      firstName,
      middleName: faker.person.middleName(),
      lastName,
      companyWebsite,
      industry,
      type,
      roleId,
    });
  }

  const createdUsers = [];
  for (const user of users) {
    const created = await prisma.user.create({
      data: user,
    });
    createdUsers.push(created);
  }

  console.log(`Inserted ${createdUsers.length} users`);
  return createdUsers;
}