import { prisma } from "../lib/prisma";
export const DorisaSessionService = {
    async GetAllSessions() {
        return prisma.session.findMany({
            select: {
                id: true,
                title: true,
                description: true,
                YoutubeLink: true,
                details: {
                    select: {
                        id: true,
                        ProgrameName: true,
                        Edition: true,
                        PoweredBy: true,
                        Date: true,
                    },
                },
            },
            orderBy: {
                createdAt: "desc"
            }
        });
    },
    async CreateSession(data) {
        return prisma.session.create({
            data: {
                title: data.title,
                description: data.description,
                YoutubeLink: data.YoutubeLink,
                details: {
                    create: data.details,
                },
            },
        });
    },
    async EditSessions(data) {
        const { id, details, ...sessionData } = data;
        return prisma.$transaction([
            prisma.session.update({
                where: { id },
                data: sessionData,
            }),
            ...(details ?? []).map((item) => prisma.sessionItem.update({
                where: { id: item.id },
                data: {
                    ProgrameName: item.ProgrameName,
                    Edition: item.Edition,
                    PoweredBy: item.PoweredBy,
                    Date: item.Date,
                },
            })),
        ]);
    },
    async DeleteSession(id) {
        return prisma.session.delete({
            where: {
                id,
            },
        });
    },
};
