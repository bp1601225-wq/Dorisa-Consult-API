import { Router } from "express";
import { clientRequestController } from "../controllers/ClientRequestController";
import { AllowedRoles } from "../middleware/AllowedRoles";

export const clientRequestRoute = Router();

// Get all client requests
clientRequestRoute.get(
  "/get-all-client-requests",
clientRequestController.getAllClientRequests
);

clientRequestRoute.get("/get-all-client-requests-id/:id",
   clientRequestController.getClientRequestById)
// Create client request

clientRequestRoute.post(
  "/create-client-request",
  clientRequestController.createClientRequest
);

// Dev-only: seed client requests (requires ALLOW_SEED=true)

// Update only status
clientRequestRoute.patch(
  "/client-request/:id/status",
   AllowedRoles("Admin"),
  clientRequestController.updateClientRequestStatus
);



// Delete client request
clientRequestRoute.delete(
  "/delete-client-request/:id",
  clientRequestController.deleteClientRequest, AllowedRoles("Admin")
);

// filter by status
clientRequestRoute.get("/requests", clientRequestController.FilterByStatusController)


