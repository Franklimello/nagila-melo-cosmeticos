"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckCircle2Icon,
  CopyIcon,
  CreditCardIcon,
  ImageOffIcon,
  LockIcon,
  MapPinIcon,
  PlusIcon,
  QrCodeIcon,
  RotateCwIcon,
  ShieldCheckIcon,
  ShoppingBagIcon,
  SparklesIcon,
  UserIcon,
} from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Heading, Text } from "@/components/ui/typography";
import { useAuth } from "@/hooks/use-auth";
import { useCart } from "@/hooks/use-cart";
import { formatCentsToBRL } from "@/lib/money";
import { addressFormSchema, type AddressFormValues } from "@/schemas/address";
import { addressService } from "@/services/address.service";
import { checkoutService } from "@/services/checkout.service";
import { paymentService } from "@/services/payment.service";
import { BRAZILIAN_STATES, type AddressDTO } from "@/types/address";
import type { CheckoutSummaryDTO } from "@/types/checkout";
import type { PaymentDTO, PaymentMethod } from "@/types/payment";

const emptyAddressForm: AddressFormValues = {
  zipCode: "",
  street: "",
  number: "",
  complement: "",
  neighborhood: "",
  city: "",
  state: "SP",
  isDefault: true,
};

function formatCardNumber(val: string) {
  const digits = val.replace(/\D/g, "").slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, "$1 ");
}

function formatCpf(val: string) {
  const digits = val.replace(/\D/g, "").slice(0, 11);
  return digits
    .replace(/^(\d{3})(\d)/, "$1.$2")
    .replace(/^(\d{3})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d{1,2})$/, ".$1-$2");
}

export default function CheckoutPage() {
  const { user, loading: authLoading, signIn } = useAuth();
  const { cart, loading: cartLoading, clearCart } = useCart();

  const [addresses, setAddresses] = React.useState<AddressDTO[]>([]);
  const [selectedAddressId, setSelectedAddressId] = React.useState<string | null>(null);
  const [selectedShippingId, setSelectedShippingId] = React.useState<string>("pac");
  const [summary, setSummary] = React.useState<CheckoutSummaryDTO | null>(null);
  const [loadingSummary, setLoadingSummary] = React.useState(true);

  // Modal de novo endereço
  const [newAddressOpen, setNewAddressOpen] = React.useState(false);
  const [form, setForm] = React.useState<AddressFormValues>(emptyAddressForm);
  const [formErrors, setFormErrors] = React.useState<Record<string, string>>({});
  const [savingAddress, setSavingAddress] = React.useState(false);

  // Dados do Pagamento (Fase 7)
  const [paymentMethod, setPaymentMethod] = React.useState<PaymentMethod>("PIX");
  const [customerNameInput, setCustomerNameInput] = React.useState<string | null>(null);
  const [customerEmailInput, setCustomerEmailInput] = React.useState<string | null>(null);
  const [customerCpfInput, setCustomerCpfInput] = React.useState<string | null>(null);
  const [customerPhoneInput, setCustomerPhoneInput] = React.useState<string | null>(null);

  const customerName = customerNameInput ?? user?.name ?? "";
  const customerEmail = customerEmailInput ?? user?.email ?? "";
  const customerCpf = customerCpfInput ?? (user?.cpf ? formatCpf(user.cpf) : "");
  const customerPhone = customerPhoneInput ?? user?.phone ?? "";

  const [cardNumber, setCardNumber] = React.useState("");
  const [cardHolder, setCardHolder] = React.useState("");
  const [cardMonth, setCardMonth] = React.useState("12");
  const [cardYear, setCardYear] = React.useState("2028");
  const [cardCvv, setCardCvv] = React.useState("");
  const [cardInstallments, setCardInstallments] = React.useState("1");

  const [processingPayment, setProcessingPayment] = React.useState(false);
  const [activePayment, setActivePayment] = React.useState<PaymentDTO | null>(null);
  const [paymentSuccess, setPaymentSuccess] = React.useState(false);

  // Carregar endereços salvos
  React.useEffect(() => {
    let active = true;

    async function loadAddresses() {
      if (!user) {
        setAddresses([]);
        return;
      }

      try {
        const list = await addressService.list();
        if (!active) return;
        setAddresses(list);
        if (list.length > 0) {
          setSelectedAddressId((current) => {
            if (current) return current;
            const defaultAddr = list.find((a) => a.isDefault) ?? list[0];
            return defaultAddr ? defaultAddr.id : null;
          });
        }
      } catch {
        // Tratar erro silenciosamente
      }
    }

    void Promise.resolve().then(loadAddresses);

    return () => {
      active = false;
    };
  }, [user]);

  // Atualizar resumo no backend sempre que endereço ou opção de frete mudar
  React.useEffect(() => {
    if (cartLoading || cart.items.length === 0 || paymentSuccess) {
      return;
    }

    let active = true;

    async function fetchSummary() {
      try {
        const payload = {
          addressId: selectedAddressId ?? undefined,
          zipCode: !user ? form.zipCode || undefined : undefined,
          shippingOptionId: selectedShippingId,
          items: user
            ? undefined
            : cart.items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
        };

        const res = await checkoutService.getSummary(payload);
        if (!active) return;
        setSummary(res);
        if (res.selectedShipping) {
          setSelectedShippingId(res.selectedShipping.id);
        }
      } catch (err: unknown) {
        if (!active) return;
        const msg = err instanceof Error ? err.message : "Erro ao atualizar resumo do pedido.";
        toast.error(msg);
      } finally {
        if (active) {
          setLoadingSummary(false);
        }
      }
    }

    void fetchSummary();

    return () => {
      active = false;
    };
  }, [cartLoading, cart.items, user, selectedAddressId, selectedShippingId, form.zipCode, paymentSuccess]);

  // Polling automático para confirmação de Pix em tempo real
  React.useEffect(() => {
    if (!activePayment || activePayment.method !== "PIX" || activePayment.status !== "PENDING" || paymentSuccess) {
      return;
    }

    const interval = setInterval(async () => {
      try {
        const updated = await paymentService.getById(activePayment.id);
        if (updated.status === "APPROVED") {
          setActivePayment(updated);
          setPaymentSuccess(true);
          await clearCart();
          toast.success("Pagamento via Pix confirmado com sucesso!");
        }
      } catch {
        // Ignora falhas momentâneas de polling
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [activePayment, paymentSuccess, clearCart]);

  // Salvar novo endereço
  async function handleSaveNewAddress(e: React.FormEvent) {
    e.preventDefault();
    setFormErrors({});

    const parsed = addressFormSchema.safeParse(form);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const path = issue.path[0];
        if (path && typeof path === "string") {
          fieldErrors[path] = issue.message;
        }
      }
      setFormErrors(fieldErrors);
      return;
    }

    setSavingAddress(true);
    try {
      const created = await addressService.create(parsed.data);
      setAddresses((prev) => [created, ...prev]);
      setSelectedAddressId(created.id);
      setNewAddressOpen(false);
      setForm(emptyAddressForm);
      toast.success("Endereço adicionado com sucesso!");
    } catch {
      toast.error("Não foi possível salvar o endereço.");
    } finally {
      setSavingAddress(false);
    }
  }

  // Finalizar Pagamento
  async function handleProcessPayment() {
    if (!summary || !summary.canProceedToPayment) {
      toast.error("Por favor, conclua os passos anteriores de endereço e frete.");
      return;
    }

    const cleanCpf = customerCpf.replace(/\D/g, "");
    if (!customerName || !customerEmail || cleanCpf.length !== 11) {
      toast.error("Preencha Nome, E-mail e CPF válido do comprador.");
      return;
    }

    setProcessingPayment(true);
    try {
      const customerData = {
        name: customerName,
        email: customerEmail,
        cpf: cleanCpf,
        phone: customerPhone || undefined,
      };

      const basePayload = {
        addressId: selectedAddressId ?? undefined,
        zipCode: !user ? form.zipCode || undefined : undefined,
        shippingOptionId: selectedShippingId,
        customer: customerData,
        items: user
          ? undefined
          : cart.items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
      };

      if (paymentMethod === "PIX") {
        const res = await paymentService.createPix(basePayload);
        setActivePayment(res);
        toast.success("Código Pix gerado! Faça o pagamento para concluir.");
      } else {
        const cleanCard = cardNumber.replace(/\D/g, "");
        if (cleanCard.length < 13 || !cardHolder || cardCvv.length < 3) {
          toast.error("Preencha todos os dados do cartão de crédito.");
          setProcessingPayment(false);
          return;
        }

        const res = await paymentService.createCard({
          ...basePayload,
          card: {
            number: cleanCard,
            holderName: cardHolder.toUpperCase(),
            expirationMonth: Number(cardMonth),
            expirationYear: Number(cardYear),
            cvv: cardCvv,
            installments: Number(cardInstallments),
          },
        });

        setActivePayment(res);

        if (res.status === "APPROVED") {
          setPaymentSuccess(true);
          await clearCart();
          toast.success("Pagamento com cartão aprovado com sucesso!");
        } else {
          toast.error("Transação recusada pela operadora do cartão.");
        }
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Erro ao processar pagamento.";
      toast.error(msg);
    } finally {
      setProcessingPayment(false);
    }
  }

  // Tela de Sucesso após aprovação do pagamento
  if (paymentSuccess && activePayment) {
    return (
      <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center gap-6 px-4 py-16 text-center">
        <div className="flex size-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 shadow-sm animate-in zoom-in">
          <CheckCircle2Icon className="size-10" />
        </div>
        <div className="flex flex-col gap-2">
          <Badge variant="secondary" className="mx-auto bg-emerald-100 text-emerald-800">
            Pagamento Aprovado
          </Badge>
          <Heading as="h1" size="h2">
            Pedido Concluído com Sucesso!
          </Heading>
          <Text muted className="max-w-md">
            Obrigado pela sua compra! Seu pagamento de{" "}
            <strong className="text-foreground">{formatCentsToBRL(activePayment.amount)}</strong> foi
            confirmado via {activePayment.method === "PIX" ? "Pix" : "Cartão de Crédito"}.
          </Text>
        </div>

        <Card className="w-full text-left">
          <CardHeader className="pb-3">
            <CardTitle className="text-body font-semibold">Detalhes da Transação</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-2 text-body-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">ID do Pagamento:</span>
              <span className="font-mono text-caption text-foreground">{activePayment.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Comprador:</span>
              <span className="font-medium text-foreground">{activePayment.customerName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">E-mail de confirmação:</span>
              <span className="text-foreground">{activePayment.customerEmail}</span>
            </div>
            <Separator className="my-1" />
            <div className="flex justify-between font-semibold">
              <span>Total Pago:</span>
              <span className="text-emerald-700">{formatCentsToBRL(activePayment.amount)}</span>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Button nativeButton={false} render={<Link href="/busca" />} variant="default">
            Continuar Comprando
          </Button>
          <Button nativeButton={false} render={<Link href="/conta" />} variant="outline">
            Ir para Minha Conta
          </Button>
        </div>
      </div>
    );
  }

  if (authLoading || cartLoading) {
    return (
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
        <div className="h-8 w-48 animate-pulse rounded bg-muted" />
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="flex flex-col gap-4 lg:col-span-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-32 animate-pulse rounded-card border border-border bg-card" />
            ))}
          </div>
          <div className="h-80 animate-pulse rounded-card border border-border bg-card lg:col-span-1" />
        </div>
      </div>
    );
  }

  if (cart.items.length === 0) {
    return (
      <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center gap-4 px-4 py-16 text-center">
        <ShoppingBagIcon className="size-12 text-muted-foreground" />
        <Heading as="h1" size="h3">
          Sua sacola está vazia
        </Heading>
        <Text muted>Adicione produtos à sua sacola para prosseguir para o checkout.</Text>
        <Button nativeButton={false} render={<Link href="/busca" />} className="mt-2">
          Explorar produtos
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          nativeButton={false}
          render={<Link href="/carrinho" />}
          aria-label="Voltar para a sacola"
        >
          <ArrowLeftIcon className="size-4" />
        </Button>
        <Heading as="h1" size="h2">
          Finalizar Compra
        </Heading>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Etapas do Checkout */}
        <div className="flex flex-col gap-6 lg:col-span-2">
          {/* 1. Identificação */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <div className="flex size-7 items-center justify-center rounded-full bg-primary-100 text-caption font-semibold text-primary-900">
                  1
                </div>
                <CardTitle className="text-body font-semibold">Identificação do Comprador</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              {user ? (
                <div className="flex items-center justify-between rounded-lg border border-border bg-muted/20 p-3">
                  <div className="flex items-center gap-3">
                    <div className="flex size-9 items-center justify-center rounded-full bg-muted text-muted-foreground">
                      <UserIcon className="size-4" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-body-sm font-medium text-foreground">{user.name}</span>
                      <span className="text-caption text-muted-foreground">{user.email}</span>
                    </div>
                  </div>
                  <CheckCircle2Icon className="size-5 text-emerald-600" />
                </div>
              ) : (
                <div className="flex flex-col gap-3 rounded-lg border border-border p-4">
                  <Text size="body-sm" muted>
                    Você está comprando como visitante. Para salvar seus endereços e acompanhar pedidos:
                  </Text>
                  <Button size="sm" variant="outline" onClick={() => signIn()} className="w-fit">
                    Entrar com Google
                  </Button>
                </div>
              )}

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <FormField label="Nome Completo" htmlFor="custName">
                  <Input
                    id="custName"
                    placeholder="Seu nome"
                    value={customerName}
                    onChange={(e) => setCustomerNameInput(e.target.value)}
                  />
                </FormField>
                <FormField label="E-mail" htmlFor="custEmail">
                  <Input
                    id="custEmail"
                    type="email"
                    placeholder="seu@email.com"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmailInput(e.target.value)}
                  />
                </FormField>
                <FormField label="CPF" htmlFor="custCpf">
                  <Input
                    id="custCpf"
                    placeholder="000.000.000-00"
                    maxLength={14}
                    value={customerCpf}
                    onChange={(e) => setCustomerCpfInput(formatCpf(e.target.value))}
                  />
                </FormField>
                <FormField label="Telefone / WhatsApp (opcional)" htmlFor="custPhone">
                  <Input
                    id="custPhone"
                    placeholder="(11) 99999-9999"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhoneInput(e.target.value)}
                  />
                </FormField>
              </div>
            </CardContent>
          </Card>

          {/* 2. Endereço de Entrega */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex size-7 items-center justify-center rounded-full bg-primary-100 text-caption font-semibold text-primary-900">
                    2
                  </div>
                  <CardTitle className="text-body font-semibold">Endereço de Entrega</CardTitle>
                </div>
                {user && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setNewAddressOpen(true)}
                    className="text-primary-700"
                  >
                    <PlusIcon className="size-4" /> Novo endereço
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {user && addresses.length > 0 ? (
                <div className="flex flex-col gap-2">
                  {addresses.map((addr) => {
                    const isSelected = selectedAddressId === addr.id;
                    return (
                      <label
                        key={addr.id}
                        className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition-colors ${
                          isSelected
                            ? "border-primary-600 bg-primary-50/20"
                            : "border-border hover:bg-muted/30"
                        }`}
                      >
                        <input
                          type="radio"
                          name="addressSelection"
                          checked={isSelected}
                          onChange={() => setSelectedAddressId(addr.id)}
                          className="mt-1 text-primary-600"
                        />
                        <div className="flex flex-1 flex-col gap-0.5">
                          <div className="flex items-center gap-2">
                            <span className="text-body-sm font-medium text-foreground">
                              {addr.street}, {addr.number}
                            </span>
                            {addr.isDefault && (
                              <Badge variant="secondary" className="text-[10px]">
                                Padrão
                              </Badge>
                            )}
                          </div>
                          <span className="text-caption text-muted-foreground">
                            {addr.complement ? `${addr.complement} · ` : ""}
                            {addr.neighborhood}, {addr.city} - {addr.state} · CEP {addr.zipCode}
                          </span>
                        </div>
                      </label>
                    );
                  })}
                </div>
              ) : user ? (
                <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-border py-6 text-center">
                  <MapPinIcon className="size-8 text-muted-foreground" />
                  <span className="text-body-sm font-medium text-foreground">
                    Nenhum endereço cadastrado
                  </span>
                  <Button size="sm" onClick={() => setNewAddressOpen(true)}>
                    <PlusIcon className="size-4" /> Cadastrar endereço
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  <span className="text-body-sm text-foreground">Informe o CEP de entrega:</span>
                  <div className="flex max-w-xs gap-2">
                    <Input
                      placeholder="00000-000"
                      maxLength={9}
                      value={form.zipCode}
                      onChange={(e) => setForm({ ...form, zipCode: e.target.value })}
                    />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* 3. Opção de Frete */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <div className="flex size-7 items-center justify-center rounded-full bg-primary-100 text-caption font-semibold text-primary-900">
                  3
                </div>
                <CardTitle className="text-body font-semibold">Opção de Entrega</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              {loadingSummary ? (
                <div className="flex flex-col gap-2">
                  <div className="h-12 animate-pulse rounded bg-muted" />
                  <div className="h-12 animate-pulse rounded bg-muted" />
                </div>
              ) : summary?.shippingOptions && summary.shippingOptions.length > 0 ? (
                <div className="flex flex-col gap-2.5">
                  {summary.shippingOptions.map((opt) => {
                    const isSelected = selectedShippingId === opt.id;
                    return (
                      <label
                        key={opt.id}
                        className={`flex cursor-pointer items-center justify-between rounded-lg border p-3.5 transition-colors ${
                          isSelected
                            ? "border-primary-600 bg-primary-50/20"
                            : "border-border hover:bg-muted/30"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="shippingMethod"
                            checked={isSelected}
                            onChange={() => setSelectedShippingId(opt.id)}
                            className="text-primary-600"
                          />
                          <div className="flex flex-col">
                            <span className="text-body-sm font-medium text-foreground">
                              {opt.name}
                            </span>
                            <span className="text-caption text-muted-foreground">
                              Previsão: {opt.estimatedDaysMin} a {opt.estimatedDaysMax} dias úteis
                            </span>
                          </div>
                        </div>
                        <span className="text-body-sm font-semibold text-foreground">
                          {opt.price === 0 ? (
                            <Badge variant="secondary" className="bg-emerald-100 text-emerald-800">
                              Grátis
                            </Badge>
                          ) : (
                            formatCentsToBRL(opt.price)
                          )}
                        </span>
                      </label>
                    );
                  })}
                </div>
              ) : (
                <Text size="body-sm" muted>
                  Selecione um endereço para calcular as opções de entrega.
                </Text>
              )}
            </CardContent>
          </Card>

          {/* 4. Forma de Pagamento (Fase 7) */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <div className="flex size-7 items-center justify-center rounded-full bg-primary-100 text-caption font-semibold text-primary-900">
                  4
                </div>
                <CardTitle className="text-body font-semibold">Forma de Pagamento</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="flex flex-col gap-5">
              {/* Abas de seleção de método */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("PIX")}
                  className={`flex items-center justify-center gap-2.5 rounded-lg border p-3.5 text-body-sm font-medium transition-all ${
                    paymentMethod === "PIX"
                      ? "border-primary-600 bg-primary-50/30 text-primary-950 ring-2 ring-primary-600/20"
                      : "border-border text-muted-foreground hover:bg-muted/30"
                  }`}
                >
                  <QrCodeIcon className="size-5 text-primary-700" />
                  <span>Pix (Instantâneo)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod("CREDIT_CARD")}
                  className={`flex items-center justify-center gap-2.5 rounded-lg border p-3.5 text-body-sm font-medium transition-all ${
                    paymentMethod === "CREDIT_CARD"
                      ? "border-primary-600 bg-primary-50/30 text-primary-950 ring-2 ring-primary-600/20"
                      : "border-border text-muted-foreground hover:bg-muted/30"
                  }`}
                >
                  <CreditCardIcon className="size-5 text-primary-700" />
                  <span>Cartão de Crédito</span>
                </button>
              </div>

              {/* Seção Pix */}
              {paymentMethod === "PIX" && (
                <div className="flex flex-col gap-4 rounded-lg border border-border bg-muted/10 p-4">
                  {activePayment?.pixDetails ? (
                    <div className="flex flex-col items-center gap-4 py-2 text-center">
                      <div className="flex items-center gap-2 text-body-sm text-emerald-700">
                        <RotateCwIcon className="size-4 animate-spin" />
                        <span>Aguardando recebimento do Pix...</span>
                      </div>

                      {/* QR Code Container */}
                      <div className="size-48 rounded-lg border border-border bg-white p-2 shadow-sm flex items-center justify-center">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={activePayment.pixDetails.qrCode}
                          alt="QR Code Pix"
                          className="size-full object-contain"
                        />
                      </div>

                      <div className="w-full max-w-md flex flex-col gap-1.5">
                        <span className="text-caption text-muted-foreground">
                          Código Pix Copia e Cola:
                        </span>
                        <div className="flex gap-2">
                          <Input
                            readOnly
                            value={activePayment.pixDetails.qrCodeText}
                            className="font-mono text-caption"
                          />
                          <Button
                            type="button"
                            variant="secondary"
                            onClick={() => {
                              void navigator.clipboard.writeText(
                                activePayment.pixDetails!.qrCodeText,
                              );
                              toast.success("Código Pix copiado para a área de transferência!");
                            }}
                          >
                            <CopyIcon className="size-4" /> Copiar
                          </Button>
                        </div>
                      </div>

                      <Text size="caption" muted>
                        Abra o app do seu banco, escolha <strong>Pagar com Pix</strong> e aponte a
                        câmera ou cole o código acima.
                      </Text>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center gap-3">
                        <SparklesIcon className="size-5 text-primary-600" />
                        <span className="text-body-sm font-medium text-foreground">
                          Aprovação imediata e envio prioritário
                        </span>
                      </div>
                      <Text size="caption" muted>
                        Ao clicar em finalizar, você receberá um QR Code Pix e o código Copia e Cola
                        válido por 30 minutos para efetuar o pagamento seguro no aplicativo do seu
                        banco.
                      </Text>
                    </div>
                  )}
                </div>
              )}

              {/* Seção Cartão de Crédito */}
              {paymentMethod === "CREDIT_CARD" && (
                <div className="flex flex-col gap-4">
                  <FormField label="Número do Cartão" htmlFor="cardNum">
                    <Input
                      id="cardNum"
                      placeholder="0000 0000 0000 0000"
                      maxLength={19}
                      value={cardNumber}
                      onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                    />
                  </FormField>

                  <FormField label="Nome Impresso no Cartão" htmlFor="cardName">
                    <Input
                      id="cardName"
                      placeholder="Como impresso no cartão"
                      value={cardHolder}
                      onChange={(e) => setCardHolder(e.target.value)}
                    />
                  </FormField>

                  <div className="grid grid-cols-3 gap-2.5">
                    <FormField label="Mês" htmlFor="cardMonth">
                      <Select value={cardMonth} onValueChange={(val) => val && setCardMonth(val)}>
                        <SelectTrigger id="cardMonth">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, "0")).map(
                            (m) => (
                              <SelectItem key={m} value={m}>
                                {m}
                              </SelectItem>
                            ),
                          )}
                        </SelectContent>
                      </Select>
                    </FormField>

                    <FormField label="Ano" htmlFor="cardYear">
                      <Select value={cardYear} onValueChange={(val) => val && setCardYear(val)}>
                        <SelectTrigger id="cardYear">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {Array.from({ length: 10 }, (_, i) => String(2025 + i)).map((y) => (
                            <SelectItem key={y} value={y}>
                              {y}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormField>

                    <FormField label="CVV" htmlFor="cardCvv">
                      <Input
                        id="cardCvv"
                        placeholder="123"
                        maxLength={4}
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ""))}
                      />
                    </FormField>
                  </div>

                  <FormField label="Parcelamento" htmlFor="cardInstallments">
                    <Select
                      value={cardInstallments}
                      onValueChange={(val) => val && setCardInstallments(val)}
                    >
                      <SelectTrigger id="cardInstallments">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => {
                          const total = summary?.total ?? cart.subtotal;
                          const perInstallment = Math.ceil(total / n);
                          return (
                            <SelectItem key={n} value={String(n)}>
                              {n}x de {formatCentsToBRL(perInstallment)} sem juros
                            </SelectItem>
                          );
                        })}
                      </SelectContent>
                    </Select>
                  </FormField>

                  <div className="flex items-center gap-2 rounded bg-muted/20 p-2.5 text-caption text-muted-foreground">
                    <LockIcon className="size-4 text-emerald-600" />
                    <span>Seus dados são criptografados de ponta a ponta (PCI-DSS compliant).</span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Resumo do Pedido na Coluna Direita */}
        <div className="lg:col-span-1">
          <Card className="sticky top-20">
            <CardHeader className="pb-4">
              <CardTitle>Resumo da Compra</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              {/* Lista compacta de produtos */}
              <div className="flex max-h-56 flex-col gap-2.5 overflow-y-auto pr-1">
                {cart.items.map((item) => (
                  <div key={item.productId} className="flex items-center gap-3 text-body-sm">
                    <div className="relative size-12 shrink-0 overflow-hidden rounded border border-border bg-muted">
                      {item.image ? (
                        <Image
                          src={item.image.url}
                          alt={item.name}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      ) : (
                        <ImageOffIcon className="m-auto size-4 text-muted-foreground" />
                      )}
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <span className="truncate font-medium text-foreground">{item.name}</span>
                      <span className="text-caption text-muted-foreground">
                        Qtd: {item.quantity} · {formatCentsToBRL(item.effectivePrice)}
                      </span>
                    </div>
                    <span className="font-semibold text-foreground">
                      {formatCentsToBRL(item.subtotal)}
                    </span>
                  </div>
                ))}
              </div>

              <Separator />

              <div className="flex flex-col gap-1.5 text-body-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium text-foreground">
                    {formatCentsToBRL(summary?.subtotal ?? cart.subtotal)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Frete</span>
                  <span className="text-foreground">
                    {summary?.selectedShipping
                      ? summary.selectedShipping.price === 0
                        ? "Grátis"
                        : formatCentsToBRL(summary.selectedShipping.price)
                      : "A calcular"}
                  </span>
                </div>
              </div>

              <Separator />

              <div className="flex items-baseline justify-between">
                <span className="text-body font-medium text-foreground">Total a pagar</span>
                <span className="font-heading text-h3 font-semibold text-foreground">
                  {formatCentsToBRL(summary?.total ?? cart.subtotal)}
                </span>
              </div>

              {summary?.validationErrors && summary.validationErrors.length > 0 && (
                <div className="rounded border border-destructive/30 bg-destructive/10 p-3 text-caption text-destructive">
                  {summary.validationErrors.map((err, idx) => (
                    <p key={idx}>{err}</p>
                  ))}
                </div>
              )}

              <Button
                size="lg"
                className="w-full"
                disabled={
                  !summary?.canProceedToPayment ||
                  processingPayment ||
                  (paymentMethod === "PIX" && activePayment?.status === "PENDING")
                }
                onClick={handleProcessPayment}
              >
                {processingPayment ? (
                  <>
                    <RotateCwIcon className="size-4 animate-spin" /> Processando...
                  </>
                ) : paymentMethod === "PIX" ? (
                  activePayment?.status === "PENDING" ? (
                    "Aguardando Pagamento Pix"
                  ) : (
                    <>
                      Pagar com Pix <ArrowRightIcon className="size-4" />
                    </>
                  )
                ) : (
                  <>
                    Finalizar com Cartão <ArrowRightIcon className="size-4" />
                  </>
                )}
              </Button>

              <div className="mt-1 flex items-center justify-center gap-2 text-caption text-muted-foreground">
                <ShieldCheckIcon className="size-4 text-emerald-600" />
                <span>Ambiente Seguro e Criptografado</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Modal para adicionar novo endereço */}
      <Dialog open={newAddressOpen} onOpenChange={setNewAddressOpen}>
        <DialogContent className="sm:max-w-md">
          <form onSubmit={handleSaveNewAddress}>
            <DialogHeader>
              <DialogTitle>Novo Endereço de Entrega</DialogTitle>
            </DialogHeader>
            <div className="grid gap-3 py-4">
              <FormField label="CEP" htmlFor="zipCode" error={formErrors.zipCode}>
                <Input
                  id="zipCode"
                  placeholder="00000-000"
                  maxLength={9}
                  value={form.zipCode}
                  onChange={(e) => setForm({ ...form, zipCode: e.target.value })}
                />
              </FormField>

              <div className="grid grid-cols-3 gap-2">
                <div className="col-span-2">
                  <FormField label="Rua / Logradouro" htmlFor="street" error={formErrors.street}>
                    <Input
                      id="street"
                      placeholder="Ex: Av. Paulista"
                      value={form.street}
                      onChange={(e) => setForm({ ...form, street: e.target.value })}
                    />
                  </FormField>
                </div>
                <FormField label="Número" htmlFor="number" error={formErrors.number}>
                  <Input
                    id="number"
                    placeholder="123"
                    value={form.number}
                    onChange={(e) => setForm({ ...form, number: e.target.value })}
                  />
                </FormField>
              </div>

              <FormField label="Complemento (opcional)" htmlFor="complement" error={formErrors.complement}>
                <Input
                  id="complement"
                  placeholder="Ex: Apto 101"
                  value={form.complement ?? ""}
                  onChange={(e) => setForm({ ...form, complement: e.target.value })}
                />
              </FormField>

              <FormField label="Bairro" htmlFor="neighborhood" error={formErrors.neighborhood}>
                <Input
                  id="neighborhood"
                  placeholder="Bairro"
                  value={form.neighborhood}
                  onChange={(e) => setForm({ ...form, neighborhood: e.target.value })}
                />
              </FormField>

              <div className="grid grid-cols-3 gap-2">
                <div className="col-span-2">
                  <FormField label="Cidade" htmlFor="city" error={formErrors.city}>
                    <Input
                      id="city"
                      placeholder="Cidade"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                    />
                  </FormField>
                </div>
                <FormField label="Estado" htmlFor="state" error={formErrors.state}>
                  <Select
                    value={form.state}
                    onValueChange={(val) => {
                      if (val) setForm({ ...form, state: val as AddressFormValues["state"] });
                    }}
                  >
                    <SelectTrigger id="state">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {BRAZILIAN_STATES.map((uf) => (
                        <SelectItem key={uf} value={uf}>
                          {uf}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormField>
              </div>
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setNewAddressOpen(false)}
                disabled={savingAddress}
              >
                Cancelar
              </Button>
              <Button type="submit" disabled={savingAddress}>
                {savingAddress ? "Salvando..." : "Salvar endereço"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
