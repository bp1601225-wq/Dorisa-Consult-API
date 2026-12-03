import { Router } from "express";
import { UserController } from "../Controllers/UserController";

export const UserRoutes = Router()

UserRoutes.get("/dorisa-users", UserController.GetAllUsers)