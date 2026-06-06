import { Request, Response } from "express";
import { SummarisedData } from "../services/MileStoneBIServices";


export async function  MileStonesSummarisedData (req:Request, res:Response){

    try {

        const user = req.user
        const response = await SummarisedData(user)

return res.status(200).json({
    message:"Key metrics loaded",
    data:response
})
    } catch (error:any){
console.log(error.message)

return res.status(500).json({
    error: "failed to load data",
    message:error.message
})
    }


}