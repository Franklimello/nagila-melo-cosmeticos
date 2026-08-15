import type { Request, Response } from "express";

import { productService } from "@/modules/products/product.service";
import {
  createProductSchema,
  listProductsQuerySchema,
  updateProductSchema,
} from "@/modules/products/product.schema";

export async function listProducts(req: Request, res: Response) {
  const query = listProductsQuerySchema.parse(req.query);
  const result = await productService.list(query);

  res.status(200).json({
    data: result.items,
    meta: { page: result.page, limit: result.limit, total: result.total, totalPages: result.totalPages },
  });
}

export async function getProductBySlug(req: Request, res: Response) {
  const product = await productService.getBySlug(req.params.slug as string);
  const related = await productService.getRelated(product);

  res.status(200).json({ data: productService.toDTO(product), related });
}

export async function listProductsAdmin(req: Request, res: Response) {
  const query = listProductsQuerySchema.partial().parse(req.query);
  const result = await productService.listAdmin(query);

  res.status(200).json({
    data: result.items,
    meta: { page: result.page, limit: result.limit, total: result.total, totalPages: result.totalPages },
  });
}

export async function getProductAdmin(req: Request, res: Response) {
  const product = await productService.getByIdAdmin(req.params.id as string);

  res.status(200).json({ data: productService.toAdminDTO(product) });
}

export async function createProduct(req: Request, res: Response) {
  const input = createProductSchema.parse(req.body);
  const created = await productService.create(input);

  res.status(201).json({ data: productService.toAdminDTO(created) });
}

export async function updateProduct(req: Request, res: Response) {
  const input = updateProductSchema.parse(req.body);
  const updated = await productService.update(req.params.id as string, input);

  res.status(200).json({ data: productService.toAdminDTO(updated) });
}
