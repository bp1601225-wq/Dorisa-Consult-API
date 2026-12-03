
import { Request, Response, NextFunction } from "express";
import { UserService } from "../Services/userServices";

export const UserController = {

  async GetAllUsers(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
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
      const user = await UserService.CreateUser(req.body);

      return res.status(201).json({
        success: true,
        message: "User created successfully",
        data: user,
      });
    } catch (error) {
      next(error);
    }
  },

};
