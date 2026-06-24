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

async function getAdminUsers() {
  const adminUsers = await prisma.user.findMany({
    where: {
      role: {
        name: 'Admin'
      }
    },
    select: {
      email: true,
      password: true,
      fullName: true,
      phone: true
    }
  });

  console.log('\n=== Admin Users ===');
  console.log('Password for all users: password\n');
  adminUsers.forEach((user, index) => {
    console.log(`Admin ${index + 1}:`);
    console.log(`  Email: ${user.email}`);
    console.log(`  Name: ${user.fullName}`);
    console.log(`  Phone: ${user.phone}`);
    console.log(`  Password: password`);
    console.log('');
  });

  await prisma.$disconnect();
}

getAdminUsers().catch(console.error);