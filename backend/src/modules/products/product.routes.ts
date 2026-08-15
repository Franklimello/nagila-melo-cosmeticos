import { Router } from "express";

import { getProductBySlug, listProducts } from "@/modules/products/product.controller";

export const productRouter = Router();

productRouter.get("/", listProducts);
productRouter.get("/:slug", getProductBySlug);
