"use client";

import { useState } from "react";
import { PackageSearchIcon, PlusIcon } from "lucide-react";
import { toast } from "sonner";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Heading, Text } from "@/components/ui/typography";
import { cn } from "@/lib/utils";

const swatches = [
  { token: "primary-50", className: "bg-primary-50" },
  { token: "primary-100", className: "bg-primary-100" },
  { token: "primary-200", className: "bg-primary-200" },
  { token: "primary-300", className: "bg-primary-300" },
  { token: "primary-400", className: "bg-primary-400" },
  { token: "primary-500", className: "bg-primary-500" },
  { token: "primary-600", className: "bg-primary-600" },
  { token: "primary-700", className: "bg-primary-700" },
  { token: "primary-800", className: "bg-primary-800" },
  { token: "primary-900", className: "bg-primary-900" },
];

const neutralSwatches = [
  { token: "rose-gray-50", className: "bg-rose-gray-50" },
  { token: "rose-gray-100", className: "bg-rose-gray-100" },
  { token: "rose-gray-200", className: "bg-rose-gray-200" },
  { token: "rose-gray-300", className: "bg-rose-gray-300" },
  { token: "rose-gray-500", className: "bg-rose-gray-500" },
  { token: "rose-gray-700", className: "bg-rose-gray-700" },
  { token: "rose-gray-900", className: "bg-rose-gray-900" },
];

const orders = [
  { id: "#10234", customer: "Ana Beatriz", status: "PAID", total: "R$ 249,90" },
  { id: "#10233", customer: "Carlos Eduardo", status: "PROCESSING", total: "R$ 89,00" },
  { id: "#10232", customer: "Maria Fernanda", status: "SHIPPED", total: "R$ 412,50" },
];

const statusVariant: Record<string, "success" | "warning" | "info"> = {
  PAID: "success",
  PROCESSING: "warning",
  SHIPPED: "info",
};

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-4">
      <div>
        <Heading as="h2" size="h3">
          {title}
        </Heading>
        {description && (
          <Text size="body-sm" muted className="mt-1">
            {description}
          </Text>
        )}
      </div>
      {children}
    </section>
  );
}

export default function StyleGuidePage() {
  const [emailError, setEmailError] = useState<string | undefined>();

  return (
    <div className="mx-auto flex w-full max-w-(--breakpoint-xl) flex-col gap-12 px-4 py-10 md:px-6 lg:px-8">
      <div>
        <Badge variant="secondary" className="mb-3">
          Fase 2 — Design System
        </Badge>
        <Heading as="h1" size="display">
          Style guide
        </Heading>
        <Text size="body-lg" muted className="mt-2 max-w-2xl">
          Referência visual dos tokens e componentes definidos em docs/UI-DESIGN-SYSTEM.md.
          Reutilize estes componentes ao construir novas telas.
        </Text>
      </div>

      <Section title="Cor de destaque — dourado">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {swatches.map((swatch) => (
            <div key={swatch.token} className="flex flex-col gap-2">
              <div className={cn("h-16 rounded-card border border-border", swatch.className)} />
              <Text size="caption" muted>
                {swatch.token}
              </Text>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Neutros">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {neutralSwatches.map((swatch) => (
            <div key={swatch.token} className="flex flex-col gap-2">
              <div className={cn("h-16 rounded-card border border-border", swatch.className)} />
              <Text size="caption" muted>
                {swatch.token}
              </Text>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Tipografia">
        <div className="flex flex-col gap-3">
          <Heading as="h1" size="display">
            Display 48/36
          </Heading>
          <Heading as="h1">Heading H1 36/30</Heading>
          <Heading as="h2">Heading H2 30/24</Heading>
          <Heading as="h3">Heading H3 24/20</Heading>
          <Heading as="h4">Heading H4 20/18</Heading>
          <Text size="body-lg">Corpo grande — 18/17px, usado em introduções e destaques.</Text>
          <Text size="body">Corpo padrão — 16px, usado na maior parte dos textos da interface.</Text>
          <Text size="body-sm" muted>
            Corpo pequeno — 14px, usado em metadados e textos de apoio.
          </Text>
          <Text size="caption" muted>
            LEGENDA — 12PX, RESERVADA PARA BADGES E METADADOS
          </Text>
        </div>
      </Section>

      <Section title="Botões" description="Uma ação primária por seção; secundário e destrutivo não competem com ela.">
        <div className="flex flex-wrap items-center gap-3">
          <Button>Adicionar ao carrinho</Button>
          <Button variant="secondary">Continuar comprando</Button>
          <Button variant="destructive">Excluir</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
          <Button disabled>Desabilitado</Button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm">Pequeno</Button>
          <Button size="default">Padrão (44px)</Button>
          <Button size="lg">Grande</Button>
          <Button size="icon" aria-label="Adicionar">
            <PlusIcon />
          </Button>
        </div>
      </Section>

      <Section title="Campos de formulário">
        <div className="grid max-w-md gap-4">
          <FormField label="Nome completo" htmlFor="sg-name" helpText="Como aparece na nota fiscal.">
            <Input id="sg-name" placeholder="Nagila Melo" />
          </FormField>
          <FormField
            label="E-mail"
            htmlFor="sg-email"
            required
            error={emailError}
          >
            <Input
              id="sg-email"
              type="email"
              placeholder="voce@exemplo.com"
              aria-invalid={Boolean(emailError)}
              onBlur={(event) =>
                setEmailError(
                  event.target.value && !event.target.value.includes("@")
                    ? "Informe um e-mail válido."
                    : undefined,
                )
              }
            />
          </FormField>
          <FormField label="Estado" htmlFor="sg-state">
            <Select>
              <SelectTrigger id="sg-state" className="h-11 w-full rounded-control">
                <SelectValue placeholder="Selecione" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sp">São Paulo</SelectItem>
                <SelectItem value="rj">Rio de Janeiro</SelectItem>
                <SelectItem value="mg">Minas Gerais</SelectItem>
              </SelectContent>
            </Select>
          </FormField>
        </div>
      </Section>

      <Section title="Cards">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Eau de Parfum 100ml</CardTitle>
              <CardDescription>Família olfativa amadeirada</CardDescription>
            </CardHeader>
            <CardContent>
              <Text size="body-sm" muted>
                Produto de exemplo para validar espaçamento, raio e hierarquia do card.
              </Text>
            </CardContent>
            <CardFooter className="justify-between">
              <Text className="font-semibold">R$ 249,90</Text>
              <Button size="sm">Comprar</Button>
            </CardFooter>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Card compacto</CardTitle>
              <CardDescription>Padding reduzido no mobile</CardDescription>
            </CardHeader>
            <CardContent>
              <Text size="body-sm" muted>
                Padding de 24px no desktop e 16px no mobile, ajustado automaticamente.
              </Text>
            </CardContent>
          </Card>
        </div>
      </Section>

      <Section title="Badges" description="Cores semânticas nunca são substituídas pelo dourado de destaque.">
        <div className="flex flex-wrap gap-2">
          <Badge>Destaque</Badge>
          <Badge variant="secondary">Secundário</Badge>
          <Badge variant="success">Pago</Badge>
          <Badge variant="warning">Pendente</Badge>
          <Badge variant="info">Enviado</Badge>
          <Badge variant="destructive">Cancelado</Badge>
          <Badge variant="outline">Rascunho</Badge>
        </div>
      </Section>

      <Section title="Tabela administrativa">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Pedido</TableHead>
              <TableHead>Cliente</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Total</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="font-medium">{order.id}</TableCell>
                <TableCell>{order.customer}</TableCell>
                <TableCell>
                  <Badge variant={statusVariant[order.status]}>{order.status}</Badge>
                </TableCell>
                <TableCell className="text-right">{order.total}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Section>

      <Section title="Tabs">
        <Tabs defaultValue="details" className="max-w-md">
          <TabsList>
            <TabsTrigger value="details">Detalhes</TabsTrigger>
            <TabsTrigger value="shipping">Entrega</TabsTrigger>
            <TabsTrigger value="reviews">Avaliações</TabsTrigger>
          </TabsList>
          <TabsContent value="details">
            <Text size="body-sm" muted>
              Conteúdo da aba Detalhes.
            </Text>
          </TabsContent>
          <TabsContent value="shipping">
            <Text size="body-sm" muted>
              Conteúdo da aba Entrega.
            </Text>
          </TabsContent>
          <TabsContent value="reviews">
            <Text size="body-sm" muted>
              Conteúdo da aba Avaliações.
            </Text>
          </TabsContent>
        </Tabs>
      </Section>

      <Section title="Modal, menu e feedback">
        <div className="flex flex-wrap items-center gap-3">
          <Dialog>
            <DialogTrigger render={<Button variant="secondary" />}>Abrir modal</DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Confirmar cancelamento</DialogTitle>
                <DialogDescription>
                  Esta ação não poderá ser desfeita. O pedido será cancelado imediatamente.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose render={<Button variant="outline" />}>Voltar</DialogClose>
                <Button variant="destructive">Cancelar pedido</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" />}>Ações</DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>Editar</DropdownMenuItem>
              <DropdownMenuItem>Duplicar</DropdownMenuItem>
              <DropdownMenuItem variant="destructive">Excluir</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button
            variant="outline"
            onClick={() =>
              toast.success("Cupom aplicado", { description: "Desconto de 10% adicionado ao pedido." })
            }
          >
            Disparar toast
          </Button>

          <Avatar>
            <AvatarImage src="https://i.pravatar.cc/64" alt="" />
            <AvatarFallback>NM</AvatarFallback>
          </Avatar>
        </div>
      </Section>

      <Section title="Skeleton / carregamento">
        <div className="flex max-w-sm flex-col gap-3">
          <Skeleton className="h-40 w-full rounded-card" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      </Section>

      <Section title="Estados vazio e de erro">
        <div className="grid gap-4 sm:grid-cols-2">
          <EmptyState
            icon={PackageSearchIcon}
            title="Nenhum produto encontrado"
            description="Tente ajustar os filtros ou buscar por outro termo."
            action={<Button variant="secondary">Limpar filtros</Button>}
          />
          <ErrorState
            kind="offline"
            title="Sem conexão"
            description="Verifique sua internet e tente novamente."
            action={<Button variant="secondary">Tentar novamente</Button>}
          />
        </div>
      </Section>

      <Separator />

      <Text size="caption" muted>
        docs/UI-DESIGN-SYSTEM.md · componentes em frontend/components/ui e frontend/components/layout
      </Text>
    </div>
  );
}
