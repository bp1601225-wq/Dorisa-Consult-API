import { Router } from "express";
import { EnquiryController } from "../Controllers/EnquiryController";
import { sessionMiddleWare } from "../middlewares/Authentication/AuthMiddleWare";

const EnquiryRoutes = Router();

EnquiryRoutes.post("/dorisa-contact-us", EnquiryController.CreateEnquiry);

EnquiryRoutes.get(
  "/dorisa-contact-us",
  // sessionMiddleWare,
  EnquiryController.GetAllEnquiries
);

EnquiryRoutes.get(
  "/dorisa-contact-us/:id",
  sessionMiddleWare,
  EnquiryController.GetEnquiryById
);

EnquiryRoutes.patch(
  "/dorisa-contact-us/:id",
  sessionMiddleWare,
  EnquiryController.UpdateEnquiryStatus
);

EnquiryRoutes.delete(
  "/dorisa-contact-us/:id",
  sessionMiddleWare,
  EnquiryController.DeleteEnquiry
);

export default EnquiryRoutes;