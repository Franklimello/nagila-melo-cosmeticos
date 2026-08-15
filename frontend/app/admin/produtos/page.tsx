"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ImageOffIcon, PackageIcon, PencilIcon, PlusIcon } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Heading } from "@/components/ui/typography";
import { formatCentsToBRL } from "@/lib/money";
import { productService } from "@/services/product.service";
import type { ProductAdminDTO } from "@/types/product";

export default function AdminProductsPage() {
  const [products, setProducts] = React.useState<ProductAdminDTO[] | null>(null);

  React.useEffect(() => {
    productService.listAdmin({ limit: 60, sort: "newest" }).then(
      (result) => setProducts(result.data),
      () => {
        toast.error("Não foi possível carregar os produtos.");
        setProducts([]);
      },
    );
  }, []);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <Heading as="h1" size="h2">
          Produtos
        </Heading>
        <Button nativeButton={false} render={<Link href="/admin/produtos/novo" />}>
          <PlusIcon /> Novo produto
        </Button>
      </div>

      {products === null && <Skeleton className="h-64 w-full" />}

      {products?.length === 0 && (
        <EmptyState
          icon={PackageIcon}
          title="Nenhum produto cadastrado"
          description="Crie o primeiro produto do catálogo."
          action={
            <Button nativeButton={false} render={<Link href="/admin/produtos/novo" />}>
              Novo produto
            </Button>
          }
        />
      )}

      {products && products.length > 0 && (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Produto</TableHead>
              <TableHead>SKU</TableHead>
              <TableHead>Preço</TableHead>
              <TableHead>Estoque</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="relative size-10 shrink-0 overflow-hidden border border-border bg-muted">
                      {product.images[0] ? (
                        <Image src={product.images[0].url} alt="" fill className="object-cover" />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                          <ImageOffIcon className="size-4" />
                        </div>
                      )}
                    </div>
                    <span className="font-medium">{product.name}</span>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground">{product.sku}</TableCell>
                <TableCell>{formatCentsToBRL(product.price)}</TableCell>
                <TableCell>{product.stock}</TableCell>
                <TableCell>
                  <Badge variant={product.isActive ? "success" : "outline"}>
                    {product.isActive ? "Ativo" : "Inativo"}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label="Editar produto"
                    nativeButton={false}
                    render={<Link href={`/admin/produtos/${product.id}/editar`} />}
                  >
                    <PencilIcon />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}
