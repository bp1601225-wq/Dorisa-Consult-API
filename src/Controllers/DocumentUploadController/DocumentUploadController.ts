import { Request, Response } from "express";
import { DorisaDocumentService } from "../../Services/DocumentsUploadService";

export const DorisaDocumentController = {

    
  async GetAllDocuments(req: Request, res: Response) {
    try {
      const documents = await DorisaDocumentService.GetAllDocuments();

      return res.status(200).json(documents);
    } catch (error) {
      return res.status(500).json({
        message: "Failed to fetch documents",
      });
    }
  },

  async CreateDocument(req: Request, res: Response) {
    try {
      if (!req.files || (req.files as Express.Multer.File[]).length === 0) {
        return res.status(400).json({
          message: "Please upload at least one document",
        });
      }

      const files = req.files as Express.Multer.File[];

      const documents = await Promise.all(
        files.map((file) =>
          DorisaDocumentService.CreateDocument({
            name: file.originalname,
            originalName: file.originalname,
            filename: file.filename,
            path: `uploads/documents/${file.filename}`,
            mimetype: file.mimetype,
            size: file.size,
          })
        )
      );

      return res.status(201).json({
        message: "Documents uploaded successfully",
        documents,
      });
    } catch (error) {
      return res.status(500).json({
        message: "Failed to upload documents",
      });
    }
  },

//   async DeleteDocument(req: Request, res: Response) {
//     try {
//       const document = await DorisaDocumentService.DeleteDocument(
//         req.params.id
//       );

//       return res.status(200).json({
//         message: "Document deleted successfully",
//         document,
//       });
//     } catch (error) {
//       return res.status(500).json({
//         message: "Failed to delete document",
//       });
//     }
//   },
};