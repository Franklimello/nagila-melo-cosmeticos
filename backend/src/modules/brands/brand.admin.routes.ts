import { Router } from "express";

import { requireAuth } from "@/middleware/auth.middleware";
import { loadUser, requireRole } from "@/middleware/authorize.middleware";
import {
  createBrand,
  getBrandAdmin,
  listBrandsAdmin,
  updateBrand,
} from "@/modules/brands/brand.controller";

export const brandAdminRouter = Router();

brandAdminRouter.use(requireAuth, loadUser, requireRole("ADMIN"));

brandAdminRouter.get("/", listBrandsAdmin);
brandAdminRouter.get("/:id", getBrandAdmin);
brandAdminRouter.post("/", createBrand);
brandAdminRouter.patch("/:id", updateBrand);
