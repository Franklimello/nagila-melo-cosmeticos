import { PackageSearchIcon } from "lucide-react";

import { ProductCard } from "@/components/catalog/product-card";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import type { ProductDTO } from "@/types/product";

interface ProductGridProps {
  products: ProductDTO[] | null;
  emptyTitle?: string;
  emptyDescription?: string;
}

function ProductGrid({
  products,
  emptyTitle = "Nenhum produto encontrado",
  emptyDescription = "Tente ajustar os filtros ou buscar por outro termo.",
}: ProductGridProps) {
  if (products === null) {
    return (
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <Skeleton key={index} className="aspect-[3/4] w-full rounded-card" />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <EmptyState icon={PackageSearchIcon} title={emptyTitle} description={emptyDescription} />
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export { ProductGrid };
