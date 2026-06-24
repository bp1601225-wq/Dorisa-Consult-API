import { TicketPriority, TicketStatus } from "../generated/prisma/client";
import { prisma } from "../prisma/client";
import { RoleBasedFetched } from "../utils/helperFunctions";

export const TicketServices = {

async GetAllTickets(user:any){

return prisma.tickets.findMany({


    where:{
...RoleBasedFetched.BuildTicketsWhere(user)
    },

    select:{
        id:true,
        ticketNumber:true,
        title:true,
        description:true,
        status:true,
        priority:true,
        createdAt:true,
    
        
        user:{
            select:{
                fullName:true,
                firstName:true,
                lastName:true,
                email:true,
                phone:true,
                country:true
            }
        },

        project:{
            select:{
                service:{
                    select:{
                        ServiceName:true
                    }
                }
            }
        }
    },

    orderBy:{
        createdAt:"desc"
    }
})



},

async CreateTicket(data:any){

    let {ticketNumber, title, description, priority,  status, userId} = data

let TKT_NO = `TKT-${Date.now()}-${Math.floor(Math.random() *    1000)}`; 

ticketNumber = TKT_NO

return prisma.tickets.create({
        data:{
            ticketNumber,
            title,
            description,
            priority,
            status,
            userId
        }
    })
},


async updateTicketStatus(id:string, status:TicketStatus){
return prisma.tickets.update({
    where:{
        id
    },
    data:{
        status
    }
})

},

async updateTicketPriority(id:string, priority:TicketPriority){
return prisma.tickets.update({
    where:{
        id
    },
    data:{
        priority
    }
})

},

async deleteTicket (id:string){
    return prisma.tickets.delete({
        where:{
            id
        }
    })
},

async GetTicketById(id: string) {
  return prisma.tickets.findUnique({
    where: {
      id
    },
    select: {
      id: true,
      ticketNumber: true,
      title: true,
      description: true,
      status: true,
      priority: true,
      createdAt: true,

      user: {
        select: {
          fullName: true,
          firstName: true,
          lastName: true,
          email: true,
          phone: true,
          country: true
        }
      },

      project: {
        select: {
          service: {
            select: {
              ServiceName: true
            }
          }
        }
      },

    comments: {

  select: {
    id: true,
    message: true,
    // createdAt: true,

    user: {
      select: {
        fullName: true,
        firstName: true,
        lastName: true
      }
    }
  }
}
    }
  });
},

// ticket comment

async Ticketscomments(ticketId:string, userId:string, message:string){
return prisma.ticketComments.create({
data:{
ticketId,
userId,
message
}
})
},



async DeleteTicketComment(id:string){
return prisma.ticketComments.delete({
    where:{id}
})
},

async UpdateTicketComment(id:string, message:string){
  return prisma.ticketComments.update({
    where:{
        id
    }, data:{
        message
    }
  })
}

}