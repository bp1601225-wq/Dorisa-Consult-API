import { UserController } from "../controllers/userController";
import { Router } from "express";
import { authMiddleware } from "../middleware/AutthenticationChecker";
import { AllowedRoles } from "../middleware/AllowedRoles";

export const userRoutes = Router()

userRoutes.get('/get-all-users', authMiddleware, AllowedRoles("Admin"), UserController.GetAllUsers)

userRoutes.post('/create-users', authMiddleware,  AllowedRoles("Admin"), UserController.createUser)

// Registration 


userRoutes.put('/update-users/:id', authMiddleware,  AllowedRoles("Admin"), UserController.EditUser)

userRoutes.delete("/delete-user/:id", authMiddleware,  AllowedRoles("Admin"),  UserController.DeleteUser)

userRoutes.get("/users-by-id/:id", UserController.GetUserById)