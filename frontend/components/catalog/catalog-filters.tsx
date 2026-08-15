"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Heading, Text } from "@/components/ui/typography";
import { cn } from "@/lib/utils";
import type { BrandDTO } from "@/types/brand";

const PRICE_BANDS: { id: string; label: string; minPrice?: number; maxPrice?: number }[] = [
  { id: "0-10000", label: "Até R$ 100", maxPrice: 10000 },
  { id: "10000-20000", label: "R$ 100 a R$ 200", minPrice: 10000, maxPrice: 20000 },
  { id: "20000-40000", label: "R$ 200 a R$ 400", minPrice: 20000, maxPrice: 40000 },
  { id: "40000", label: "Acima de R$ 400", minPrice: 40000 },
];

interface CatalogFiltersProps {
  brands: BrandDTO[];
  className?: string;
}

// Brand filtering renders as checkboxes (matches the category listing
// reference design) but stays single-select underneath, since the catalog
// API (product.service.ts resolveBrandFilter) only accepts one brand slug
// per query — selecting a brand clears any previous selection.
function CatalogFilters({ brands, className }: CatalogFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const activeBrand = searchParams.get("brand");
  const minPrice = searchParams.get("minPrice");
  const maxPrice = searchParams.get("maxPrice");
  const activeBand = PRICE_BANDS.find(
    (band) =>
      (band.minPrice ? String(band.minPrice) : null) === minPrice &&
      (band.maxPrice ? String(band.maxPrice) : null) === maxPrice,
  )?.id;

  function updateParams(mutate: (params: URLSearchParams) => void) {
    const params = new URLSearchParams(searchParams.toString());
    mutate(params);
    params.delete("page");
    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  function toggleBrand(slug: string) {
    updateParams((params) => {
      if (params.get("brand") === slug) {
        params.delete("brand");
      } else {
        params.set("brand", slug);
      }
    });
  }

  function selectPriceBand(bandId: string) {
    updateParams((params) => {
      const band = PRICE_BANDS.find((b) => b.id === bandId);
      params.delete("minPrice");
      params.delete("maxPrice");
      if (band?.minPrice) params.set("minPrice", String(band.minPrice));
      if (band?.maxPrice) params.set("maxPrice", String(band.maxPrice));
    });
  }

  const hasActiveFilters = Boolean(activeBrand || minPrice || maxPrice);

  return (
    <aside className={cn("flex flex-col gap-8", className)}>
      <div className="flex items-center justify-between gap-2">
        <Heading as="h2" size="h4">
          Filtros
        </Heading>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={() => router.push(pathname, { scroll: false })}
            className="text-body-sm text-muted-foreground underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:underline"
          >
            Limpar filtros
          </button>
        )}
      </div>

      {brands.length > 0 && (
        <div className="flex flex-col gap-3">
          <Text size="caption" className="font-semibold tracking-wide uppercase">
            Marca
          </Text>
          <div className="flex flex-col gap-2.5">
            {brands.map((brand) => (
              <label key={brand.id} className="flex cursor-pointer items-center gap-2.5">
                <Checkbox
                  checked={activeBrand === brand.slug}
                  onCheckedChange={() => toggleBrand(brand.slug)}
                />
                <Text size="body-sm">{brand.name}</Text>
              </label>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-col gap-3">
        <Text size="caption" className="font-semibold tracking-wide uppercase">
          Preço
        </Text>
        <RadioGroup value={activeBand ?? ""} onValueChange={(value) => selectPriceBand(String(value))}>
          <label className="flex cursor-pointer items-center gap-2.5">
            <RadioGroupItem value="" />
            <Text size="body-sm">Todos os preços</Text>
          </label>
          {PRICE_BANDS.map((band) => (
            <label key={band.id} className="flex cursor-pointer items-center gap-2.5">
              <RadioGroupItem value={band.id} />
              <Text size="body-sm">{band.label}</Text>
            </label>
          ))}
        </RadioGroup>
      </div>
    </aside>
  );
}

export { CatalogFilters };
