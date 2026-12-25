import "dotenv/config";
import { prisma } from "../lib/prisma";
async function main() {
    await prisma.$transaction([
        prisma.authSession.deleteMany(),
        prisma.account.deleteMany(),
        prisma.user.deleteMany(),
    ]);
    console.log("All users, accounts and sessions deleted.");
}
main()
    .catch(console.error)
    .finally(async () => {
    await prisma.$disconnect();
});
//  npx tsx src/scripts/CreateUsers.ts
// npx tsx src/scripts/DeleteUsers.ts
