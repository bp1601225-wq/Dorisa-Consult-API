
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { UserRoutes } from "./Routes/UserRoutes";

const app = express();

// Security
app.use(helmet());

// CORS
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true,
}));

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

app.use(UserRoutes)

export default app;
