import Image from "next/image";
import Link from "next/link";
import { ImageOffIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Text } from "@/components/ui/typography";
import { formatCentsToBRL } from "@/lib/money";
import { cn } from "@/lib/utils";
import type { ProductDTO } from "@/types/product";

interface ProductCardProps {
  product: ProductDTO;
  className?: string;
}

// docs/UI-DESIGN-SYSTEM.md §7.5 (card) + "Product Card" guidance in the
// ecommerce-ux skill: image, name, price, promotional price, availability.
function ProductCard({ product, className }: ProductCardProps) {
  const cover = product.images[0];
  const outOfStock = product.stock <= 0;
  const hasPromo = product.promotionalPrice !== null && product.promotionalPrice < product.price;

  return (
    <Link
      href={`/produto/${product.slug}`}
      className={cn(
        "group flex flex-col overflow-hidden rounded-card border border-border bg-card outline-none transition-shadow focus-visible:ring-3 focus-visible:ring-ring/30",
        className,
      )}
    >
      <div className="relative aspect-square w-full overflow-hidden bg-muted">
        {cover ? (
          <Image
            src={cover.url}
            alt={cover.alt || product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-muted-foreground">
            <ImageOffIcon className="size-8" aria-hidden="true" />
          </div>
        )}
        {outOfStock && (
          <Badge variant="outline" className="absolute top-2 left-2 bg-card">
            Indisponível
          </Badge>
        )}
        {!outOfStock && hasPromo && (
          <Badge variant="destructive" className="absolute top-2 left-2">
            Promoção
          </Badge>
        )}
      </div>

      <div className="flex flex-col gap-1 p-3">
        {product.brand && (
          <Text size="caption" muted className="uppercase tracking-wide">
            {product.brand.name}
          </Text>
        )}
        <Text size="body-sm" className="line-clamp-2 font-medium text-foreground">
          {product.name}
        </Text>
        <div className="mt-1 flex items-baseline gap-2">
          {hasPromo ? (
            <>
              <Text size="body-sm" className="font-semibold text-primary-700">
                {formatCentsToBRL(product.promotionalPrice!)}
              </Text>
              <Text size="caption" muted className="line-through">
                {formatCentsToBRL(product.price)}
              </Text>
            </>
          ) : (
            <Text size="body-sm" className="font-semibold text-foreground">
              {formatCentsToBRL(product.price)}
            </Text>
          )}
        </div>
      </div>
    </Link>
  );
}

export { ProductCard };
