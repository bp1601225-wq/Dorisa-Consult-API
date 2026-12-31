import { Router } from "express";
import { UserController } from "../Controllers/UserController";
import { sessionMiddleWare } from "../middlewares/Authentication/AuthMiddleWare";

export const UserRoutes = Router()

UserRoutes.get("/dorisa-users",
    sessionMiddleWare,
    UserController.GetAllUsers)

UserRoutes.post("/dorisa-users",
    sessionMiddleWare,
    UserController.CreateUser)

UserRoutes.put("/dorisa-users",
    sessionMiddleWare,
    UserController.UpdateUser
)
