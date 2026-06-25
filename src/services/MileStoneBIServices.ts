import { prisma } from "../prisma/client";
import { RoleBasedFetched } from "../utils/helperFunctions";

export async function SummarisedData(user?: any) {

  const [
    proposedValue,

    // milestone ammount
    projectValue,


    paidValue,

    completedValue,

    pendingValue,
    
    totalMilestones,
    completedMilestones,
    pendingMilestones,
    totalProjects,
    OverdueInvoices,
    PendingInvoice,
  ] = await Promise.all([


    // Total approved project cost
    prisma.proposal.aggregate({
      where: {
        ...RoleBasedFetched.BuildProposalServiceWhere(user),
        status: "APPROVED",
      },
      _sum: {
        pricing: true,
      },
    }),



    // Total milestone value created
    prisma.mileStone.aggregate({
      where: {
        ...RoleBasedFetched.ShowFinanceMilestoneFiltersByRoles(user),
      },
      _sum: {
        amount: true,
      },
    }),




    // For every milestone check if an invoice is paid of total milestone
    prisma.mileStone.aggregate({
      where: {
        Invoice: {
          some: {
            status: "PAID",
          },
        },
        ...RoleBasedFetched.ShowFinanceMilestoneFiltersByRoles(user),
      },
      _sum: {
        amount: true,
      },
    }),




    // Completed work value
    prisma.mileStone.aggregate({
      where: {
        status: "COMPLETED",
        ...RoleBasedFetched.ShowFinanceMilestoneFiltersByRoles(user),
      },
      _sum: {
        amount: true,
      },
    }),





    // Waiting payment
    prisma.mileStone.aggregate({
      where: {
        Invoice: {
          some: {
            status: "PENDING",
          },
        },
        ...RoleBasedFetched.ShowFinanceMilestoneFiltersByRoles(user),
      },
      _sum: {
        amount: true,
      },
    }),





    // Milestone count
    prisma.mileStone.count({
      where: RoleBasedFetched.ShowFinanceMilestoneFiltersByRoles(user),
    }),




    // Completed count
    prisma.mileStone.count({
      where: {
        status: "COMPLETED",
        ...RoleBasedFetched.ShowFinanceMilestoneFiltersByRoles(user),
      },
    }),





    // Pending milestone value
    prisma.mileStone.aggregate({
      where: {
        status:"PENDING",
        ...RoleBasedFetched.ShowFinanceMilestoneFiltersByRoles(user),
      },
      _sum:{
        amount:true
      }
    }),





    prisma.project.count(),





    // Overdue money
    prisma.mileStone.aggregate({
      where:{
        Invoice:{
          some:{
            status:"OVERDUE"
          }
        },
        ...RoleBasedFetched.ShowFinanceMilestoneFiltersByRoles(user),
      },
      _sum:{
        amount:true
      }
    }),





    prisma.invoice.count({
      where:{
        status:"PENDING"
      }
    })

  ]);





  const totalProjectCost = proposedValue._sum.pricing ?? 0;


  const totalMilestoneValue =
    projectValue._sum.amount ?? 0;


// paid milestone amount
  const totalPaid =
    paidValue._sum.amount ?? 0;


// pending milestone amount
  const moneyWaiting =
    pendingValue._sum.amount ?? 0;

    
const milestoneBalance = totalMilestoneValue - (totalPaid + moneyWaiting) 


  // Remaining money client still needs to pay
  const balance =
    totalProjectCost - totalPaid;



  const completionRate =
    totalMilestones === 0
    ? 0
    : (completedMilestones / totalMilestones) * 100;




  return {



    // total approved project cost
    proposedValue: totalProjectCost,



    // money created into milestones
    totalProjectValue: totalMilestoneValue,



    // money received
    paidValue: totalPaid,



    // waiting for payment
    pendingValue: moneyWaiting,



    // money remaining
    balance,

// money remaning for the milestone balances
    milestoneBalance,

    completedValue:
      completedValue._sum.amount ?? 0,



    totalMilestones,


    completedMilestones,


    pendingMilestones:
      pendingMilestones._sum.amount ?? 0,



    totalProjects,



    OverdueInvoices:
      OverdueInvoices._sum.amount ?? 0,



    PendingInvoice,



    completionRate:
      completionRate.toFixed(1)

  };

}