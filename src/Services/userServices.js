import { prisma } from "../lib/prisma";
import argon2 from "argon2";
import { randomUUID } from "crypto";
export const UserService = {
    async GetAllUsers() {
        return prisma.user.findMany({
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                createdAt: true,
            },
        });
    },
    async CreateUser(data) {
        const { name, email, password, role = "SUPER_ADMIN" } = data;
        const normalizedEmail = email.toLowerCase().trim();
        // Check for existing email
        const existingUser = await prisma.user.findUnique({
            where: { email: normalizedEmail },
        });
        if (existingUser) {
            throw new Error("Email is already registered.");
        }
        const hashedPassword = await argon2.hash(password);
        return prisma.$transaction(async (tx) => {
            const user = await tx.user.create({
                data: {
                    id: randomUUID(),
                    name,
                    email: normalizedEmail,
                    role,
                    accountType: "PLATFORM_ADMIN",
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
    },
};
