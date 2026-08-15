import Link from "next/link";
import { Suspense } from "react";
import type { Metadata } from "next";

import { CatalogFilters } from "@/components/catalog/catalog-filters";
import { CatalogPagination } from "@/components/catalog/catalog-pagination";
import { CatalogSortSelect } from "@/components/catalog/catalog-sort-select";
import { ProductGrid } from "@/components/catalog/product-grid";
import { Skeleton } from "@/components/ui/skeleton";
import { Heading, Text } from "@/components/ui/typography";
import { serverGet } from "@/lib/server-api";
import type { BrandDTO } from "@/types/brand";
import type { PaginatedResult, ProductDTO, ProductSort } from "@/types/product";

export const revalidate = 60;

const PRODUCTS_PER_PAGE = 24;
const VALID_SORTS: ProductSort[] = ["relevance", "priceAsc", "priceDesc", "newest", "bestSellers"];

interface SearchPageProps {
  searchParams: Promise<{
    q?: string;
    page?: string;
    sort?: string;
    brand?: string;
    minPrice?: string;
    maxPrice?: string;
    promotional?: string;
  }>;
}

export function generateMetadata({ searchParams }: SearchPageProps): Promise<Metadata> {
  return searchParams.then((search) => ({
    title: search.q ? `Busca por "${search.q}"` : "Todos os produtos",
  }));
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const search = await searchParams;

  const page = Number(search.page) > 0 ? Number(search.page) : 1;
  const sort: ProductSort = VALID_SORTS.includes(search.sort as ProductSort)
    ? (search.sort as ProductSort)
    : search.q
      ? "relevance"
      : "newest";

  const [productsResult, brandsResponse] = await Promise.all([
    serverGet<PaginatedResult<ProductDTO>>("/products", {
      q: search.q,
      brand: search.brand,
      minPrice: search.minPrice ? Number(search.minPrice) : undefined,
      maxPrice: search.maxPrice ? Number(search.maxPrice) : undefined,
      promotional: search.promotional === "true" ? true : undefined,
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
        <span className="text-foreground">Busca</span>
      </nav>

      <div className="flex flex-col gap-2">
        <Heading as="h1" size="h1">
          {search.q ? `Resultados para "${search.q}"` : "Todos os produtos"}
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
              emptyTitle={search.q ? "Nenhum resultado encontrado" : "Nenhum produto encontrado"}
              emptyDescription={
                search.q
                  ? "Tente buscar por outro termo ou ajustar os filtros."
                  : "Tente ajustar os filtros."
              }
            />

            <CatalogPagination page={productsResult.meta.page} totalPages={productsResult.meta.totalPages} />
          </div>
        </div>
      </Suspense>
    </div>
  );
}
