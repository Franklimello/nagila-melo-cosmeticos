"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  ImageOffIcon,
  MinusIcon,
  PlusIcon,
  ShieldCheckIcon,
  ShoppingBagIcon,
  Trash2Icon,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Heading, Text } from "@/components/ui/typography";
import { useAuth } from "@/hooks/use-auth";
import { useCart } from "@/hooks/use-cart";
import { formatCentsToBRL } from "@/lib/money";
import { shippingService } from "@/services/shipping.service";
import type { ShippingOption } from "@/types/shipping";
import { toast } from "sonner";

export default function CartPage() {
  const { cart, loading, updateQuantity, removeItem, clearCart } = useCart();
  const { user, signIn } = useAuth();
  const [updatingId, setUpdatingId] = React.useState<string | null>(null);
  const [cepInput, setCepInput] = React.useState("");
  const [calculatingShipping, setCalculatingShipping] = React.useState(false);
  const [shippingOptions, setShippingOptions] = React.useState<ShippingOption[]>([]);
  const [selectedShippingId, setSelectedShippingId] = React.useState<string | null>(null);

  async function handleCalculateShipping() {
    const cleanCep = cepInput.replace(/\D/g, "");
    if (cleanCep.length !== 8) {
      toast.error("Informe um CEP válido com 8 dígitos.");
      return;
    }

    setCalculatingShipping(true);
    try {
      const options = await shippingService.calculateRates({
        zipCode: cleanCep,
        subtotalCents: cart.subtotal,
      });
      setShippingOptions(options);
      if (options.length > 0 && !selectedShippingId) {
        setSelectedShippingId(options[0]!.id);
      }
    } catch {
      toast.error("Não foi possível calcular o frete para este CEP.");
    } finally {
      setCalculatingShipping(false);
    }
  }

  const selectedShipping = shippingOptions.find((o) => o.id === selectedShippingId) ?? null;
  const shippingCost = selectedShipping ? selectedShipping.price : 0;
  const estimatedTotal = cart.subtotal + shippingCost;

  if (loading) {
    return (
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
        <div className="h-8 w-48 animate-pulse rounded bg-muted" />
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="flex flex-col gap-4 lg:col-span-2">
            {[1, 2].map((i) => (
              <div key={i} className="h-28 animate-pulse rounded-card border border-border bg-card" />
            ))}
          </div>
          <div className="h-64 animate-pulse rounded-card border border-border bg-card lg:col-span-1" />
        </div>
      </div>
    );
  }

  if (cart.items.length === 0) {
    return (
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 py-16 sm:px-6 lg:px-8">
        <EmptyState
          icon={ShoppingBagIcon}
          title="Sua sacola está vazia"
          description="Você ainda não adicionou nenhum item à sua sacola de compras. Explore nosso catálogo e encontre seus perfumes e cosméticos favoritos."
          action={
            <Button nativeButton={false} render={<Link href="/busca" />}>
              Explorar produtos
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Heading as="h1" size="h2">
            Sua Sacola
          </Heading>
          <Badge variant="secondary" className="text-body-sm">
            {cart.itemCount} {cart.itemCount === 1 ? "item" : "itens"}
          </Badge>
        </div>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => clearCart()}
          className="text-muted-foreground hover:text-destructive"
        >
          <Trash2Icon className="size-4" />
          Limpar sacola
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Lista de Itens */}
        <div className="flex flex-col gap-4 lg:col-span-2">
          {cart.items.map((item) => {
            const isUpdating = updatingId === item.productId;
            const hasPromo = item.promotionalPrice !== null && item.promotionalPrice < item.price;
            const outOfStock = item.stock <= 0;

            return (
              <Card key={item.productId} className="overflow-hidden">
                <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:gap-6">
                  {/* Imagem */}
                  <Link
                    href={`/produto/${item.slug}`}
                    className="relative aspect-square size-24 shrink-0 overflow-hidden rounded border border-border bg-muted"
                  >
                    {item.image ? (
                      <Image
                        src={item.image.url}
                        alt={item.image.alt || item.name}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                        <ImageOffIcon className="size-6" aria-hidden="true" />
                      </div>
                    )}
                  </Link>

                  {/* Informações */}
                  <div className="flex flex-1 flex-col gap-1">
                    <Link
                      href={`/produto/${item.slug}`}
                      className="font-medium text-foreground transition-colors hover:text-primary-600"
                    >
                      {item.name}
                    </Link>
                    <Text size="caption" muted>
                      SKU: {item.sku}
                    </Text>

                    <div className="mt-1 flex items-baseline gap-2">
                      <span className="text-body font-semibold text-foreground">
                        {formatCentsToBRL(item.effectivePrice)}
                      </span>
                      {hasPromo && (
                        <span className="text-body-sm text-muted-foreground line-through">
                          {formatCentsToBRL(item.price)}
                        </span>
                      )}
                    </div>

                    {!item.isAvailable && (
                      <div className="mt-1">
                        <Badge variant="destructive">
                          {outOfStock ? "Produto esgotado" : `Apenas ${item.stock} disponíveis`}
                        </Badge>
                      </div>
                    )}
                  </div>

                  {/* Seletor de quantidade */}
                  <div className="flex items-center gap-3">
                    <div className="flex items-center rounded border border-border">
                      <button
                        type="button"
                        disabled={isUpdating || item.quantity <= 1}
                        onClick={async () => {
                          setUpdatingId(item.productId);
                          try {
                            await updateQuantity(item.productId, item.quantity - 1);
                          } finally {
                            setUpdatingId(null);
                          }
                        }}
                        aria-label="Diminuir quantidade"
                        className="flex size-9 items-center justify-center text-foreground outline-none transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <MinusIcon className="size-3.5" />
                      </button>
                      <span className="flex w-9 items-center justify-center text-body-sm font-medium">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        disabled={isUpdating || item.quantity >= item.stock}
                        onClick={async () => {
                          setUpdatingId(item.productId);
                          try {
                            await updateQuantity(item.productId, item.quantity + 1);
                          } finally {
                            setUpdatingId(null);
                          }
                        }}
                        aria-label="Aumentar quantidade"
                        className="flex size-9 items-center justify-center text-foreground outline-none transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <PlusIcon className="size-3.5" />
                      </button>
                    </div>

                    {/* Subtotal do item */}
                    <div className="w-24 text-right sm:text-right">
                      <span className="text-body font-semibold text-foreground">
                        {formatCentsToBRL(item.subtotal)}
                      </span>
                    </div>

                    {/* Botão remover */}
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeItem(item.productId)}
                      aria-label={`Remover ${item.name} da sacola`}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      <Trash2Icon className="size-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Resumo do Pedido */}
        <div className="lg:col-span-1">
          <Card className="sticky top-20">
            <CardHeader className="pb-4">
              <CardTitle>Resumo do Pedido</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="flex items-center justify-between text-body-sm">
                <span className="text-muted-foreground">Subtotal ({cart.itemCount} itens)</span>
                <span className="font-medium text-foreground">{formatCentsToBRL(cart.subtotal)}</span>
              </div>

              <div className="flex items-center justify-between text-body-sm">
                <span className="text-muted-foreground">Frete</span>
                <span className="text-foreground">
                  {selectedShipping
                    ? selectedShipping.price === 0
                      ? "Grátis"
                      : formatCentsToBRL(selectedShipping.price)
                    : "Calcule abaixo"}
                </span>
              </div>

              {/* Calculadora de Frete */}
              <div className="flex flex-col gap-2 rounded-lg border border-border/70 bg-muted/30 p-3">
                <span className="text-caption font-medium text-foreground">Calcular frete e prazo</span>
                <div className="flex gap-2">
                  <Input
                    placeholder="00000-000"
                    maxLength={9}
                    value={cepInput}
                    onChange={(e) => setCepInput(e.target.value)}
                    className="h-9 bg-card text-body-sm"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={calculatingShipping || cepInput.replace(/\D/g, "").length !== 8}
                    onClick={handleCalculateShipping}
                    className="shrink-0"
                  >
                    {calculatingShipping ? "..." : "Calcular"}
                  </Button>
                </div>

                {shippingOptions.length > 0 && (
                  <div className="mt-2 flex flex-col gap-1.5">
                    {shippingOptions.map((opt) => (
                      <label
                        key={opt.id}
                        className="flex cursor-pointer items-center justify-between rounded border border-border bg-card p-2 text-caption transition-colors hover:bg-muted"
                      >
                        <div className="flex items-center gap-2">
                          <input
                            type="radio"
                            name="shippingOption"
                            checked={selectedShippingId === opt.id}
                            onChange={() => setSelectedShippingId(opt.id)}
                            className="text-primary-600"
                          />
                          <div className="flex flex-col">
                            <span className="font-medium text-foreground">{opt.name}</span>
                            <span className="text-muted-foreground">
                              {opt.estimatedDaysMin}-{opt.estimatedDaysMax} dias úteis
                            </span>
                          </div>
                        </div>
                        <span className="font-semibold text-foreground">
                          {opt.price === 0 ? "Grátis" : formatCentsToBRL(opt.price)}
                        </span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              <Separator />

              <div className="flex items-baseline justify-between">
                <span className="text-body font-medium text-foreground">Total estimado</span>
                <span className="font-heading text-h3 font-semibold text-foreground">
                  {formatCentsToBRL(estimatedTotal)}
                </span>
              </div>

              {cart.hasUnavailableItems && (
                <div className="rounded border border-destructive/30 bg-destructive/10 p-3 text-caption text-destructive">
                  Há produtos indisponíveis ou com quantidade acima do estoque na sua sacola. Ajuste as quantidades para continuar.
                </div>
              )}

              {user ? (
                <Button
                  size="lg"
                  className="w-full"
                  disabled={cart.items.length === 0 || cart.hasUnavailableItems}
                  nativeButton={false}
                  render={<Link href="/checkout" />}
                >
                  Finalizar compra <ArrowRightIcon className="size-4" />
                </Button>
              ) : (
                <div className="flex flex-col gap-2">
                  <Button
                    size="lg"
                    className="w-full"
                    disabled={cart.items.length === 0 || cart.hasUnavailableItems}
                    onClick={() => signIn()}
                  >
                    Entrar para finalizar compra <ArrowRightIcon className="size-4" />
                  </Button>
                  <Text size="caption" muted className="text-center">
                    Você pode continuar como visitante ou entrar com Google para salvar seus dados.
                  </Text>
                </div>
              )}

              <div className="mt-2 flex items-center justify-center gap-2 text-caption text-muted-foreground">
                <ShieldCheckIcon className="size-4 text-emerald-600" />
                <span>Compra 100% segura e protegida</span>
              </div>

              <div className="text-center">
                <Link
                  href="/busca"
                  className="text-body-sm text-primary-700 underline-offset-4 transition-colors hover:underline"
                >
                  Continuar comprando
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
