
import { prisma } from "../lib/prisma";

export const DorisaEventsServices = {

  // GET ALL EVENTS
  async GetAllEvents() {
    return prisma.event.findMany({
      select: {
        id: true,
        imageURL: true,
        date: true,
        EventTitle: true,
        description: true,
        Links: {
          select: {
            id: true,
            LinkUrls: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  },

  // GET EVENT BY ID
  async GetEventById(id: string) {
    return prisma.event.findUnique({
      where: { id },
      include: {
        Links: true,
      },
    });
  },

  // CREATE EVENT
 async CreateEvents(data: any) {
  return prisma.event.create({
    data: {
      EventTitle: data.EventTitle,
      date: data.date,
      description: data.description,
      imageURL: data.imageURL,

      Links: {
        create: data.Links.map((link: any) => ({
          LinkUrls: link.LinkUrls,
        })),
      },
    },
    include: {
      Links: true,
    },
  });
},

async UpdateEvents(data: any) {

  return prisma.$transaction(async (tx) => {

    const Events = await tx.event.update({
      where: { id: data.id },
      data: {
        EventTitle: data.EventTitle,
        date: data.date,
        description: data.description,
        imageURL: data.imageURL,
      },
    });

    for (const link of data.Links) {
      await tx.eventLink.update({
        where: { id: link.id },
        data: {
          LinkUrls: link.LinkUrls,
        },
      });
    }

    return Events;
  });

}


};
