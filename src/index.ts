import express from "express";
import cors from "cors";
import "dotenv/config";
import "./GlobalTypes";
import { prisma } from "./prisma/client";
import { globalErrorHandler } from "./middleware/errorhandler";
import rolesRouter from "./routes/rolesRoutes";
import {ClientRouter} from "./routes/clientsRoutes"
import { AuthRouter } from "./routes/AuthRoutes";
import helmet from "helmet";
import { userRoutes } from "./routes/userRoutes";
import { servicesRoute } from "./routes/ServicesRoutes";
import { clientRequestRoute } from "./routes/ClientsRequestRoutes";
import {  ProposalRoute } from "./routes/ProposalRoutes";
import { ProjectRoutes } from "./routes/projectRoutes";
import { NegotiatingRoute } from "./routes/negotiatingRoutes";
import { MileStonesBIRoute } from "./routes/MileStoneBiRoutes";
import { DashboardKPIRoute } from "./routes/DashboardKPIRoutes";
import { ticketRoutes } from "./routes/ticketsRoutes";
import { authMiddleware } from "./middleware/AutthenticationChecker";

const app = express();



app.use(cors());
app.use(express.json());
app.use(helmet())


const baseRoutes = "Consulting";

app.get("/", (_req, res) => {
  res.json({
    message: "Node + TypeScript + Prisma playground",
    version: process.env.npm_package_version ?? "1.0.0",
  });
});

app.get("/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});


app.get("/greet/:name", (req, res) => {
  res.json({ message: `Hello, ${req.params.name}!` });
});

app.use(`/${baseRoutes}`, AuthRouter)

app.use(authMiddleware)


//  Register all routes
app.use(`/${baseRoutes}`, rolesRouter);
app.use(`/${baseRoutes}`, ClientRouter);
app.use(`/${baseRoutes}`, userRoutes)
app.use(`/${baseRoutes}`, servicesRoute)
app.use(`/${baseRoutes}`, clientRequestRoute)
app.use(`/${baseRoutes}`, ProposalRoute)
app.use(`/${baseRoutes}`, ProjectRoutes)
app.use(`/${baseRoutes}`, NegotiatingRoute)
app.use(`/${baseRoutes}`, MileStonesBIRoute)
app.use(`/${baseRoutes}`, DashboardKPIRoute)
app.use(`/${baseRoutes}`, ticketRoutes)



// Register all middle ware
// app.use(authMiddleware)
 

//  404 must be after routes
app.use((_req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// ✅ Error handler LAST
app.use(globalErrorHandler);

const port = Number(process.env.PORT) || 4000;

const server = app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});

const shutdown = async () => {
  console.log("Shutting down prisma client...");
  await prisma.$disconnect();
  server.close(() => process.exit(0));
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
