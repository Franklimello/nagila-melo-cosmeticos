import { Router } from "express";

import { requireAuth } from "@/middleware/auth.middleware";
import { loadUser, requireRole } from "@/middleware/authorize.middleware";
import {
  createCategory,
  getCategoryAdmin,
  listCategoriesAdmin,
  updateCategory,
} from "@/modules/categories/category.controller";

export const categoryAdminRouter = Router();

categoryAdminRouter.use(requireAuth, loadUser, requireRole("ADMIN"));

categoryAdminRouter.get("/", listCategoriesAdmin);
categoryAdminRouter.get("/:id", getCategoryAdmin);
categoryAdminRouter.post("/", createCategory);
categoryAdminRouter.patch("/:id", updateCategory);
