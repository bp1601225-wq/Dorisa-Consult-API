import { ProposalController } from "../controllers/proposalController";
import { Prisma } from "../generated/prisma/client/browser";
import { prisma } from "../prisma/client";
import { RoleBasedFetched } from "../utils/helperFunctions";



// RoleBased Dashboard access

export async function OverallKPIDashboardService(user?:any) {
  
    const filters = RoleBasedFetched.BuildDashBoardFilters(user);
  
  const [
    clientRequestStatus,

    totalService,
    activeServices,

    totalClients,

    totalRevenue,

    totalApprovedProposals,

    // NEGOTIATION
    totalNegotiation,
    proposalNegotiation, // total proposals under negotiation

    negotiateVersions,

    // MILESTONE
    totalMileStones,
    completedMileStones,
    progressMileStoneCount,
    PendingMileStoneCount,

    totalInvoices,

    paidInvoiceAmount, 
    overdueInvoices,
    pendingInvoiceAmount,
    overdueInvoiceAmount, 
    completedInvoiceAmount,


// ClientRequest KPI
    totalClientRequest,
    PendingRequest,
    OngoingRequest,
    CompletedRequest,




    // Projects KPI

    totalProjects,

    recentProjects,

// count all pending invoice count
pendingInvoiceCount,


//  Revision KPI

proposalsCount,

proposalsIncludedVersion,

// Tickets Dashboard Module for display

TotalTickets,
OpenedTickets,
InProgressTickets,
ClosedTickets

// WaitingTickets

// Ticket BackLog Rate







  ] = await Promise.all([


await prisma.clientRequest.findMany({

  where: {
  ...filters.clientRequests
  },
  select: {
    // id: true,
    request_status: true,
    service: {
      select: {
        ServiceName: true,
      },
    },
  },
}),




    prisma.services.count({
      where: filters.services,
    }),

    prisma.services.count({
      where: {
        ...filters.services,
        status: "ACTIVE",
      },
    }),

    prisma.user.count({
      where: {
        role: {
          name: "Client",
        },
      },
    }),

    prisma.mileStone.aggregate({
      _sum: { amount: true },
      where: filters.mileStone,
    }),


    prisma.proposal.count({
      where: {
        ...filters.proposals,
        status: "APPROVED",
      },
    }),

    // Number of negotiation
    prisma.negotiate.count({
      where: filters.negotiations,
    }),

    //  Proposals under negotiation
    prisma.proposal.count({
      where: {
        ...filters.proposals,
        status: "NEGOTIATING",
      },
    }),


    // Verions of proposal from negotiating
    prisma.proposalVersion.count(),

  
    // MileStones
    prisma.mileStone.count({
      where: filters.mileStone,
    }),

    prisma.mileStone.count({
      where: {
        ...filters.mileStone,
        status: "COMPLETED",
      },
    }),

    prisma.mileStone.count({
      where: {
        ...filters.mileStone,
        status: "IN_PROGRESS",
      },
    }),

    prisma.mileStone.count({
      where: {
        ...filters.mileStone,
        status: "PENDING",
      },
    }),



    prisma.invoice.count({
      where: filters.invoices,
    }),

    // PAID AMOUNT
    prisma.mileStone.aggregate({
      _sum: { amount: true },
      where: {
        ...filters.mileStone,
        Invoice: {
          some: { status: "PAID" },
        },
      },
    }),

    // OVERDUE INVOICE COUNT
    prisma.invoice.count({
      where: {
        ...filters.invoices,
        status: "OVERDUE",
      },
    }),

    // PENDING AMOUNT
    prisma.mileStone.aggregate({
      _sum: { amount: true },
      where: {
        ...filters.mileStone,
        Invoice: {
          some: { status: "PENDING" },
        },
      },
    }),

    // OVERDUE AMOUNT
    prisma.mileStone.aggregate({
      _sum: { amount: true },
      where: {
        ...filters.mileStone,
        Invoice: {
          some: { status: "OVERDUE" },
        },
      },
    }),


    // COMPLETED INVOICE AMOUNT
    prisma.mileStone.aggregate({
      _sum: {
        amount: true,
      },
      where: {
        ...filters.mileStone,
        status: "COMPLETED",
      },
    }),



    // CLIENT REQUEST COUNT
    prisma.clientRequest.count({
      where: filters.clientRequests,
    }),

    prisma.clientRequest.count({
      where: {
        ...filters.clientRequests,
        request_status: "PENDING",
      },
    }),

    prisma.clientRequest.count({
      where: {
        ...filters.clientRequests,
        request_status: "ONGOING",
      },
    }),

    prisma.clientRequest.count({
      where: {
        ...filters.clientRequests,
        request_status: "COMPLETED",
      },
    }),

    // total project
    prisma.project.count({
      where: { ...filters.projects },
    }),

    // recent projects
    prisma.project.findMany({
      where: filters.projects,
      select:{
service:{
  select:{
    ServiceName:true,
    clientRequest:{
      select:{
        client:{
          select:{
            email:true,
            phone:true
          }
        }
      }
    }
  }


}
   
},
      orderBy:{
        createdAt:"desc"
      },

    }),

prisma.invoice.count({
  where: {
    ...filters.invoices,
    status: "PENDING",
  },
}),

prisma.proposal.count({
  where: filters.proposals,
}),

prisma.proposal.count({
  where: {
    ...filters.proposals,
    versions: {
      some: {},
    },
  },
}),


// Tickets
prisma.tickets.count({
  where:{
    ...filters.tickets
  }
}),

prisma.tickets.count({

  where:{
    ...filters.tickets,
    status:"OPEN"
  }
}),

prisma.tickets.count({
  where:{
    ...filters.tickets,
    status:"IN_PROGRESS"
  }
}),


prisma.tickets.count({
  where:{
    ...filters.tickets,
    status:"CLOSED"
  }
}),



  ]);

    // Derived Completed Service
const ServicePerformance = (completedMileStones / totalMileStones) * 100



// payment KPI calculation
const payment = paidInvoiceAmount._sum.amount ?? 0;
const totalAmt = totalRevenue._sum.amount ?? 0;

const paymentRate =
  totalAmt === 0 ? 0 : (payment / totalAmt) * 100;


  const pendingAmt = pendingInvoiceAmount._sum.amount ?? 0;
const overdueAmt = overdueInvoiceAmount._sum.amount ?? 0;

const oustandingRate =
  totalAmt === 0
    ? 0
    : ((pendingAmt + overdueAmt) / totalAmt) * 100;




    // Reveison
const revisionRate =
  proposalsCount > 0
    ? (proposalsIncludedVersion / proposalsCount) * 100
    : 0;
    

    // Back Log 
  const Requestbacklog = PendingRequest + OngoingRequest

  const RequestBacklogRate = totalClientRequest ? (Requestbacklog / totalClientRequest) * 100 : 0

  return {
    clientRequestStatus,
    totalService,
    activeServices,
    totalClients,

    totalRevenue: totalRevenue._sum.amount ?? 0,

    totalApprovedProposals,


    // NEGOTIATION
    totalNegotiation,
    proposalNegotiation,
    negotiateVersions,



    // MILESTONES
    totalMileStones,
    completedMileStones,
    progressMileStoneCount,
    PendingMileStoneCount,

    // INVOICES
    totalInvoices,
   

    // Client Request
    totalClientRequest, 
    PendingRequest,
    OngoingRequest,
    CompletedRequest,
    

    paidInvoiceAmount: paidInvoiceAmount._sum.amount ?? 0,
    pendingInvoiceAmount: pendingInvoiceAmount._sum.amount ?? 0,
    overdueInvoiceAmount: overdueInvoiceAmount._sum.amount ?? 0,
    completedInvoiceAmount:completedInvoiceAmount._sum.amount ?? 0,


    overdueInvoices,
    totalProjects,

    // recent projects
    // recentProjects:recentProjects[0].service.ServiceName,

    recentProjects:recentProjects,
    

    pendingInvoiceCount,

    ServicePerformance:ServicePerformance.toFixed(1),

    // Payment KPI


paymentRate,

oustandingRate,

proposalsCount,

proposalsIncludedVersion,

revisionRate,

Requestbacklog,

RequestBacklogRate,

TotalTickets,
OpenedTickets,
InProgressTickets,
ClosedTickets




// Tickets
  };
}