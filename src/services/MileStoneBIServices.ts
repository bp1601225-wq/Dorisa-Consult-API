import { prisma } from "../prisma/client";

export async function SummarisedData() {

  const [
    projectValue,
    completedValue,
    pendingValue,
    totalMilestones,
    completedMilestones,
    pendingMilestones,
    totalProjects,
      OverdueInvoices,
    PendingInvoice,

    
  ] = await Promise.all([

    //  Total Project Value for milestones
    prisma.mileStone.aggregate({
      _sum: {
        amount: true
      }
    }),

    //  Completed Value
    prisma.mileStone.aggregate({
      where: {
        status: "COMPLETED"
      },
      _sum: {
        amount: true
      }
    }),

    //  Pending Value
    prisma.mileStone.aggregate({
      where: {
        status: "PENDING"
      },
      _sum: {
        amount: true
      }
    }),

    // Total Milestones
    prisma.mileStone.count(),

    //  Completed Milestones
    prisma.mileStone.count({
      where: {
        status: "COMPLETED"
      }
    }),

    //  Pending Milestones
  prisma.mileStone.aggregate({
      _sum:{
        amount:true
      }, 
      where:{
        Invoice:{
          some:{
            status:"PENDING"
          }
        }
      }

    }),


    // Total Projects
    prisma.project.count(),

    // overdue invoice
     prisma.mileStone.aggregate({
      _sum:{
        amount:true
      }, 
      where:{
        Invoice:{
          some:{
            status:"OVERDUE"
          }
        }
      }

    }),

    prisma.invoice.count({
      where:{
        status:"PENDING"
      }
    }),


  ]);


  //  Derived metric
  const completionRate =
    totalMilestones === 0
      ? 0
      : (completedMilestones / totalMilestones) * 100;


  return {
    totalProjectValue:
      projectValue._sum.amount ?? 0,

    completedValue:
      completedValue._sum.amount ?? 0,

    pendingValue:
      pendingValue._sum.amount ?? 0,

    totalMilestones,

    completedMilestones,

    pendingMilestones:pendingMilestones._sum.amount,

    totalProjects,

       OverdueInvoices:OverdueInvoices._sum.amount,
    PendingInvoice,

    completionRate: completionRate.toFixed(1)
  };
}