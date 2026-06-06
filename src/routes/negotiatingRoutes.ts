import { Router } from 'express';
import { NegotiatingController } from '../controllers/NegotiatingController';
import { authMiddleware } from '../middleware/AutthenticationChecker';

export const NegotiatingRoute = Router()

//  End points
NegotiatingRoute.get("/get-all-negotiating", NegotiatingController.GetAllNegotiaition)
NegotiatingRoute.post("/create-negotiation", 

    NegotiatingController.CreateNegotiation)