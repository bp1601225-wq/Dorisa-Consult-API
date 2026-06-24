import { PrismaClient } from '../../src/generated/prisma/client';

export async function seedRoles(prisma: PrismaClient) {
  console.log('Seeding roles...');

  const roles = [
    { name: 'Admin' },
    { name: 'Client' },
    { name: 'Service Provider' },
    { name: 'Project Manager' },
    { name: 'Contractor' },
  ];

  const createdRoles = [];

  for (const role of roles) {
    const created = await prisma.role.create({
      data: role,
    });
    createdRoles.push(created);
  }

  console.log(`Inserted ${createdRoles.length} roles`);
  return createdRoles;
}