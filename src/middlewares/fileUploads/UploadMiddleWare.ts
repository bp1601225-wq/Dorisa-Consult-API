
import multer from "multer";
import path from "path";
import fs from "fs";
import crypto from "crypto";

const allowedTypes: Record<string, string[]> = {
  ".jpg": ["image/jpeg"],
  ".jpeg": ["image/jpeg"],
  ".png": ["image/png"],
  ".webp": ["image/webp"],

  ".pdf": ["application/pdf"],
  ".doc": ["application/msword"],
  ".docx": [
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ],
  ".xls": ["application/vnd.ms-excel"],
  ".xlsx": [
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  ],
};

const uploadDir = path.resolve(process.cwd(), "uploads");

const documentDir = path.join(uploadDir, "documents");

fs.mkdirSync(uploadDir, { recursive: true });
fs.mkdirSync(documentDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const extension = path.extname(file.originalname).toLowerCase();

    const isDocument = [
      ".pdf",
      ".doc",
      ".docx",
      ".xls",
      ".xlsx",
    ].includes(extension);

    cb(null, isDocument ? documentDir : uploadDir);
  },

  filename: (req, file, cb) => {
    const extension = path.extname(file.originalname).toLowerCase();

    cb(null, `${crypto.randomUUID()}${extension}`);
  },
});

const upload = multer({
  storage,

  fileFilter: (req, file, cb) => {
    const extension = path.extname(file.originalname).toLowerCase();
    const expectedMimeTypes = allowedTypes[extension];

    if (!expectedMimeTypes || !expectedMimeTypes.includes(file.mimetype)) {
      return cb(new Error(`Invalid file type: ${file.originalname} (${file.mimetype})`));
    }

    cb(null, true);
  },

  limits: {
    fileSize: 10 * 1024 * 1024,
  },
});

export default upload;
