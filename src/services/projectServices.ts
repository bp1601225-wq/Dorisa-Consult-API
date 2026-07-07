  import { error } from "console";
import { InvoiceStatus, MileStoneStatus } from "../generated/prisma/client";
  import { prisma } from "../prisma/client"
  import { response, Response } from "express";
import { RoleBasedFetched } from "../utils/helperFunctions";

  export const projectService = {

  async FetchAllProjects(user?:any){

  return prisma.project.findMany({

where:{
...RoleBasedFetched.BuildProjectServiceWhere(user)
},

  select: {
  id:true,

  projectStatus:true,
  progress:true,

  service: {

  select: {
  id:true,
  ServiceName:true,
  Description:true
  }
  },

  client: {
  select: {
  id:true,
  email:true,
  phone:true,
  firstName:true,
  middleName:true,
  lastName:true,
  fullName:true
  } 
    },



  proposal: {
      select: {
      id:true,
      scope:true,
      deliverables:true,
      timeline:true, 
      pricing:true,
      status:true,  
      termsAndConditions:true,

        versions:{
          orderBy:{
            createdAt:"desc"
          }
        },

    }
  },

  MileStone:{
    select:{
      id:true,
      title:true,
      description:true,
      amount:true,
      projectId:true,
      status:true

    }
  }

  // As 

  },



  orderBy: {
    createdAt: "desc"
  },



  })

  },

  async CreateProjects(data: any) {
    const { proposal_id, client_request_id, ...rest } = data;

    return prisma.$transaction(async (tx) => {

      // 1. Validate proposal exists
      const proposal = await tx.proposal.findUnique({
        where: { id: proposal_id },
      });

      if (!proposal) {
        throw new Error("Proposal not found");
      }


      // 2. Approve proposal
      await tx.proposal.update({
        where: { id: proposal_id },
        data: {
          status: "APPROVED"
        }
      });

      // 3. Move request into ONGOING
      const clientRequest = await tx.clientRequest.update({
        where: { id: client_request_id },
        data: {
          request_status: "ONGOING"
        }
      });

      
      // if (proposal){
      //   throw new Error("A project has already been created from this proposal")
      // }

      // 4. Create project
      const project = await tx.project.create({
        data: {
          proposal_id,
          client_request_id,
          ...rest
        }
      });


      

      return {
        project,
        proposal,
        clientRequest,
        // hasFound
      };

    });
  },


  async updateProject(id:string, data:any){
      return prisma.project.update({
          where: {id},
          data
      })

  },


  async getProjectId(id: string) {
    return prisma.project.findUnique({
      where: { id },
      select: {
        id:true,
        proposal: {
          select: {
            id:true,
            scope:true,
            deliverables:true,
            timeline:true,
            pricing:true,
            termsAndConditions:true,
            versions:true
          }
        },

        service:{
            select: {
              id:true,
              Description:true
            }
        }
      }
    });
  },

  async updateProjectProgress(
    projectId: string,
    progress: number
  ) {
    return prisma.$transaction(async (tx) => {

      const currentProject = await tx.project.findUnique({
        where: { id: projectId },
        include: {
          MileStone: {
            select: {
              id: true,
              status: true,
            }
          }
        }
      });

      if (!currentProject) {
        throw new Error("Project not found");
      }


// check if there are no milestones
const isHavingMileStones = currentProject.MileStone.some((m)=>m)  

if (!isHavingMileStones){
  // console.log("Current project is not having milestone")
throw new Error("So sorry, at least one phase must be structured to update the progress of this project")
} 

      // Check if any milestone is still pending
      const hasPendingStatus = currentProject.MileStone.some(
        (m) => m.status === "PENDING"
      );

 
      // Prevent completing project if milestones still pending
      if (progress === 100 && hasPendingStatus) {
        throw new Error(
          "A project cannot be marked COMPLETED while milestones are still PENDING"
        );
      }

    
      

      const updatedProject = await tx.project.update({
        where: {
          id: projectId,
        },
        data: {
          progress,

          projectStatus:
            progress === 100
              ? "COMPLETED"
              : "IN_PROGRESS",
        },
      });

      return updatedProject;
    });
  },

  async GetAllMileStones(){
 
    return prisma.mileStone.findMany({
      select: {
        id:true,
        title:true,
        description:true,
        projectId:true,
        amount:true
      },

      orderBy:{
        createdAt:"asc"
      }
    })

    
  },


  // Get MileStoneById
  async GetMileStoneById(id: string) {

    if (!id) {
      throw new Error("milestone id not found");
    }

return prisma.mileStone.findUnique({
  where: {
    id: id
  },
  
  select: {
    id: true,
    title: true,
    description: true,
    projectId: true,
    amount: true,
    status: true,
    createdAt: true,

    project: {
      select: {
        title: true,

        service: {
          select: {
            ServiceName: true
          }
        },

        client: {   // ✅ correct relation
          select: {
            phone: true,
            email: true,
            fullName: true,
            firstName: true,
            middleName: true,
            lastName: true
          }
        }
      }
    }
  }
})
  },


  // attain a milestone
  async AttainMileStone(data: any) {
    const { amount, description, projectId, title } = data;

    const convertedAmount = Number(amount);

    if (isNaN(convertedAmount)) {
      throw new Error("Amount must be a number");
    }

    return prisma.$transaction(async (tx) => {

      // 1. Get project + proposal
      const project = await tx.project.findUnique({
        where: { id: projectId },
        include: {
          proposal: true
        }
      });

      if (!project) {
        throw new Error("Project not found");
      }

      // 2. Get current total milestone amount
      const result = await tx.mileStone.aggregate({
        where: {
          projectId: projectId
        },
        _sum: {
          amount: true
        }
      });

      const currentTotal = result._sum.amount || 0;

      // 3. Check if new milestone exceeds proposal budget
      const newTotal = currentTotal + convertedAmount;

      if (newTotal > project.proposal.pricing) {
        throw new Error(
          "Cannot create milestone: exceeds proposal contract value"
        );
      }
      

      // 4. Create milestone
      const milestone = await tx.mileStone.create({
        data: {
          amount: convertedAmount,
          description,
          projectId,
          title,
        },
      });

      return milestone;
    });
  },


 // Update milestone status
async updateMileStoneStatus(
  mileStoneId: string,
  status: MileStoneStatus
) {
  return await prisma.$transaction(async (tx) => {

    // 1. Get the current milestone
    const currentMilestone = await tx.mileStone.findUnique({
      where: { id: mileStoneId }
    });

    if (!currentMilestone) {
      throw new Error("Milestone not found");
    }

    // 2. Get the project related to this milestone
    const project = await tx.project.findUnique({
      where: {
        id: currentMilestone.projectId
      },
      // include: {
      //   proposal: true
      // }
    });
    

    if (!project) {
      throw new Error("Project not found");
    }

    // 3. Move project from PLANNING to IN_PROGRESS
    if (project.projectStatus === "PLANNING") {
      await tx.project.update({
        where: {
          id: project.id
        },
        data: {
          projectStatus: "IN_PROGRESS"
        }
      });
    }

    // 4. Update milestone status
    const updatedMilestone = await tx.mileStone.update({
      where: {
        id: mileStoneId
      },
      data: {
        status
      }
    });

    // 5. Generate invoice when milestone is completed
    if (status === "COMPLETED") {

      // Check if invoice already exists
      const existingInvoice = await tx.invoice.findFirst({
        where: {
          MileStoneId: mileStoneId
        }
      });

      // Create invoice only if one does not already exist
      if (!existingInvoice) {

        await tx.invoice.create({
          data: {
            projectId: project.id,
            MileStoneId: mileStoneId,
            Invoice_Number:
              `INV-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
            status: "PENDING"
          }
        });

      }
    }

    // 6. Count remaining pending milestones
    const pendingCount = await tx.mileStone.count({
      where: {
        projectId: currentMilestone.projectId,
        status: "PENDING"
      }
    });

    // 7. If all milestones are completed
    if (pendingCount === 0) {

      // Mark project as completed
      await tx.project.update({
        where: {
          id: project.id
        },
        data: {
          projectStatus: "COMPLETED",
          progress: 100
        }
      });

      // Mark client request as completed
      await tx.clientRequest.update({
        where: {
          id: project.client_request_id
        },
        data: {
          request_status: "COMPLETED"
        }
      });

    }

    // 8. Return updated milestone
    return updatedMilestone;

  });
},
  


  // Invoice Module
async dal(){

},


// Generate Invoice one by one

async CreateInvoice(data: {
  projectId: string;
MileStoneId: string;
}) {
  return await prisma.$transaction(async (tx) => {

    const { projectId, MileStoneId } = data;

    // Check if invoice already exists for this milestone
    const existingInvoice = await tx.invoice.findFirst({
      where: {
        MileStoneId: MileStoneId,
      },
    });

    if (existingInvoice) {
     throw {
  status: 400,
  message: "An invoice already exists. No duplicate invoice was created."
};

    }


    // Generate invoice number
    const InvoiceNumber =
      `INV-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    // Create invoice
    const invoice = await tx.invoice.create({
      data: {
        projectId,
        MileStoneId,
        Invoice_Number: InvoiceNumber,
        status: "PENDING"
      },
    });

    return invoice;
  });
},


// Create many Invoices one one button click
// async CreateMultipleInvoices(data: {
//   invoices: {
//     projectId: string;
//     MileStoneId: string;
//   }[];
// }) {

//   return await prisma.$transaction(async (tx) => {

//     const invoices = data.invoices.map((item) => ({
//       projectId: item.projectId,
//       MileStoneId: item.MileStoneId,
//       Invoice_Number:
//         `INV-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
//       status: InvoiceStatus.PENDING
//     }));


//     const result = await tx.invoice.createMany({
//       data: invoices,
//       skipDuplicates: true,
//     });

//     return {
//       result
//     }

//   });

// },

  // read all invoice
  async getAllInvoice(user?:any){

    return prisma.invoice.findMany({
      select:{
        id:true,
        Invoice_Number:true,
        status:true,



        mileStone:{
          select:{
            title:true,
            description:true,
            projectId:true,
            amount:true
          }

        },

        project:{
          select:{
            id:true,

            
            client_request:{
              select:{
          id:true,
              }

              // select service
            },

            service:{
              select:{
                id:true,
                ServiceName:true
              }
            }
          }
        }

  
      },

      where:{
...RoleBasedFetched.ShowAllInvoice(user)
      },

      orderBy:{
        createdAt:"asc"
      }
    })
    
  },

  async GetInvoiceById(InvoiceId:string){

if (!InvoiceId){
  throw new Error("Invoice id not found")
}

    return prisma.invoice.findUnique({
      where: {
        id:InvoiceId
      },

      select:{
        id:true,
        Invoice_Number:true,
        status:true,
        createdAt:true,

         mileStone:{
          select:{
            id:true,
            title:true,
            description:true,
            projectId:true,
            amount:true
          }

        },

        project:{
          select:{
            id:true,

            
            client_request:{
              select:{
          id:true, 
               client:{
                    select:{
                    email:true,
                    phone:true,
                    fullName:true,
                    middleName:true,
                    lastName:true

                    }

                  }
              }


              // select service
              
            },

            service:{
              select:{
                id:true,
                ServiceName:true
              }
            }
          }
        }

      }
    })
  },


  // 
async UpdateInvoiceStatusService(id:string, status:InvoiceStatus){

  return prisma.invoice.update({
    where:{
      id
    },
    
    data:{
status
    }
  })



  }
  
}