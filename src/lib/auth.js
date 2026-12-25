import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma";
import argon2 from "argon2";
export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: "postgresql",
    }),
    basePath: "/dorisa-auth",
    secret: process.env.BETTER_AUTH_SECRET,
    emailAndPassword: {
        enabled: true,
        disableSignUp: true,
        password: {
            hash: async (password) => {
                return await argon2.hash(password);
            },
            verify: async ({ hash, password }) => {
                return await argon2.verify(hash, password);
            }
        }
    },
    user: {
        additionalFields: {
            role: {
                type: "string",
                required: false,
                defaultValue: "USER",
                input: false,
            },
        },
    },
    // advanced: {
    //   useSecureCookies: process.env.NODE_ENV === "production",
    //   defaultCookieAttributes: {
    //     httpOnly: true,
    //     secure: process.env.NODE_ENV === "production",
    //     sameSite: "lax",
    //   },
    // },
    session: {
        modelName: "authSession",
        expiresIn: 60 * 60 * 3 // 3 hours
    },
    trustedOrigins: [
        "http://localhost:5173",
    ],
});
