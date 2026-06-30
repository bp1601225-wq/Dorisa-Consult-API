// import { ProposalController } from "../controllers/proposalController";
// import { Prisma } from "../generated/prisma/client/browser";
import { prisma } from "../prisma/client";
import { RoleBasedFetched } from "../utils/helperFunctions";



// RoleBased Dashboard access

export async function OverallKPIDashboardService(user?:any) {
  
    const filters = RoleBasedFetched.BuildDashBoardFilters(user);
  
  const [


// get Gruped by Service

CountByRequestedService,

services,


// get Total approved proposal budget as projects income
IsApproved_Projects_ProposalBudget,


    clientRequestStatus,

    totalService,

    activeServices,

    totalClients,

    totalProjectValue,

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







  ] = 
  await Promise.all([


    // Count grouped by Service


prisma.clientRequest.groupBy({
  by:["serviceId"],
  _count:{
    id:true
  }
}),



prisma.services.findMany({
  select: {
    id: true,
    ServiceName: true,
  },
}),

    // The whole amunt of money you would get after
// Approved proposals which turns into projects
prisma.proposal.aggregate({
  where:{
    ...RoleBasedFetched.GetApprovedProjectBudgets(user),
    status:"APPROVED"
  },
  _sum:{
    pricing:true
  }
}),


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


// Get Total Services
    prisma.services.count({
      where: filters.services,
    }),


    // Filter for Active services
    prisma.services.count({
      where: {
        ...filters.services,
        status: "ACTIVE",
      },
    }),

    // Check for total users with name Client
    prisma.user.count({
      where: {
        role: {
          name: "Client",
        },
      },
    }),

    // calculate the total milestone ammount of projects
    prisma.mileStone.aggregate({
      _sum: { amount: true },
      where: filters.mileStone,
    }),

// Find the approved Proposals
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

// Calculate the total completed milestones
    prisma.mileStone.count({
      where: {
        ...filters.mileStone,
        status: "COMPLETED",
      },
    }),

    // Total In Progres Milestones
    prisma.mileStone.count({
      where: {
        ...filters.mileStone,
        status: "IN_PROGRESS",
      },
    }),

    // Total In Pending Milestones

    prisma.mileStone.count({
      where: {
        ...filters.mileStone,
        status: "PENDING",
      },
    }),


// Total Invoices
    prisma.invoice.count({
      where: filters.invoices,
    }),

    // The money you will get from each respective milestone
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
const totalAmt = totalProjectValue._sum.amount ?? 0;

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



  // Group by Services
  
   const requestedServices = CountByRequestedService.map((group) => {
  const service = services.find(
    (s) => s.id === group.serviceId
  );

  return {
    serviceName: service?.ServiceName,
    totalRequests: group._count.id,
  };
});

  return {


    // Amount of money you would make if a proposal is approved
    //  being turned into a prokect
IsApproved_Projects_ProposalBudget:IsApproved_Projects_ProposalBudget._sum.pricing ?? 0,


// count by Service
CountByRequestedService,



    clientRequestStatus,
    totalService,
    activeServices,
    totalClients,

    totalProjectValue: totalProjectValue._sum.amount ?? 0,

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


// Tickets

TotalTickets,
OpenedTickets,
InProgressTickets,
ClosedTickets,

requestedServices 

  };
}