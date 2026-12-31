import { Router } from "express";
import upload from "../middlewares/fileUploads/UploadMiddleWare";
import { DorisaDocumentController } from "../Controllers/DocumentUploadController/DocumentUploadController";
import { sessionMiddleWare } from "../middlewares/Authentication/AuthMiddleWare";
upload

const DorisaDocumentRoutes = Router();

DorisaDocumentRoutes.get(
  "/dorisa-particulars",
  sessionMiddleWare,
  DorisaDocumentController.GetAllDocuments
);

DorisaDocumentRoutes.post(
   "/dorisa-particulars",
  sessionMiddleWare,
  upload.array("documents", 10),
  DorisaDocumentController.CreateDocument
);


export default DorisaDocumentRoutes;