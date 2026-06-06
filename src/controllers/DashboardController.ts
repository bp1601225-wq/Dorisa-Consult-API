import { Request, Response } from "express";
import { OverallKPIDashboardService } from "../services/DashboardServices";

export async function OverallKPIDashboardController(req:Request, res:Response) {
    
    try {

        const user = req.user

        console.log(user)
const incomingData = await OverallKPIDashboardService(user)

return res.status(200).json({
    message:"Dashboard loaded",
    data:incomingData
})
    } catch (error:any){
        console.log(error.message)

        return res.status(500).json({
            message:"Network error",
            error:error.message
        })
    }
}