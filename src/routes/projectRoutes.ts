import express from "express"
import { ProjectController } from "../controllers/ProjectController"
import { authMiddleware } from "../middleware/AutthenticationChecker"
import { AllowedRoles } from "../middleware/AllowedRoles"

export const ProjectRoutes = express.Router()

ProjectRoutes.get("/get-all-projects", authMiddleware, ProjectController.GetAllProjects)

ProjectRoutes.get("/get-projects-by-id/:id", ProjectController.getProjectById)

ProjectRoutes.get("/get-all-mileStones", ProjectController.GetALLMileStoneController)

// Get MileStoneById

ProjectRoutes.get("/get-mileStone-by-id/:id", ProjectController.GetMileStoneById)


ProjectRoutes.post("/create-projects", ProjectController.CreateNewProject)


ProjectRoutes.post("/create-milestone", ProjectController.AttainMileStoneController)


//  milestone ProjectRoutes

ProjectRoutes.patch("/update-milestone-routes/:id", ProjectController.UpdateMileStoneStatus )


ProjectRoutes.put("/update-project", ProjectController.updateProject)
//  update project progress

ProjectRoutes.patch("/update-project-progress/:id/progress",  AllowedRoles("Admin"),

    ProjectController.updateProgressProject)

// Invoice

ProjectRoutes.post("/create-project-invoice", ProjectController.CreateInvoiceController)



// Finance KPI invoice
ProjectRoutes.get("/all-project-invoice", authMiddleware, ProjectController.GetAllInvoice)

// GetInvoiceByID 
ProjectRoutes.get("/get-project-invoice-by-id/:id", ProjectController.GetInvoiceById)

// update invoice status

ProjectRoutes.patch("/update-invoice-status", AllowedRoles("Admin"), ProjectController.UpdateInvoiceStatusController)


