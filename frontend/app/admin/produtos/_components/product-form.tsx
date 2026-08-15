"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { PlusIcon, Trash2Icon } from "lucide-react";
import { toast } from "sonner";

import {
  ProductImageManager,
  type ProductImageFormValue,
} from "@/components/admin/product-image-manager";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Heading } from "@/components/ui/typography";
import { centsToReaisInput, reaisInputToCents } from "@/lib/money";
import { brandService } from "@/services/brand.service";
import { categoryService } from "@/services/category.service";
import { productService, type ProductInput } from "@/services/product.service";
import type { BrandDTO } from "@/types/brand";
import type { CategoryDTO } from "@/types/category";
import type { ProductAdminDTO } from "@/types/product";

const NONE = "__none__";

interface ProductFormState {
  name: string;
  sku: string;
  barcode: string;
  brandId: string;
  categoryId: string;
  shortDescription: string;
  description: string;
  price: string;
  promotionalPrice: string;
  cost: string;
  stock: string;
  minStock: string;
  images: ProductImageFormValue[];
  attributes: { key: string; value: string }[];
  tags: string;
  isActive: boolean;
  isFeatured: boolean;
  isBestSeller: boolean;
}

function toFormState(product?: ProductAdminDTO): ProductFormState {
  return {
    name: product?.name ?? "",
    sku: product?.sku ?? "",
    barcode: product?.barcode ?? "",
    brandId: product?.brandId ?? NONE,
    categoryId: product?.categoryId ?? NONE,
    shortDescription: product?.shortDescription ?? "",
    description: product?.description ?? "",
    price: product ? centsToReaisInput(product.price) : "",
    promotionalPrice: product?.promotionalPrice ? centsToReaisInput(product.promotionalPrice) : "",
    cost: product?.cost ? centsToReaisInput(product.cost) : "",
    stock: product ? String(product.stock) : "0",
    minStock: product ? String(product.minStock) : "0",
    images:
      product?.images.map((image) => ({ fileId: image.fileId, url: image.url, alt: image.alt })) ?? [],
    attributes: product ? Object.entries(product.attributes).map(([key, value]) => ({ key, value })) : [],
    tags: product?.tags.join(", ") ?? "",
    isActive: product?.isActive ?? true,
    isFeatured: product?.isFeatured ?? false,
    isBestSeller: product?.isBestSeller ?? false,
  };
}

interface ProductFormProps {
  product?: ProductAdminDTO;
}

// Shared by app/admin/produtos/novo and app/admin/produtos/[id]/editar — the
// only difference is whether `product` is passed (edit) or omitted (create).
function ProductForm({ product }: ProductFormProps) {
  const router = useRouter();
  const [form, setForm] = React.useState<ProductFormState>(() => toFormState(product));
  const [brands, setBrands] = React.useState<BrandDTO[]>([]);
  const [categories, setCategories] = React.useState<CategoryDTO[]>([]);
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [saving, setSaving] = React.useState(false);

  React.useEffect(() => {
    brandService.listAdmin().then(setBrands, () => setBrands([]));
    categoryService.listAdmin().then(setCategories, () => setCategories([]));
  }, []);

  function updateAttribute(index: number, field: "key" | "value", value: string) {
    setForm((f) => {
      const attributes = [...f.attributes];
      attributes[index] = { ...attributes[index], [field]: value };
      return { ...f, attributes };
    });
  }

  function addAttribute() {
    setForm((f) => ({ ...f, attributes: [...f.attributes, { key: "", value: "" }] }));
  }

  function removeAttribute(index: number) {
    setForm((f) => ({ ...f, attributes: f.attributes.filter((_, i) => i !== index) }));
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    const fieldErrors: Record<string, string> = {};
    if (form.name.trim().length < 2) fieldErrors.name = "Informe o nome do produto.";
    if (form.sku.trim().length < 1) fieldErrors.sku = "Informe o SKU do produto.";

    const priceCents = reaisInputToCents(form.price);
    if (priceCents === null || priceCents <= 0) fieldErrors.price = "Informe um preço válido.";

    const promoCents = form.promotionalPrice.trim() ? reaisInputToCents(form.promotionalPrice) : null;
    if (form.promotionalPrice.trim() && (promoCents === null || (priceCents && promoCents >= priceCents))) {
      fieldErrors.promotionalPrice = "O preço promocional deve ser menor que o preço.";
    }

    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setSaving(true);

    const attributes = Object.fromEntries(
      form.attributes
        .filter((attribute) => attribute.key.trim())
        .map((attribute) => [attribute.key.trim(), attribute.value.trim()]),
    );

    const input: ProductInput = {
      name: form.name.trim(),
      sku: form.sku.trim(),
      barcode: form.barcode.trim() || undefined,
      brandId: form.brandId === NONE ? undefined : form.brandId,
      categoryId: form.categoryId === NONE ? undefined : form.categoryId,
      shortDescription: form.shortDescription.trim() || undefined,
      description: form.description.trim() || undefined,
      price: priceCents!,
      promotionalPrice: promoCents ?? undefined,
      cost: form.cost.trim() ? (reaisInputToCents(form.cost) ?? undefined) : undefined,
      stock: form.stock.trim() ? Number(form.stock) : undefined,
      minStock: form.minStock.trim() ? Number(form.minStock) : undefined,
      images: form.images.map((image, index) => ({ ...image, order: index })),
      attributes,
      tags: form.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      isActive: form.isActive,
      isFeatured: form.isFeatured,
      isBestSeller: form.isBestSeller,
    };

    try {
      if (product) {
        await productService.update(product.id, input);
        toast.success("Produto atualizado.");
      } else {
        await productService.create(input);
        toast.success("Produto criado.");
      }
      router.push("/admin/produtos");
    } catch {
      toast.error("Não foi possível salvar o produto. Verifique os dados e tente novamente.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Nome" htmlFor="product-name" error={errors.name} required className="sm:col-span-2">
          <Input
            id="product-name"
            value={form.name}
            aria-invalid={Boolean(errors.name)}
            onChange={(event) => setForm((f) => ({ ...f, name: event.target.value }))}
          />
        </FormField>

        <FormField label="SKU" htmlFor="product-sku" error={errors.sku} required>
          <Input
            id="product-sku"
            value={form.sku}
            aria-invalid={Boolean(errors.sku)}
            onChange={(event) => setForm((f) => ({ ...f, sku: event.target.value }))}
          />
        </FormField>

        <FormField label="Código de barras" htmlFor="product-barcode">
          <Input
            id="product-barcode"
            value={form.barcode}
            onChange={(event) => setForm((f) => ({ ...f, barcode: event.target.value }))}
          />
        </FormField>

        <FormField label="Marca" htmlFor="product-brand">
          <Select
            value={form.brandId}
            onValueChange={(value) => setForm((f) => ({ ...f, brandId: String(value) }))}
          >
            <SelectTrigger id="product-brand" className="h-11 w-full rounded-control">
              <SelectValue>
                {(value: string) =>
                  value === NONE ? "Nenhuma" : (brands.find((brand) => brand.id === value)?.name ?? "Nenhuma")
                }
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={NONE}>Nenhuma</SelectItem>
              {brands.map((brand) => (
                <SelectItem key={brand.id} value={brand.id}>
                  {brand.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FormField>

        <FormField label="Categoria" htmlFor="product-category">
          <Select
            value={form.categoryId}
            onValueChange={(value) => setForm((f) => ({ ...f, categoryId: String(value) }))}
          >
            <SelectTrigger id="product-category" className="h-11 w-full rounded-control">
              <SelectValue>
                {(value: string) => {
                  if (value === NONE) return "Nenhuma";
                  const category = categories.find((c) => c.id === value);
                  if (!category) return "Nenhuma";
                  return category.parentId ? `— ${category.name}` : category.name;
                }}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={NONE}>Nenhuma</SelectItem>
              {categories.map((category) => (
                <SelectItem key={category.id} value={category.id}>
                  {category.parentId ? `— ${category.name}` : category.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FormField>
      </div>

      <div className="flex flex-col gap-4">
        <FormField label="Descrição curta" htmlFor="product-short-description">
          <Input
            id="product-short-description"
            value={form.shortDescription}
            onChange={(event) => setForm((f) => ({ ...f, shortDescription: event.target.value }))}
          />
        </FormField>

        <FormField label="Descrição completa" htmlFor="product-description">
          <Textarea
            id="product-description"
            rows={5}
            value={form.description}
            onChange={(event) => setForm((f) => ({ ...f, description: event.target.value }))}
          />
        </FormField>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <FormField label="Preço (R$)" htmlFor="product-price" error={errors.price} required>
          <Input
            id="product-price"
            inputMode="decimal"
            placeholder="0,00"
            value={form.price}
            aria-invalid={Boolean(errors.price)}
            onChange={(event) => setForm((f) => ({ ...f, price: event.target.value }))}
          />
        </FormField>

        <FormField
          label="Preço promocional (R$)"
          htmlFor="product-promo-price"
          error={errors.promotionalPrice}
        >
          <Input
            id="product-promo-price"
            inputMode="decimal"
            placeholder="0,00"
            value={form.promotionalPrice}
            aria-invalid={Boolean(errors.promotionalPrice)}
            onChange={(event) => setForm((f) => ({ ...f, promotionalPrice: event.target.value }))}
          />
        </FormField>

        <FormField label="Custo (R$)" htmlFor="product-cost" helpText="Uso interno, não é exibido na loja.">
          <Input
            id="product-cost"
            inputMode="decimal"
            placeholder="0,00"
            value={form.cost}
            onChange={(event) => setForm((f) => ({ ...f, cost: event.target.value }))}
          />
        </FormField>

        <FormField label="Estoque" htmlFor="product-stock">
          <Input
            id="product-stock"
            type="number"
            min={0}
            value={form.stock}
            onChange={(event) => setForm((f) => ({ ...f, stock: event.target.value }))}
          />
        </FormField>

        <FormField label="Estoque mínimo" htmlFor="product-min-stock">
          <Input
            id="product-min-stock"
            type="number"
            min={0}
            value={form.minStock}
            onChange={(event) => setForm((f) => ({ ...f, minStock: event.target.value }))}
          />
        </FormField>
      </div>

      <div className="flex flex-col gap-3">
        <Heading as="h2" size="h4">
          Imagens
        </Heading>
        <ProductImageManager images={form.images} onChange={(images) => setForm((f) => ({ ...f, images }))} />
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <Heading as="h2" size="h4">
            Atributos
          </Heading>
          <Button type="button" variant="outline" size="sm" onClick={addAttribute}>
            <PlusIcon /> Adicionar atributo
          </Button>
        </div>
        {form.attributes.length === 0 && (
          <p className="text-body-sm text-muted-foreground">
            Ex.: Volume, Concentração, Família olfativa — opcionais e variam por categoria.
          </p>
        )}
        <div className="flex flex-col gap-2">
          {form.attributes.map((attribute, index) => (
            <div key={index} className="flex items-center gap-2">
              <Input
                placeholder="Nome (ex.: Volume)"
                value={attribute.key}
                onChange={(event) => updateAttribute(index, "key", event.target.value)}
              />
              <Input
                placeholder="Valor (ex.: 100ml)"
                value={attribute.value}
                onChange={(event) => updateAttribute(index, "value", event.target.value)}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label="Remover atributo"
                onClick={() => removeAttribute(index)}
              >
                <Trash2Icon />
              </Button>
            </div>
          ))}
        </div>
      </div>

      <FormField label="Tags" htmlFor="product-tags" helpText="Separadas por vírgula.">
        <Input
          id="product-tags"
          value={form.tags}
          onChange={(event) => setForm((f) => ({ ...f, tags: event.target.value }))}
        />
      </FormField>

      <div className="flex flex-wrap gap-6">
        <label className="flex items-center gap-2.5">
          <Checkbox
            checked={form.isActive}
            onCheckedChange={(checked) => setForm((f) => ({ ...f, isActive: checked }))}
          />
          <span className="text-body-sm">Ativo (visível na loja)</span>
        </label>
        <label className="flex items-center gap-2.5">
          <Checkbox
            checked={form.isFeatured}
            onCheckedChange={(checked) => setForm((f) => ({ ...f, isFeatured: checked }))}
          />
          <span className="text-body-sm">Destaque</span>
        </label>
        <label className="flex items-center gap-2.5">
          <Checkbox
            checked={form.isBestSeller}
            onCheckedChange={(checked) => setForm((f) => ({ ...f, isBestSeller: checked }))}
          />
          <span className="text-body-sm">Mais vendido</span>
        </label>
      </div>

      <div className="flex justify-end gap-2 border-t border-border pt-6">
        <Button type="button" variant="outline" onClick={() => router.push("/admin/produtos")}>
          Cancelar
        </Button>
        <Button type="submit" disabled={saving}>
          {saving ? "Salvando..." : "Salvar produto"}
        </Button>
      </div>
    </form>
  );
}

export { ProductForm };
