
import express from "express";
import cors from "cors";
import helmet from "helmet";
import path from "path";

import { UserRoutes } from "./Routes/UserRoutes";
import { DorisaSessionRoutes } from "./Routes/SessionRoutes.ts/SessionRoutes";
import { DashboardRoutes } from "./Routes/DashboardRoutes";
import DorisaEventsRoutes from "./Routes/EventsRoutes/DorisaEventsRoutes";
import DorisaSpeakersRoutes from "./Routes/SpeakersRoutes/SpeakerRoutes";

const app = express();

// Trusted frontend origins
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "https://dorisaconsult.com",
  "https://www.dorisaconsult.com",
];

// Security headers
app.use(
  helmet({
    crossOriginResourcePolicy: {
      policy: "cross-origin",
    },
  })
);

// CORS configuration
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Origin not allowed by CORS"));
    },
    credentials: true,
  })
);

// Body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "API is running",
  });
});

// Serve uploaded images
app.use(
  "/uploads",
  express.static(path.resolve(process.cwd(), "uploads"))
);

// Application routes
app.use(UserRoutes);
app.use(DorisaSessionRoutes);
app.use(DorisaEventsRoutes);
app.use(DorisaSpeakersRoutes)
app.use(DashboardRoutes);

export default app;
