import {Router} from "express"
import { OverallKPIDashboardController } from "../controllers/DashboardController"
import { authMiddleware } from "../middleware/AutthenticationChecker"

export const DashboardKPIRoute = Router()

DashboardKPIRoute.get("/Dashboard-KPI", authMiddleware, OverallKPIDashboardController)