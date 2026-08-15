"use client";

import * as React from "react";
import { MapPinIcon, PencilIcon, PlusIcon, StarIcon, Trash2Icon } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { EmptyState } from "@/components/ui/empty-state";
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
import { Heading, Text } from "@/components/ui/typography";
import { addressFormSchema, type AddressFormValues } from "@/schemas/address";
import { addressService, type AddressInput } from "@/services/address.service";
import { BRAZILIAN_STATES, type AddressDTO } from "@/types/address";

const emptyForm: AddressFormValues = {
  zipCode: "",
  street: "",
  number: "",
  complement: "",
  neighborhood: "",
  city: "",
  state: "SP",
  isDefault: false,
};

function formatAddress(address: AddressDTO): string {
  const cep = address.zipCode.replace(/(\d{5})(\d{3})/, "$1-$2");
  return `${address.street}, ${address.number}${address.complement ? ` - ${address.complement}` : ""} · ${address.neighborhood}, ${address.city}/${address.state} · CEP ${cep}`;
}

export default function AddressesPage() {
  const [addresses, setAddresses] = React.useState<AddressDTO[] | null>(null);
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [form, setForm] = React.useState<AddressFormValues>(emptyForm);
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [saving, setSaving] = React.useState(false);
  const [deletingId, setDeletingId] = React.useState<string | null>(null);

  // Reusable for refreshing after create/update/delete (regular event handlers,
  // not an effect, so it may freely call setState).
  const loadAddresses = React.useCallback(async () => {
    try {
      setAddresses(await addressService.list());
    } catch {
      toast.error("Não foi possível carregar seus endereços.");
      setAddresses([]);
    }
  }, []);

  // Inlined (rather than calling loadAddresses) so setAddresses is only ever
  // reached through a .then/.catch callback, not a direct effect-body call.
  React.useEffect(() => {
    addressService.list().then(setAddresses, () => {
      toast.error("Não foi possível carregar seus endereços.");
      setAddresses([]);
    });
  }, []);

  function openCreateDialog() {
    setEditingId(null);
    setForm(emptyForm);
    setErrors({});
    setDialogOpen(true);
  }

  function openEditDialog(address: AddressDTO) {
    setEditingId(address.id);
    setForm({
      zipCode: address.zipCode,
      street: address.street,
      number: address.number,
      complement: address.complement ?? "",
      neighborhood: address.neighborhood,
      city: address.city,
      state: address.state,
      isDefault: address.isDefault,
    });
    setErrors({});
    setDialogOpen(true);
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    const result = addressFormSchema.safeParse(form);

    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0];
        if (typeof field === "string") fieldErrors[field] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setSaving(true);

    try {
      const input: AddressInput = result.data;

      if (editingId) {
        await addressService.update(editingId, input);
      } else {
        await addressService.create(input);
      }

      await loadAddresses();
      setDialogOpen(false);
      toast.success(editingId ? "Endereço atualizado." : "Endereço adicionado.");
    } catch {
      toast.error("Não foi possível salvar o endereço. Verifique os dados e tente novamente.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    setDeletingId(id);

    try {
      await addressService.remove(id);
      await loadAddresses();
      toast.success("Endereço removido.");
    } catch {
      toast.error("Não foi possível remover o endereço.");
    } finally {
      setDeletingId(null);
    }
  }

  async function handleSetDefault(id: string) {
    try {
      await addressService.update(id, { isDefault: true });
      await loadAddresses();
      toast.success("Endereço padrão atualizado.");
    } catch {
      toast.error("Não foi possível definir o endereço padrão.");
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <Heading as="h1" size="h2">
          Meus endereços
        </Heading>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger render={<Button onClick={openCreateDialog} />}>
            <PlusIcon /> Adicionar
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <form onSubmit={handleSubmit}>
              <DialogHeader>
                <DialogTitle>{editingId ? "Editar endereço" : "Novo endereço"}</DialogTitle>
              </DialogHeader>

              <div className="flex flex-col gap-4 py-4">
                <FormField label="CEP" htmlFor="zipCode" error={errors.zipCode} required>
                  <Input
                    id="zipCode"
                    value={form.zipCode}
                    placeholder="00000-000"
                    aria-invalid={Boolean(errors.zipCode)}
                    onChange={(event) => setForm((f) => ({ ...f, zipCode: event.target.value }))}
                  />
                </FormField>

                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-2">
                    <FormField label="Rua" htmlFor="street" error={errors.street} required>
                      <Input
                        id="street"
                        value={form.street}
                        aria-invalid={Boolean(errors.street)}
                        onChange={(event) => setForm((f) => ({ ...f, street: event.target.value }))}
                      />
                    </FormField>
                  </div>
                  <FormField label="Número" htmlFor="number" error={errors.number} required>
                    <Input
                      id="number"
                      value={form.number}
                      aria-invalid={Boolean(errors.number)}
                      onChange={(event) => setForm((f) => ({ ...f, number: event.target.value }))}
                    />
                  </FormField>
                </div>

                <FormField label="Complemento" htmlFor="complement" error={errors.complement}>
                  <Input
                    id="complement"
                    value={form.complement}
                    onChange={(event) => setForm((f) => ({ ...f, complement: event.target.value }))}
                  />
                </FormField>

                <FormField label="Bairro" htmlFor="neighborhood" error={errors.neighborhood} required>
                  <Input
                    id="neighborhood"
                    value={form.neighborhood}
                    aria-invalid={Boolean(errors.neighborhood)}
                    onChange={(event) => setForm((f) => ({ ...f, neighborhood: event.target.value }))}
                  />
                </FormField>

                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-2">
                    <FormField label="Cidade" htmlFor="city" error={errors.city} required>
                      <Input
                        id="city"
                        value={form.city}
                        aria-invalid={Boolean(errors.city)}
                        onChange={(event) => setForm((f) => ({ ...f, city: event.target.value }))}
                      />
                    </FormField>
                  </div>
                  <FormField label="Estado" htmlFor="state" error={errors.state} required>
                    <Select
                      value={form.state}
                      onValueChange={(value) => setForm((f) => ({ ...f, state: value as AddressFormValues["state"] }))}
                    >
                      <SelectTrigger id="state" className="h-11 w-full rounded-control">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {BRAZILIAN_STATES.map((state) => (
                          <SelectItem key={state} value={state}>
                            {state}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormField>
                </div>
              </div>

              <DialogFooter>
                <DialogClose render={<Button type="button" variant="outline" />}>Cancelar</DialogClose>
                <Button type="submit" disabled={saving}>
                  {saving ? "Salvando..." : "Salvar endereço"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {addresses === null && (
        <div className="flex flex-col gap-3">
          <Skeleton className="h-24 w-full rounded-card" />
          <Skeleton className="h-24 w-full rounded-card" />
        </div>
      )}

      {addresses?.length === 0 && (
        <EmptyState
          icon={MapPinIcon}
          title="Nenhum endereço cadastrado"
          description="Adicione um endereço para agilizar suas próximas compras."
          action={<Button onClick={openCreateDialog}>Adicionar endereço</Button>}
        />
      )}

      {addresses && addresses.length > 0 && (
        <div className="flex flex-col gap-3">
          {addresses.map((address) => (
            <Card key={address.id}>
              <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    {address.isDefault && <Badge variant="success">Padrão</Badge>}
                  </div>
                  <Text size="body-sm">{formatAddress(address)}</Text>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  {!address.isDefault && (
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      aria-label="Tornar padrão"
                      onClick={() => handleSetDefault(address.id)}
                    >
                      <StarIcon />
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label="Editar endereço"
                    onClick={() => openEditDialog(address)}
                  >
                    <PencilIcon />
                  </Button>
                  <Dialog>
                    <DialogTrigger
                      render={<Button variant="ghost" size="icon-sm" aria-label="Excluir endereço" />}
                    >
                      <Trash2Icon />
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-sm">
                      <DialogHeader>
                        <DialogTitle>Excluir endereço</DialogTitle>
                      </DialogHeader>
                      <Text size="body-sm" muted>
                        Tem certeza que deseja excluir este endereço? Esta ação não pode ser desfeita.
                      </Text>
                      <DialogFooter>
                        <DialogClose render={<Button variant="outline" />}>Cancelar</DialogClose>
                        <DialogClose
                          render={
                            <Button
                              variant="destructive"
                              disabled={deletingId === address.id}
                              onClick={() => handleDelete(address.id)}
                            />
                          }
                        >
                          Excluir
                        </DialogClose>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
