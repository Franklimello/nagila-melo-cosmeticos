import { CategoryModel, type CategoryDocument } from "@/modules/categories/category.model";
import type { CreateCategoryInput, UpdateCategoryInput } from "@/modules/categories/category.schema";

function listActive(): Promise<CategoryDocument[]> {
  return CategoryModel.find({ isActive: true }).sort({ name: 1 }).exec();
}

function listAll(): Promise<CategoryDocument[]> {
  return CategoryModel.find().sort({ name: 1 }).exec();
}

function findBySlug(slug: string): Promise<CategoryDocument | null> {
  return CategoryModel.findOne({ slug, isActive: true }).exec();
}

function findBySlugAnyStatus(slug: string): Promise<CategoryDocument | null> {
  return CategoryModel.findOne({ slug }).exec();
}

function findById(id: string): Promise<CategoryDocument | null> {
  return CategoryModel.findById(id).exec();
}

function create(input: CreateCategoryInput & { slug: string }): Promise<CategoryDocument> {
  return new CategoryModel(input).save();
}

function update(id: string, input: UpdateCategoryInput): Promise<CategoryDocument | null> {
  return CategoryModel.findByIdAndUpdate(id, { $set: input }, { returnDocument: "after" }).exec();
}

function countByParent(parentId: string): Promise<number> {
  return CategoryModel.countDocuments({ parentId }).exec();
}

export const categoryRepository = {
  listActive,
  listAll,
  findBySlug,
  findBySlugAnyStatus,
  findById,
  create,
  update,
  countByParent,
};
