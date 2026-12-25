import { prisma } from "../lib/prisma";
export async function isAdmin(userId) {
    const user = await prisma.user.findUnique({
        where: {
            id: userId,
        },
        select: {
            role: true,
        },
    });
    if (!user) {
        throw new Error("User does not exist");
    }
    if (user.role !== "ADMIN") {
        throw new Error("Access denied");
    }
    return true;
}
