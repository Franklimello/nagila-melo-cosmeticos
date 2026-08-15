import { Router } from "express";

import { getCategoryBySlug, listCategoryTree } from "@/modules/categories/category.controller";

export const categoryRouter = Router();

categoryRouter.get("/", listCategoryTree);
categoryRouter.get("/:slug", getCategoryBySlug);
