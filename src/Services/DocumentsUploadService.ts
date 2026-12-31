
import { prisma } from "../lib/prisma";
import fs from "fs/promises";
import path from "path";

export const DorisaDocumentService = {
  async GetAllDocuments() {
    return prisma.document.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });
  },

  async CreateDocument(data: any) {
    return prisma.document.create({
      data: {
        name: data.name,
        originalName: data.originalName,
        filename: data.filename,
        path: data.path,
        mimetype: data.mimetype,
        size: data.size,
      },
    });
  },

  async DeleteDocument(id: string) {
    const document = await prisma.document.findUnique({
      where: { id },
    });

    if (!document) {
      throw new Error("Document not found");
    }

    await prisma.document.delete({
      where: { id },
    });

    await fs.unlink(
      path.resolve(process.cwd(), document.path)
    ).catch(() => null);

    return document;
  },
};
