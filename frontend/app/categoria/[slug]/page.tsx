import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import type { Metadata } from "next";

import { CatalogFilters } from "@/components/catalog/catalog-filters";
import { CatalogPagination } from "@/components/catalog/catalog-pagination";
import { CatalogSortSelect } from "@/components/catalog/catalog-sort-select";
import { ProductGrid } from "@/components/catalog/product-grid";
import { Skeleton } from "@/components/ui/skeleton";
import { Heading, Text } from "@/components/ui/typography";
import { serverGet, serverGetOrNull } from "@/lib/server-api";
import type { BrandDTO } from "@/types/brand";
import type { CategoryDTO } from "@/types/category";
import type { PaginatedResult, ProductDTO, ProductSort } from "@/types/product";

export const revalidate = 60;

const PRODUCTS_PER_PAGE = 24;
const VALID_SORTS: ProductSort[] = ["relevance", "priceAsc", "priceDesc", "newest", "bestSellers"];

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{
    page?: string;
    sort?: string;
    brand?: string;
    minPrice?: string;
    maxPrice?: string;
  }>;
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = await serverGetOrNull<{ data: CategoryDTO }>(`/categories/${slug}`);

  if (!category) {
    return {};
  }

  return {
    title: category.data.seo.metaTitle || category.data.name,
    description: category.data.seo.metaDescription || category.data.description || undefined,
  };
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const { slug } = await params;
  const search = await searchParams;

  const categoryResponse = await serverGetOrNull<{ data: CategoryDTO }>(`/categories/${slug}`);

  if (!categoryResponse) {
    notFound();
  }

  const category = categoryResponse.data;
  const page = Number(search.page) > 0 ? Number(search.page) : 1;
  const sort: ProductSort = VALID_SORTS.includes(search.sort as ProductSort)
    ? (search.sort as ProductSort)
    : "relevance";

  const [productsResult, brandsResponse] = await Promise.all([
    serverGet<PaginatedResult<ProductDTO>>("/products", {
      category: slug,
      brand: search.brand,
      minPrice: search.minPrice ? Number(search.minPrice) : undefined,
      maxPrice: search.maxPrice ? Number(search.maxPrice) : undefined,
      sort,
      page,
      limit: PRODUCTS_PER_PAGE,
    }),
    serverGet<{ data: BrandDTO[] }>("/brands"),
  ]);

  return (
    <div className="mx-auto flex w-full max-w-(--breakpoint-xl) flex-col gap-8 px-4 py-8 md:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="text-body-sm text-muted-foreground">
        <Link href="/" className="outline-none hover:text-foreground hover:underline focus-visible:underline">
          Início
        </Link>
        <span className="mx-2">/</span>
        <span className="text-foreground">{category.name}</span>
      </nav>

      <div className="flex flex-col gap-2">
        <Heading as="h1" size="h1">
          {category.name}
        </Heading>
        <Text muted>
          {productsResult.meta.total}{" "}
          {productsResult.meta.total === 1 ? "produto encontrado" : "produtos encontrados"}
        </Text>
      </div>

      <Suspense fallback={<Skeleton className="h-96 w-full" />}>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
          <CatalogFilters brands={brandsResponse.data} className="lg:w-56 lg:shrink-0" />

          <div className="flex min-w-0 flex-1 flex-col gap-6">
            <div className="flex justify-end">
              <CatalogSortSelect />
            </div>

            <ProductGrid
              products={productsResult.data}
              emptyDescription="Tente ajustar os filtros para encontrar o que procura."
            />

            <CatalogPagination page={productsResult.meta.page} totalPages={productsResult.meta.totalPages} />
          </div>
        </div>
      </Suspense>
    </div>
  );
}
