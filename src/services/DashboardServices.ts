import { prisma } from "../prisma/client";


// KPI dashboard
export async function OverallKPIDashboardService(){

const [
    // Services
totalService,

ActiveServices,

MostPopularService,

TotalClients

] = await Promise.all([

    // Services
prisma.services.count(),

prisma.services.count({
    where:{
        status:"ACTIVE"
    }
}),


prisma.services.findMany({
  include: {
    _count: {
      select: {
        Project: true,
      },
    },
  },
  orderBy: {
    Project: {
      _count: "desc",
    },
  },
  take: 1,
}),

prisma.user.count()

])
 
return {
    totalService,
    ActiveServices,
    // MostPopularService:MostPopularService[0],
    TotalClients
}

}
