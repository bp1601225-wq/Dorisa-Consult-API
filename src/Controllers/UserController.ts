
import { Request, Response, NextFunction } from "express";
import { UserService } from "../Services/userServices";
import { isAdmin } from "../Services/AdminChecker";
import { UpdateUserSchema } from "../Validation/JoiUserValidation";

export const UserController = {

  async GetAllUsers(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const user = (req as any).user;

      if (!user) {
        return res.status(401).json({
          success: false,
          message: "Authentication Required",
        });
      }

await isAdmin(user.id)

      const users = await UserService.GetAllUsers();

      return res.status(200).json({
        success: true,
        message: "Users fetched successfully",
        data: users,
      });
    } catch (error) {
      next(error);
    }
  },

  async CreateUser(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const user = (req as any).user;

      if (!user) {
        return res.status(401).json({
          success: false,
          message: "Please login first",
        });
      }

await isAdmin(user.id)

console.log(`req is `, req.body)


      const newUser = await UserService.CreateUser(req.body);


      return res.status(201).json({
        success: true,
        message: "User created successfully",
        data: newUser,
      });
    } catch (error) {
console.log(error)

      next(error);
    }
  },

  async UpdateUser(req:Request, res:Response){
    try {


const user = (req as any).user

if (!user){
  throw new Error ("Access denied, cannot update this user ....")
}

await isAdmin(user.id)

      const incomingData = req.body

    const {error, value} = UpdateUserSchema.validate(incomingData, {
      abortEarly:false
    })


    if (error){
      return res.status(400).json({
        message:"Cannot update user",
        error:error.details.map((error)=>{
          error.message
        })

      })
    }

    //  call service

    const outgoingData = await UserService.UpdateUser(value)

return res.status(200).json({
  message:"User Succesfully updated",
  data:outgoingData
})

    } catch (error:any) {
      console.log(error)

      return res.status(500).json({
        message:"Failed to update user",
        error:error.message
      })
    }
  }

};
