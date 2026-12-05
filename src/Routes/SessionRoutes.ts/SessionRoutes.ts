import { Router } from "express";
import { DorisaSessionController } from "../../Controllers/SessionController/DorisaSessionController";

export const DorisaSessionRoutes = Router();

DorisaSessionRoutes.get(
  "/dorisa-sessions",
  DorisaSessionController.GetAllSessions
);

DorisaSessionRoutes.post(
  "/dorisa-sessions",
  DorisaSessionController.CreateSessions
);

DorisaSessionRoutes.patch(
  "/dorisa-sessions/:id",
  DorisaSessionController.EditSessions
);

// DorisaSessionRoutes.delete(
//   "/dorisa-sessions/:id",
//   DorisaSessionController.DeleteSessions
// );