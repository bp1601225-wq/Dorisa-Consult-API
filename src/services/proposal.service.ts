import { Prisma } from "../generated/prisma/client";
import { prisma } from "../prisma/client";
import { RoleBasedFetched } from "../utils/helperFunctions";

/**
 * `proposal.service.ts`
 *
 * Step 2 of your flow: Proposal Creation.
 *
 * Notes:
 * - A `Proposal` belongs to exactly one `ServiceRequest` (`requestId` is unique).
 * - When a proposal status changes, we also update the linked ServiceRequest status,
 *   so the request and the proposal do not contradict each other.
 */
export const ProposalService = {
  
  async GetAllProposals(user?:any){

  return prisma.proposal.findMany({


//     where: {
// status: "PENDING"
//     },

where:{
...RoleBasedFetched.BuildProposalServiceWhere(user)
},

select: {
  id:true,
  client_request_id:true,
  client_id:true,

  service: {
    select: {
      id:true,
      ServiceName:true,
      Description:true
    }
  },

  
      versions:{
        orderBy:{
          createdAt:"desc"
        }},



  scope:true,
  deliverables:true,
  timeline:true,
  pricing:true,
  status:true,
  termsAndConditions:true


},

orderBy: {
  createdAt: "desc"
},


  })


  
  },  


  // create proposal and change status from draft to pending
async CreateProposal(data: any) {
  const { client_request_id, ...rest } = data;

  return prisma.$transaction(async (tx) => {

    await tx.clientRequest.update({
      where: { id: client_request_id },
      data: {
        request_status: "PENDING"
      }
    });

    return tx.proposal.create({
      data: {
        ...rest,
        client_request_id
      }
    });
  });
},


  // when client request needs some changes 
  async UpdateProposal(id:string, data:any){
    return prisma.proposal.update({
      where: {id},
      data
    })
  },




// clients negotiating a proposal
async ChangeProposalStatus( data:any){

const { id, ...rest } = data;
 
  return prisma.$transaction(async (tx) => {

    // update proposal when client clicks approved
    await tx.proposal.update({
      where: { id },
      data: { status: "APPROVED" }
    });

    // if status is APPROVED then you create a project

    if (status === "APPROVED"){
    const project = await tx.project.create({
      data: {
        proposal_id: id,
        ...rest
      }
    });

    return project;
    }


  });

},




// get ProposalById
async GetProposalById(id: string) {
  return prisma.proposal.findUnique({
    where: { id },

    select: {
      id:true,

      scope: true,
      deliverables: true,
      timeline: true,
      pricing: true,
      status: true,
      termsAndConditions: true,

      service: {
        select: {
          id: true,
          ServiceName: true,
        },
      },

      client: {   // ✅ proposal client relation
        select: {
          id:true,
          email: true,
          phone: true,
        },
      },

      versions:{
        orderBy:{
          createdAt:"desc"
        }
      },

     clientRequest:{
      select:{
        id:true
      }
     },

     Negotiate: {
      select:{
        NegotiatingText:true
      }

     }

      
      
    },
  });
},


//  Create Proposal versions
async CreateProposalsVersion(data: any) {

  const {
    proposalId,
    amount,
    message,
  } = data;

  // get latest version
  const latestVersion = await prisma.proposalVersion.findFirst({
    where: {
      proposalId,
    },
    orderBy: {
      version: "desc",
    },
  });

  // increment version
  const nextVersion = latestVersion
    ? latestVersion.version + 1
    : 1;

  return prisma.proposalVersion.create({
    data: {
      proposalId,
      amount,
      message,
      version: nextVersion,
    },
  });
}


};
