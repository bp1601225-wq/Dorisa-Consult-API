import { Router } from "express";
import { DashboardController } from "../Controllers/DashboardController";

export const DashboardRoutes = Router();

DashboardRoutes.get("/dorisa-dashboard", DashboardController.GetDashboard);
