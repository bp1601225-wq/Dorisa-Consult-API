import argon2 from "argon2";
import { prisma } from "../prisma/client";
import { resolveRoleId } from "../utils/roleHelpers";
import { HttpError } from "./errors";
import { resourceUsage } from "node:process";

export const UserService = {
  
async getAllUsers(query: any) {
  const page = Number(query?.page) || 1;
  const pageSize = Number(query?.pageSize) || 100;

  const skip = (page - 1) * pageSize;
  const take = pageSize;

  const userPayLoad = await prisma.user.findMany({

    
    select: {
      id: true,
      fullName: true,
      firstName: true,
      middleName: true,
      lastName: true,
      email: true,
      phone: true,
      country: true,
      companyName: true,
      companyWebsite: true,
      industry: true,
      type: true,
      roleId: true,
      role: {
        select: { name: true },
      },
    },
    skip,
    take,
    orderBy: {
      createdAt: "desc",
    },
  });

  const flattenedUsers = userPayLoad.map((row) => ({
    ...row,
    role: row.role?.name || null,
  }));

  const total = await prisma.user.count();

  return {
    data: flattenedUsers,
    total,
  };
},




  async createUser(incomingData: any) {
    const { roleId, password, email, phone, country, type, ...rest } =
      incomingData ?? {};

    if (!email) throw new HttpError(400, "Email is required");
    if (!phone) throw new HttpError(400, "Phone is required");
    if (!country) throw new HttpError(400, "Country is required");
    if (!password) throw new HttpError(400, "Password is required");

    if (typeof password === "string" && password.length < 8) {
      throw new HttpError(400, "Password must be at least 8 characters");
    }

    if (typeof phone === "string" && phone.length < 10) {
      throw new HttpError(400, "Phone number is too short, must be 10 digits");
    }

    const resolvedRoleId = await resolveRoleId(roleId);
    const hashedPassword = await argon2.hash(password);

    return prisma.user.create({
      data: {
        ...rest,
        email,
        phone,
        country,
        type,
        password: hashedPassword,
        role: {
          connect: { id: resolvedRoleId },
        },
      },
      include: {
        role: {
          select: {
            name: true,
          },
        },
      },
    });
  },



  async editUser(id: string, incomingData: any) {
    const { roleId, ...rest } = incomingData ?? {};

    const data: any = { ...rest };

    if (roleId) {
      const resolvedRoleId = await resolveRoleId(roleId);
      data.role = {
        connect: { id: resolvedRoleId },
      };
    }

    return prisma.user.update({
      where: { id },
      data,
      include: {
        role: {
          select: {
            name: true,
          },
        },
      },
    });
  },

  async deleteUser(id:string){
    await prisma.user.delete({
      where:{
        id
      }
    })
  },


  // Fetch by Id
async getUserById(id:string){

return prisma.user.findUnique({

where:{
  id
},

select:{

  id:true,
  email:true,
  phone:true,

  country:true,

  companyName:true,
  contactPerson:true,

  firstName:true,
  middleName:true,
  lastName:true,
  fullName:true,

  role:{
    select:{
      name:true
    }
  },


  // // Services created by client
  // service:{
  //   select:{
  //     id:true,s
  //     ServiceName:true,
  //     status:true,
  //     createdAt:true
  //   }
  // },


  // Requests made by client
  client:{
    select:{
      id:true,
      request_status:true,

      service:{
        select:{
          ServiceName:true
        }
      },

      createdAt:true,


      // proposals for this request
      proposals:{
        select:{
          id:true,
          pricing:true,
          status:true,
          timeline:true,
          scope:true,
          createdAt:true,


          versions:{
            select:{
              version:true,
              amount:true,
              status:true,
              message:true,
              createdAt:true
            }
          }

        }
      }

    }
  },



  // All proposals by user
  Proposal:{
    select:{
      id:true,

      pricing:true,
      status:true,
      timeline:true,

      // service:{
      //   select:{
      //     ServiceName:true
      //   }
      // },

      createdAt:true
    }
  },



  // Negotiations
  Negotiation:{
    select:{
      id:true,
      NegotiatingText:true,

      proposal:{
        select:{
          id:true,
          status:true
        }
      },

      // service:{
      //   select:{
      //     ServiceName:true
      //   }
      // }
    }
  },



  // Projects
  project:{
    select:{
      id:true,
      title:true,

      projectStatus:true,
      progress:true,

      endDate:true,
      createdAt:true,


      // service:{
      //   select:{
      //     ServiceName:true
      //   }
      // },


      proposal:{
        select:{
          id:true,
          pricing:true,
          status:true
        }
      },


      MileStone:{
        select:{
          id:true,
          title:true,
          amount:true,
          status:true
        }
      },


      Invoice:{
        select:{
          id:true,
          Invoice_Number:true,
          status:true,
          createdAt:true
        }
      }

    }
  },



  // Support tickets
  tickets:{
    select:{
      id:true,
      ticketNumber:true,
      title:true,
      status:true,
      priority:true,
      createdAt:true,


      comments:{
        select:{
          id:true,
          message:true,

          user:{
            select:{
              fullName:true
            }
          },

          // createdAt:true
        }
      }

    }
  }


}

})

}


};

