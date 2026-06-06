import { Router } from "express";
import { MileStonesSummarisedData } from "../controllers/MileStoneBIController";
import { authMiddleware } from "../middleware/AutthenticationChecker";
export const MileStonesBIRoute = Router()

MileStonesBIRoute.get("/get-milestone-bi", authMiddleware,  MileStonesSummarisedData)