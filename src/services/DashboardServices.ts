import { ProposalController } from "../controllers/proposalController";
import { prisma } from "../prisma/client";

export async function OverallKPIDashboardService() {
  const [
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





  ] = await Promise.all([

    prisma.services.count(),

    prisma.services.count({
      where: { status: "ACTIVE" },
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
    }),


    prisma.proposal.count({
      where: { status: "APPROVED" },
    }),

    // Number of negotiation
    prisma.negotiate.count(),

    //  Proposals under negotiation
    prisma.proposal.count({
      where: { status: "NEGOTIATING" },
    }),


    // Verions of proposal from negotiating
    prisma.proposalVersion.count(),

  
    // MileStones
    prisma.mileStone.count(),

    prisma.mileStone.count({
      where: { status: "COMPLETED" },
    }),

    prisma.mileStone.count({
      where: { status: "IN_PROGRESS" },
    }),

    prisma.mileStone.count({
      where: { status: "PENDING" },
    }),



    prisma.invoice.count(),

    // PAID AMOUNT
    prisma.mileStone.aggregate({
      _sum: { amount: true },
      where: {
        Invoice: {
          some: { status: "PAID" },
        },
      },
    }),

    // OVERDUE INVOICE COUNT
    prisma.invoice.count({
      where: { status: "OVERDUE" },
    }),

    // PENDING AMOUNT
    prisma.mileStone.aggregate({
      _sum: { amount: true },
      where: {
        Invoice: {
          some: { status: "PENDING" },
        },
      },
    }),

    // OVERDUE AMOUNT
    prisma.mileStone.aggregate({
      _sum: { amount: true },
      where: {
        Invoice: {
          some: { status: "OVERDUE" },
        },
      },
    }),


    // COMPLETED INVOICE AMOUNT
    prisma.mileStone.aggregate({
      _sum:{
        amount:true
      }, where:{
        status: "COMPLETED"
      }
    }),



    // CLIENT REQUEST COUNT
    prisma.clientRequest.count(),

    prisma.clientRequest.count({
  where: { request_status: "PENDING" }
}),

    prisma.clientRequest.count({
  where: { request_status: "ONGOING" }
}),

prisma.clientRequest.count({
  where: { request_status: "COMPLETED" }
}),

    // total project
    prisma.project.count(),



    // recent projects
    prisma.project.findMany({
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
  where:{
    status:"PENDING"
  }
}),

prisma.proposal.count(),

prisma.proposal.count({
  where:{
    versions:{
      some:{}
    }
  }
})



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

RequestBacklogRate

  };
}