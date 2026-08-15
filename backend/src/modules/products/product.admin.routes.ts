import { Router } from "express";

import { requireAuth } from "@/middleware/auth.middleware";
import { loadUser, requireRole } from "@/middleware/authorize.middleware";
import {
  createProduct,
  getProductAdmin,
  listProductsAdmin,
  updateProduct,
} from "@/modules/products/product.controller";

export const productAdminRouter = Router();

productAdminRouter.use(requireAuth, loadUser, requireRole("ADMIN"));

productAdminRouter.get("/", listProductsAdmin);
productAdminRouter.get("/:id", getProductAdmin);
productAdminRouter.post("/", createProduct);
productAdminRouter.patch("/:id", updateProduct);
