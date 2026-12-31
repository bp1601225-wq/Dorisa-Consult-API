import { Router } from "express";
import upload from "../../middlewares/fileUploads/UploadMiddleWare";
import { DorisaEventsController } from "../../Controllers/EventsController/DorisaEventsController.";
import { sessionMiddleWare } from "../../middlewares/Authentication/AuthMiddleWare";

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


DorisaEventsRoutes.put(
  "/dorisa-events/",
  upload.single("image"),
  DorisaEventsController.UpdateEvents
);


// DELETE EVENT
DorisaEventsRoutes.delete("/dorisa-events/:id", 
  sessionMiddleWare,
DorisaEventsController.DeleteEvents);

export default DorisaEventsRoutes;