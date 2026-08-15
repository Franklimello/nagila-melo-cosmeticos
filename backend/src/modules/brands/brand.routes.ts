import { Router } from "express";

import { getBrandBySlug, listBrands } from "@/modules/brands/brand.controller";

export const brandRouter = Router();

brandRouter.get("/", listBrands);
brandRouter.get("/:slug", getBrandBySlug);
