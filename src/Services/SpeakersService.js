import { prisma } from "../lib/prisma";
export const DorisaSpeakersServices = {
    // GET ALL SPEAKERS
    async GetAllSpeakers() {
        return prisma.speakerAndProfiles.findMany({
            select: {
                id: true,
                Edition: true,
                SpeakerImageURL: true,
                SpeakerName: true,
                Qualification: true,
                Biography: true,
                Event: {
                    select: {
                        id: true,
                        description: true,
                        EventTitle: true,
                    },
                },
            },
        });
    },
    // CREATE SPEAKER
    async CreateSpeaker(data) {
        return prisma.speakerAndProfiles.create({
            data: {
                EventId: data.EventId,
                Edition: data.Edition,
                SpeakerImageURL: data.SpeakerImageURL,
                SpeakerName: data.SpeakerName,
                Qualification: data.Qualification,
                Biography: data.Biography,
            },
        });
    },
    // UPDATE SPEAKER
    async UpdateSpeaker(data) {
        return prisma.speakerAndProfiles.update({
            where: {
                id: data.id,
            },
            data: {
                EventId: data.EventId,
                Edition: data.Edition,
                SpeakerImageURL: data.SpeakerImageURL,
                SpeakerName: data.SpeakerName,
                Qualification: data.Qualification,
                Biography: data.Biography,
            },
        });
    },
    // DELETE SPEAKER
    async DeleteSpeakers(id) {
        return prisma.speakerAndProfiles.delete({
            where: {
                id,
            },
        });
    },
};
