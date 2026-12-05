import { Router } from "express";
import upload from "../../middlewares/fileUploads/UploadMiddleWare";
import { DorisaEventsController } from "../../Controllers/EventsController/DorisaEventsController.";

const DorisaEventsRoutes = Router();

// GET ALL EVENTS
DorisaEventsRoutes.get("/dorisa-events", DorisaEventsController.GetAllEvents);

// CREATE EVENT
DorisaEventsRoutes.post(
  "/dorisa-events",
  upload.single("image"),
  DorisaEventsController.CreateEvents
);

// UPDATE EVENT
DorisaEventsRoutes.patch(
  "/dorisa-events/:id",
  upload.single("image"),
  DorisaEventsController.UpdateEvents
);

// DELETE EVENT
// DorisaEventsRoutes.delete("/:id", DorisaEventsController.DeleteEvents);

export default DorisaEventsRoutes;