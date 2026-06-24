import type { Prisma } from "../generated/prisma/client";

const allowedRoles = ["Admin", "ProjectLead", "Consultant"];

export const RoleBasedFetched = {

  BuildTicketsWhere(user:any){
if (user.role == "Admin"){
  return {}

}


return {
  userId:user.id
}

  },

  BuildClientRequestWhere(user:any) {
if (user.role === "Admin"){
  return {

  }
}

return {
  clientId: user.id
}
  },

  // Filter for proposal
  BuildProposalServiceWhere(user: any) {
    if (allowedRoles.includes(user.role)) {
      return {}; // can see everything
    }

    return {
      client_id : user.id,
    };
  },

  // Filter for Reviews
  BuildReviewsWhere(user: any) {
    if (allowedRoles.includes(user.role)) {
      return {}; // can see everything
    }

    return {
      clientId: user.id,
    };
  },


  
  //  fetch users for admin only not other roles
  FetchRolesForAdminOnly(user: { id: string; role: string }): Prisma.UserWhereInput {
    const allowedAdmin = "Admin";

    if (user.role === allowedAdmin) {
      return {}; // Admin can see every user
    }

    return { id: user.id }; // Other roles only see their own record
  },


  BuildProjectServiceWhere(user:any){

    if (user.role === "Admin"){
      return {}
    }

    return {
      client_id:user.id
    }

  },

// Finance Business Role Based

ShowFinanceKPIFiltersByRoles(user?:any){
  if (!user) return {};

  if (user.role === "Admin"){
    return {};
  }

  // Non-admins should only see projects they created (by client_id)
  return {
    client_id: user.id,
  };
},

  // Filter used when querying MileStone records so that non-admins
  // only see milestones for projects they own (project.client_id)
  ShowFinanceMilestoneFiltersByRoles(user?: any) {
    if (user.role === "Admin") {
      return {};
    }

    return {
      project: {
        is: {
          client_id: user.id,
        },
      },
    };
  },


  ShowAllInvoice(user?:any){
    if (user.role === "Admin"){
      return {}
    }

    return {
      project:{
        is:{
          client_id: user.id,
        }
      }
    }
  },



  // Dashboard RoleBased Access (Client and Admin Filters)

BuildDashBoardFilters(user?: any): Record<string, any> {
  const isAdmin = user?.role === "Admin";
  const userId = user?.id;

  return {
    // Services filter - Admin sees all, others see only their services
    services: isAdmin ? {} : { clientId: userId },

    // MileStones filter - Admin sees all, others see only milestones for their projects
    mileStone: isAdmin
      ? {}
      : {
          project: {
            is: {
              client_id: userId,
            },
          },
        },

    // Proposals filter - Admin sees all, others see only their own proposals
    proposals: isAdmin
      ? {}
      : {
          client_id: userId,
        },

    // Projects filter - Admin sees all, others see only their projects
    projects: isAdmin
      ? {}
      : {
          client_id: userId,
        },

    // ClientRequests filter - Admin sees all, others see only their requests
    clientRequests: isAdmin
      ? {}
      : {
          clientId: userId,
        },

    // Invoices filter - Admin sees all, others see only invoices for their projects
    invoices: isAdmin
      ? {}
      : {
          project: {
            is: {
              client_id: userId,
            },
          },
        },

    // Negotiations filter - Admin sees all, others see only their negotiations
    negotiations: isAdmin
      ? {}
      : {
          clientId: userId,
        },


    // Tickets filter - Admin sees all, others see only their negotiations

        tickets: isAdmin
        ? {} : {
          userId:userId
        },

       
  };
},

// Special Function for Admin to see all amount of money from a budject
GetApprovedProjectBudgets(user?:any){

  // check if user is an Admin
if (user.role === "Admin"){
  return {

  }
} else {
  return {
    client_id:user.id
  }
}
}








};




//
