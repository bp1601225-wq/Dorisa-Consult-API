import { prisma } from "../prisma/client";
import { RoleBasedFetched } from "../utils/helperFunctions";

export async function SummarisedData(user?:any) {

  const [

    proposedValue,
  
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

prisma.proposal.aggregate({
  where:{
    status:"APPROVED"
  },
_sum:{
  pricing:true
}
}),

    //  Total Project Value for milestones
    prisma.mileStone.aggregate({

      
  // total proposed projects income  
where:{
...RoleBasedFetched.ShowFinanceMilestoneFiltersByRoles(user)
},
      _sum: {
        amount: true
      }
    }),

    //  Completed Value
    prisma.mileStone.aggregate({
      where: {
        status: "COMPLETED",
        ...RoleBasedFetched.ShowFinanceMilestoneFiltersByRoles(user)
      },
      _sum: {
        amount: true
      }
    }),

    

    //  Pending Value
    prisma.mileStone.aggregate({
      where: {
        status: "PENDING",
        ...RoleBasedFetched.ShowFinanceMilestoneFiltersByRoles(user)

      },
      _sum: {
        amount: true
      }
    }),

    // Total Milestones
 prisma.mileStone.count({
  where: RoleBasedFetched.ShowFinanceMilestoneFiltersByRoles(user),
}),

    //  Completed Milestonesd
    prisma.mileStone.count({
      where: {
        status: "COMPLETED",
        ...RoleBasedFetched.ShowFinanceMilestoneFiltersByRoles(user)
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
        },
        ...RoleBasedFetched.ShowFinanceMilestoneFiltersByRoles(user)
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
        },
        ...RoleBasedFetched.ShowFinanceMilestoneFiltersByRoles(user)
      }

    }),

    prisma.invoice.count({
      where:{
        status:"PENDING",
         ...RoleBasedFetched.ShowFinanceMilestoneFiltersByRoles(user)

      }
    }),


  ]);


  //  Derived metric
  const completionRate =
    totalMilestones === 0
      ? 0
      : (completedMilestones / totalMilestones) * 100;


  return {

    proposedValue:proposedValue._sum.pricing ?? 0,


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