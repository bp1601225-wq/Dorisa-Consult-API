import {Router} from "express"
import { OverallKPIDashboardController } from "../controllers/DashboardController"

export const DashboardKPIRoute = Router()

DashboardKPIRoute.get("/Dashboard-KPI", OverallKPIDashboardController)