import Link from "next/link";
import Image from "next/image";

import { ProductGrid } from "@/components/catalog/product-grid";
import { NewsletterSignup } from "@/components/marketing/newsletter-signup";
import { Button } from "@/components/ui/button";
import { Heading, Text } from "@/components/ui/typography";
import { serverGet } from "@/lib/server-api";
import type { CategoryTreeNode } from "@/types/category";
import type { PaginatedResult, ProductDTO } from "@/types/product";

export const revalidate = 60;

async function getHomeData() {
  try {
    const [categories, bestSellers, promotional, newest] = await Promise.all([
      serverGet<{ data: CategoryTreeNode[] }>("/categories"),
      serverGet<PaginatedResult<ProductDTO>>("/products", { sort: "bestSellers", limit: 8 }),
      serverGet<PaginatedResult<ProductDTO>>("/products", { promotional: true, limit: 8 }),
      serverGet<PaginatedResult<ProductDTO>>("/products", { sort: "newest", limit: 8 }),
    ]);

    return {
      categories: categories.data,
      bestSellers: bestSellers.data,
      promotional: promotional.data,
      newest: newest.data,
    };
  } catch {
    return {
      categories: [],
      bestSellers: [],
      promotional: [],
      newest: [],
    };
  }
}

function SectionHeader({ title, seeAllHref }: { title: string; seeAllHref?: string }) {
  return (
    <div className="flex items-end justify-between gap-4">
      <Heading as="h2" size="h2">
        {title}
      </Heading>
      {seeAllHref && (
        <Link
          href={seeAllHref}
          className="shrink-0 text-body-sm font-medium text-primary-700 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/30"
        >
          Ver todos
        </Link>
      )}
    </div>
  );
}

export default async function Home() {
  const { categories, bestSellers, promotional, newest } = await getHomeData();

  return (
    <div className="flex flex-col gap-16 pb-16">
      <section className="bg-rose-gray-50">
        <div className="mx-auto flex max-w-(--breakpoint-xl) flex-col items-center gap-5 px-4 py-24 text-center md:px-6 md:py-32">
          <span className="text-caption font-medium tracking-[2px] text-primary-700 uppercase">
            Nagila Melo
          </span>
          <Heading as="h1" size="display" className="max-w-3xl">
            Perfumaria e beleza para todos os momentos
          </Heading>
          <div className="h-px w-16 bg-primary-600" aria-hidden="true" />
          <Text size="body-lg" muted className="max-w-xl">
            Perfumes, cosméticos e cuidados pessoais nacionais e importados, com entrega para
            todo o Brasil.
          </Text>
          <Button size="lg" nativeButton={false} render={<Link href="/busca" />} className="mt-2">
            Explorar produtos
          </Button>
        </div>
      </section>

      {categories.length > 0 && (
        <section className="mx-auto w-full max-w-(--breakpoint-xl) px-4 md:px-6">
          <SectionHeader title="Categorias em destaque" />
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/categoria/${category.slug}`}
                className="flex flex-col items-center gap-2 rounded-card border border-border bg-card p-4 text-center outline-none transition-colors hover:bg-rose-gray-50 focus-visible:ring-3 focus-visible:ring-ring/30"
              >
                <div className="relative flex size-16 items-center justify-center overflow-hidden rounded-full bg-primary-50">
                  {category.imageUrl ? (
                    <Image src={category.imageUrl} alt="" fill className="object-cover" />
                  ) : (
                    <span className="text-h4 font-semibold text-primary-700">
                      {category.name.slice(0, 1)}
                    </span>
                  )}
                </div>
                <Text size="body-sm" className="font-medium">
                  {category.name}
                </Text>
              </Link>
            ))}
          </div>
        </section>
      )}

      {bestSellers.length > 0 && (
        <section className="mx-auto w-full max-w-(--breakpoint-xl) px-4 md:px-6">
          <SectionHeader title="Mais vendidos" seeAllHref="/busca?sort=bestSellers" />
          <div className="mt-6">
            <ProductGrid products={bestSellers} />
          </div>
        </section>
      )}

      <section className="bg-primary-900">
        <div className="mx-auto flex max-w-(--breakpoint-xl) flex-col items-center gap-4 px-4 py-16 text-center text-primary-50 md:px-6">
          <Heading as="h2" size="h2" className="max-w-2xl text-primary-50">
            Uma curadoria de perfumaria para cada momento
          </Heading>
          <Text size="body-lg" className="max-w-xl text-primary-100">
            Marcas nacionais e importadas selecionadas com cuidado, para você encontrar o perfume
            que conta a sua história.
          </Text>
          <Button
            size="lg"
            variant="secondary"
            nativeButton={false}
            render={<Link href="/busca" />}
            className="mt-2 border-primary-50/30 bg-transparent text-primary-50 hover:bg-primary-50/10"
          >
            Ver toda a coleção
          </Button>
        </div>
      </section>

      {promotional.length > 0 && (
        <section className="mx-auto w-full max-w-(--breakpoint-xl) px-4 md:px-6">
          <SectionHeader title="Em promoção" seeAllHref="/busca?promotional=true" />
          <div className="mt-6">
            <ProductGrid products={promotional} />
          </div>
        </section>
      )}

      {newest.length > 0 && (
        <section className="mx-auto w-full max-w-(--breakpoint-xl) px-4 md:px-6">
          <SectionHeader title="Novidades" seeAllHref="/busca?sort=newest" />
          <div className="mt-6">
            <ProductGrid products={newest} />
          </div>
        </section>
      )}

      <section className="bg-primary-900">
        <div className="mx-auto flex max-w-(--breakpoint-xl) flex-col items-center gap-4 px-4 py-16 text-center md:px-6">
          <Heading as="h2" size="h3" className="text-primary-50">
            Fique por dentro das novidades
          </Heading>
          <Text muted className="max-w-md text-primary-100">
            Lançamentos, promoções e curadorias exclusivas direto no seu e-mail.
          </Text>
          <NewsletterSignup />
        </div>
      </section>
    </div>
  );
}
