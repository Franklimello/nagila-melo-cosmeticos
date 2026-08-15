import type { Request, Response } from "express";

import { brandService } from "@/modules/brands/brand.service";
import { createBrandSchema, updateBrandSchema } from "@/modules/brands/brand.schema";

export async function listBrands(_req: Request, res: Response) {
  const brands = await brandService.listActive();

  res.status(200).json({ data: brands.map(brandService.toDTO) });
}

export async function getBrandBySlug(req: Request, res: Response) {
  const brand = await brandService.getBySlug(req.params.slug as string);

  res.status(200).json({ data: brandService.toDTO(brand) });
}

export async function listBrandsAdmin(_req: Request, res: Response) {
  const brands = await brandService.listAll();

  res.status(200).json({ data: brands.map(brandService.toDTO) });
}

export async function getBrandAdmin(req: Request, res: Response) {
  const brand = await brandService.getById(req.params.id as string);

  res.status(200).json({ data: brandService.toDTO(brand) });
}

export async function createBrand(req: Request, res: Response) {
  const input = createBrandSchema.parse(req.body);
  const created = await brandService.create(input);

  res.status(201).json({ data: brandService.toDTO(created) });
}

export async function updateBrand(req: Request, res: Response) {
  const input = updateBrandSchema.parse(req.body);
  const updated = await brandService.update(req.params.id as string, input);

  res.status(200).json({ data: brandService.toDTO(updated) });
}
