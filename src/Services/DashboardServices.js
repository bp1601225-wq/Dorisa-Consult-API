import { prisma } from "../lib/prisma";
export const DashboardServices = async () => {
    const startOfMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
    const [totalUsers, totalEvents, totalSpeakers, totalSessions, newUsersThisMonth, recentEvents,] = await Promise.all([
        prisma.user.count(),
        prisma.event.count(),
        prisma.speakerAndProfiles.count(),
        prisma.session.count(),
        prisma.user.count({
            where: {
                createdAt: { gte: startOfMonth },
            },
        }),
        prisma.event.findMany({
            take: 5,
            orderBy: { createdAt: "desc" },
            select: {
                id: true,
                EventTitle: true,
                date: true,
                createdAt: true,
            },
        }),
    ]);
    return {
        totalUsers,
        totalEvents,
        totalSpeakers,
        totalSessions,
        newUsersThisMonth,
        recentEvents,
    };
};
