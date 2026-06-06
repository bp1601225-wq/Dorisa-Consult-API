import { Router } from "express";
import { clientRequestController } from "../controllers/ClientRequestController";
import { authMiddleware } from "../middleware/AutthenticationChecker";
import { AllowedRoles } from "../middleware/AllowedRoles";

export const clientRequestRoute = Router();

// Get all client requests
clientRequestRoute.get(
  "/get-all-client-requests",
  authMiddleware, 
clientRequestController.getAllClientRequests
);

clientRequestRoute.get("/get-all-client-requests-id/:id", clientRequestController.getClientRequestById)
// Create client request

clientRequestRoute.post(
  "/create-client-request",
  authMiddleware,
  clientRequestController.createClientRequest
);

// Dev-only: seed client requests (requires ALLOW_SEED=true)

// Update only status
clientRequestRoute.patch(
  "/client-request/:id/status",
  authMiddleware, AllowedRoles("Admin"),
  clientRequestController.updateClientRequestStatus
);



// Delete client request
clientRequestRoute.delete(
  "/delete-client-request/:id",
  clientRequestController.deleteClientRequest, authMiddleware, AllowedRoles("Admin")
);

// filter by status
clientRequestRoute.get("/requests", clientRequestController.FilterByStatusController)


