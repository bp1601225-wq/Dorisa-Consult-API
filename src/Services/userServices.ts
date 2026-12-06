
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

  async CreateUser(data: any) {

    const { name, email, password, role = "USER" } = data;

    const hashedPassword = await argon2.hash(password);

    return prisma.$transaction(async (tx) => {

      const user = await tx.user.create({
        data: {
          name,
          email: email.toLowerCase().trim(),
          role,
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
