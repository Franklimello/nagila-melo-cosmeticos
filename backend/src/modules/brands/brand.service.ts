import { brandRepository } from "@/modules/brands/brand.repository";
import type { BrandDocument } from "@/modules/brands/brand.model";
import type { CreateBrandInput, UpdateBrandInput } from "@/modules/brands/brand.schema";
import type { BrandDTO } from "@/modules/brands/brand.types";
import { AppError } from "@/shared/errors";
import { slugify } from "@/shared/slug";

async function resolveUniqueSlug(name: string, desiredSlug: string | undefined): Promise<string> {
  const base = slugify(desiredSlug || name);
  let candidate = base;
  let suffix = 2;

  while (await brandRepository.findBySlugAnyStatus(candidate)) {
    candidate = `${base}-${suffix}`;
    suffix += 1;
  }

  return candidate;
}

async function listActive(): Promise<BrandDocument[]> {
  return brandRepository.listActive();
}

async function listAll(): Promise<BrandDocument[]> {
  return brandRepository.listAll();
}

async function getBySlug(slug: string): Promise<BrandDocument> {
  const brand = await brandRepository.findBySlug(slug);

  if (!brand) {
    throw new AppError("BRAND_NOT_FOUND", "Brand not found.", 404);
  }

  return brand;
}

async function getById(id: string): Promise<BrandDocument> {
  const brand = await brandRepository.findById(id);

  if (!brand) {
    throw new AppError("BRAND_NOT_FOUND", "Brand not found.", 404);
  }

  return brand;
}

async function create(input: CreateBrandInput): Promise<BrandDocument> {
  const slug = await resolveUniqueSlug(input.name, input.slug);

  return brandRepository.create({ ...input, slug });
}

async function update(id: string, input: UpdateBrandInput): Promise<BrandDocument> {
  const existing = await getById(id);

  let slug: string | undefined;
  if (input.slug || input.name) {
    const desired = input.slug ?? existing.slug;
    const base = slugify(desired);
    if (base !== existing.slug) {
      slug = await resolveUniqueSlug(input.name ?? existing.name, base);
    }
  }

  const updated = await brandRepository.update(id, { ...input, ...(slug ? { slug } : {}) });

  if (!updated) {
    throw new AppError("BRAND_NOT_FOUND", "Brand not found.", 404);
  }

  return updated;
}

function toDTO(brand: BrandDocument): BrandDTO {
  return {
    id: brand._id.toString(),
    name: brand.name,
    slug: brand.slug,
    description: brand.description ?? null,
    logoUrl: brand.logoUrl ?? null,
    isActive: brand.isActive,
    seo: {
      metaTitle: brand.seo?.metaTitle ?? null,
      metaDescription: brand.seo?.metaDescription ?? null,
    },
    createdAt: brand.createdAt.toISOString(),
    updatedAt: brand.updatedAt.toISOString(),
  };
}

export const brandService = { listActive, listAll, getBySlug, getById, create, update, toDTO };
