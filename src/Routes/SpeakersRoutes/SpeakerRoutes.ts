import { Router } from "express";
import upload from "../../middlewares/fileUploads/UploadMiddleWare";
import { DorisaSpeakersController } from "../../Controllers/SpeakersAndProfile/SpeakersAndProfilesController";


const DorisaSpeakersRoutes = Router();

// GET ALL SPEAKERS
DorisaSpeakersRoutes.get(
  "/dorisa-speakers",
  DorisaSpeakersController.GetAllSpeakers
);

// CREATE SPEAKER
DorisaSpeakersRoutes.post(
  "/dorisa-speakers",
  upload.single("image"),
  DorisaSpeakersController.CreateSpeaker
);

// UPDATE SPEAKER
DorisaSpeakersRoutes.put(
  "/update-dorisa-speakers",
  upload.single("image"),
  DorisaSpeakersController.UpdateSpeaker
);

export default DorisaSpeakersRoutes;