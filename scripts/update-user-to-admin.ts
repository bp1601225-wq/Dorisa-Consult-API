import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from '../src/generated/prisma/client';

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error("DATABASE_URL must be set");
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: databaseUrl }),
});

async function updateUserToAdmin() {
  // First, find the Admin role
  const adminRole = await prisma.role.findFirst({
    where: { name: 'Admin' }
  });

  if (!adminRole) {
    console.log('Admin role not found!');
    await prisma.$disconnect();
    return;
  }

  // Find or create user with email info@grace.com
  let user = await prisma.user.findUnique({
    where: { email: 'info@grace.com' }
  });

  if (user) {
    // Update existing user's role to Admin
    user = await prisma.user.update({
      where: { id: user.id },
      data: { roleId: adminRole.id }
    });
    console.log(`\n✅ Updated user to Admin:`);
    console.log(`  Email: ${user.email}`);
    console.log(`  Name: ${user.fullName}`);
    console.log(`  Role: Admin`);
  } else {
    // Create new user with Admin role
    user = await prisma.user.create({
      data: {
        email: 'info@grace.com',
        password: '$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW', // "password" hashed
        fullName: 'Grace Admin',
        firstName: 'Grace',
        lastName: 'Admin',
        roleId: adminRole.id
      }
    });
    console.log(`\n✅ Created new Admin user:`);
    console.log(`  Email: ${user.email}`);
    console.log(`  Name: ${user.fullName}`);
    console.log(`  Role: Admin`);
    console.log(`  Password: password`);
  }

  await prisma.$disconnect();
}

updateUserToAdmin().catch(console.error);