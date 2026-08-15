import { Router } from "express";
import multer from "multer";

import { requireAuth } from "@/middleware/auth.middleware";
import { loadUser, requireRole } from "@/middleware/authorize.middleware";
import { ALLOWED_FOLDERS, deleteImage, uploadImage, type MediaFolder } from "@/integrations/imagekit/upload";
import { AppError } from "@/shared/errors";

export const mediaAdminRouter = Router();

mediaAdminRouter.use(requireAuth, loadUser, requireRole("ADMIN"));

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, callback) => {
    if (!file.mimetype.startsWith("image/")) {
      callback(new AppError("INVALID_FILE_TYPE", "Only image files are allowed.", 400));
      return;
    }
    callback(null, true);
  },
});

mediaAdminRouter.post("/upload", upload.single("file"), async (req, res) => {
  if (!req.file) {
    throw new AppError("FILE_REQUIRED", "No file was uploaded.", 400);
  }

  const folder = (req.body.folder as MediaFolder) ?? "products";
  if (!ALLOWED_FOLDERS.includes(folder)) {
    throw new AppError("INVALID_FOLDER", `folder must be one of: ${ALLOWED_FOLDERS.join(", ")}`, 400);
  }

  const uploaded = await uploadImage(req.file.buffer, req.file.originalname, req.file.mimetype, folder);

  res.status(201).json({ data: uploaded });
});

mediaAdminRouter.delete("/:fileId", async (req, res) => {
  await deleteImage(req.params.fileId as string);

  res.status(204).send();
});
