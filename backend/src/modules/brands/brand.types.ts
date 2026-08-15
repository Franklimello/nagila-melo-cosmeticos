export interface BrandDTO {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  logoUrl: string | null;
  isActive: boolean;
  seo: {
    metaTitle: string | null;
    metaDescription: string | null;
  };
  createdAt: string;
  updatedAt: string;
}
