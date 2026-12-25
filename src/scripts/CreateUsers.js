import "dotenv/config";
import argon2 from "argon2";
import { randomUUID } from "crypto";
import { prisma } from "../lib/prisma";
async function main() {
    const hashedPassword = await argon2.hash(process.env.ADMIN_PASSWORD);
    const admin = await prisma.$transaction(async (tx) => {
        const user = await tx.user.create({
            data: {
                name: process.env.ADMIN_NAME,
                email: process.env.ADMIN_EMAIL,
                role: "ADMIN",
            },
        });
        await tx.account.create({
            data: {
                id: randomUUID(),
                accountId: user.id,
                providerId: "credential",
                userId: user.id,
                password: hashedPassword,
            },
        });
        return user;
    });
    console.log("Admin created:", admin.email);
}
main()
    .catch(console.error)
    .finally(async () => {
    await prisma.$disconnect();
});
