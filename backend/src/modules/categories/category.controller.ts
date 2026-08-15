import type { Request, Response } from "express";

import { categoryService } from "@/modules/categories/category.service";
import { createCategorySchema, updateCategorySchema } from "@/modules/categories/category.schema";

export async function listCategoryTree(_req: Request, res: Response) {
  const tree = await categoryService.getActiveTree();

  res.status(200).json({ data: tree });
}

export async function getCategoryBySlug(req: Request, res: Response) {
  const category = await categoryService.getBySlug(req.params.slug as string);

  res.status(200).json({ data: categoryService.toDTO(category) });
}

export async function listCategoriesAdmin(_req: Request, res: Response) {
  const categories = await categoryService.listAll();

  res.status(200).json({ data: categories.map(categoryService.toDTO) });
}

export async function getCategoryAdmin(req: Request, res: Response) {
  const category = await categoryService.getById(req.params.id as string);

  res.status(200).json({ data: categoryService.toDTO(category) });
}

export async function createCategory(req: Request, res: Response) {
  const input = createCategorySchema.parse(req.body);
  const created = await categoryService.create(input);

  res.status(201).json({ data: categoryService.toDTO(created) });
}

export async function updateCategory(req: Request, res: Response) {
  const input = updateCategorySchema.parse(req.body);
  const updated = await categoryService.update(req.params.id as string, input);

  res.status(200).json({ data: categoryService.toDTO(updated) });
}
