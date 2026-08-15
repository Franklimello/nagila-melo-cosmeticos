export interface CategoryDTO {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
  parentId: string | null;
  isActive: boolean;
  seo: {
    metaTitle: string | null;
    metaDescription: string | null;
  };
  createdAt: string;
  updatedAt: string;
}

export interface CategoryTreeNode extends CategoryDTO {
  children: CategoryTreeNode[];
}
