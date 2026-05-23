import { Router } from "express";
import { MileStonesSummarisedData } from "../controllers/MileStoneBIController";
export const MileStonesBIRoute = Router()

MileStonesBIRoute.get("/get-milestone-bi",  MileStonesSummarisedData)