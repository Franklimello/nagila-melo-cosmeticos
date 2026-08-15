"use client";

import * as React from "react";
import { useParams } from "next/navigation";

import { ProductForm } from "@/app/admin/produtos/_components/product-form";
import { ErrorState } from "@/components/ui/error-state";
import { Skeleton } from "@/components/ui/skeleton";
import { Heading } from "@/components/ui/typography";
import { productService } from "@/services/product.service";
import type { ProductAdminDTO } from "@/types/product";

export default function EditProductPage() {
  const params = useParams<{ id: string }>();
  const [product, setProduct] = React.useState<ProductAdminDTO | null | "error">(null);

  React.useEffect(() => {
    productService.getAdmin(params.id).then(setProduct, () => setProduct("error"));
  }, [params.id]);

  if (product === "error") {
    return (
      <ErrorState
        title="Não foi possível carregar o produto"
        description="Verifique sua conexão e tente novamente."
      />
    );
  }

  if (!product) {
    return (
      <div className="flex flex-col gap-4">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <Heading as="h1" size="h2">
        Editar produto
      </Heading>
      <ProductForm product={product} />
    </div>
  );
}
