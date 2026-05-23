import { Prisma } from "../generated/prisma/client/browser";

export const FilterBySearchTermTable = {

FilterByClientSearchTerm(search?: string) {

if (!search) return undefined;

return {
OR: [

{
  client: {
    is: {
      fullName: {
        contains: search,
          mode: Prisma.QueryMode.insensitive
        
      }
    }
  }
},

{
  client: {
    is: {
      firstName: {
        contains: search,
          mode: Prisma.QueryMode.insensitive

      }
    }
  }
},

{
  client: {
    is: {
      middleName: {
        contains: search,
          mode: Prisma.QueryMode.insensitive
      }
    }
  }
},

{
  client: {
    is: {
      email: {
        contains: search,
      }
    }
  }
},

{
  service: {
    is: {
      ServiceName: {
        contains: search,
          mode: Prisma.QueryMode.insensitive
      }
    }
  }
}

]
};

}

}