import { BrandModel, type BrandDocument } from "@/modules/brands/brand.model";
import type { CreateBrandInput, UpdateBrandInput } from "@/modules/brands/brand.schema";

function listActive(): Promise<BrandDocument[]> {
  return BrandModel.find({ isActive: true }).sort({ name: 1 }).exec();
}

function listAll(): Promise<BrandDocument[]> {
  return BrandModel.find().sort({ name: 1 }).exec();
}

function findBySlug(slug: string): Promise<BrandDocument | null> {
  return BrandModel.findOne({ slug, isActive: true }).exec();
}

function findById(id: string): Promise<BrandDocument | null> {
  return BrandModel.findById(id).exec();
}

function findBySlugAnyStatus(slug: string): Promise<BrandDocument | null> {
  return BrandModel.findOne({ slug }).exec();
}

function create(input: CreateBrandInput & { slug: string }): Promise<BrandDocument> {
  return new BrandModel(input).save();
}

function update(id: string, input: UpdateBrandInput): Promise<BrandDocument | null> {
  return BrandModel.findByIdAndUpdate(id, { $set: input }, { returnDocument: "after" }).exec();
}

export const brandRepository = {
  listActive,
  listAll,
  findBySlug,
  findById,
  findBySlugAnyStatus,
  create,
  update,
};
