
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
      where: {
        id: data.id,
      },
      data: {
        EventTitle: data.EventTitle,
        date: data.date,
        description: data.description,
        ...(data.imageURL && { imageURL: data.imageURL }),
      },
    });

    if (Array.isArray(data.Links)) {
      for (const link of data.Links) {
        if (link.id) {
          await tx.eventLink.update({
            where: {
              id: link.id,
            },
            data: {
              LinkUrls: link.LinkUrls,
            },
          });
        } else {
          await tx.eventLink.create({
            data: {
              LinkUrls: link.LinkUrls,
              eventId: data.id,
            },
          });
        }
      }
    }

    return Events;
  });
},


async DeleteEvents(id:string){


const Events = await prisma.event.findUnique({
  where:{
    id
  }
})

if (!Events){
  throw new Error ("Events does not exists")
}

return prisma.event.delete({
  where:{
    id
  }
})



}


};
