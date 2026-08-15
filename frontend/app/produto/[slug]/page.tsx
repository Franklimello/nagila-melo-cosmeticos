import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { ProductDetailActions } from "@/components/catalog/product-detail-actions";
import { ProductGallery } from "@/components/catalog/product-gallery";
import { ProductGrid } from "@/components/catalog/product-grid";
import { Badge } from "@/components/ui/badge";
import { Heading, Text } from "@/components/ui/typography";
import { formatCentsToBRL } from "@/lib/money";
import { serverGetOrNull } from "@/lib/server-api";
import type { ProductDTO } from "@/types/product";

export const revalidate = 60;

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

interface ProductResponse {
  data: ProductDTO;
  related: ProductDTO[];
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const response = await serverGetOrNull<ProductResponse>(`/products/${slug}`);

  if (!response) {
    return {};
  }

  const { data: product } = response;
  return {
    title: product.seo.metaTitle || product.name,
    description: product.seo.metaDescription || product.shortDescription || undefined,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const response = await serverGetOrNull<ProductResponse>(`/products/${slug}`);

  if (!response) {
    notFound();
  }

  const { data: product, related } = response;
  const hasPromo = product.promotionalPrice !== null && product.promotionalPrice < product.price;
  const displayPrice = hasPromo ? product.promotionalPrice! : product.price;
  const installment = Math.floor(displayPrice / 3);
  const attributeEntries = Object.entries(product.attributes).filter(([, value]) => value);

  return (
    <div className="mx-auto flex w-full max-w-(--breakpoint-xl) flex-col gap-12 px-4 py-8 md:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="text-body-sm text-muted-foreground">
        <Link href="/" className="outline-none hover:text-foreground hover:underline focus-visible:underline">
          Início
        </Link>
        {product.category && (
          <>
            <span className="mx-2">/</span>
            <Link
              href={`/categoria/${product.category.slug}`}
              className="outline-none hover:text-foreground hover:underline focus-visible:underline"
            >
              {product.category.name}
            </Link>
          </>
        )}
        <span className="mx-2">/</span>
        <span className="text-foreground">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <ProductGallery images={product.images} productName={product.name} />

        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            {product.brand && (
              <Text size="caption" muted className="uppercase tracking-wide">
                {product.brand.name}
              </Text>
            )}
            <Heading as="h1" size="h1">
              {product.name}
            </Heading>
          </div>

          <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="font-heading text-h2 font-semibold text-foreground">
                {formatCentsToBRL(displayPrice)}
              </span>
              {hasPromo && (
                <span className="text-body text-muted-foreground line-through">
                  {formatCentsToBRL(product.price)}
                </span>
              )}
              {hasPromo && <Badge variant="destructive">Promoção</Badge>}
              {product.stock <= 0 && (
                <Badge variant="outline">Indisponível</Badge>
              )}
            </div>
            {product.stock > 0 && (
              <Text size="body-sm" muted>
                ou 3x de {formatCentsToBRL(installment)} sem juros
              </Text>
            )}
          </div>

          {product.shortDescription && <Text muted>{product.shortDescription}</Text>}

          {attributeEntries.length > 0 && (
            <dl className="grid grid-cols-2 gap-3 border-y border-border py-4">
              {attributeEntries.map(([key, value]) => (
                <div key={key} className="flex flex-col gap-0.5">
                  <dt className="text-caption font-medium tracking-wide text-muted-foreground uppercase">
                    {key}
                  </dt>
                  <dd className="text-body-sm text-foreground">{value}</dd>
                </div>
              ))}
            </dl>
          )}

          <ProductDetailActions stock={product.stock} />

          {product.description && (
            <div className="flex flex-col gap-2 border-t border-border pt-6">
              <Heading as="h2" size="h4">
                Descrição
              </Heading>
              <Text muted className="whitespace-pre-line">
                {product.description}
              </Text>
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="flex flex-col gap-6">
          <Heading as="h2" size="h2">
            Você também pode gostar
          </Heading>
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  );
}
