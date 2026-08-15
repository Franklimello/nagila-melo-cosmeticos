"use client";

import * as React from "react";
import { PencilIcon, PlusIcon, TagIcon } from "lucide-react";
import { toast } from "sonner";

import { ImageUploadField, type ImageUploadFieldValue } from "@/components/admin/image-upload-field";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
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
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Heading } from "@/components/ui/typography";
import { brandService, type BrandInput } from "@/services/brand.service";
import type { BrandDTO } from "@/types/brand";

interface BrandFormState {
  name: string;
  description: string;
  logo: ImageUploadFieldValue | null;
  isActive: boolean;
}

const emptyForm: BrandFormState = { name: "", description: "", logo: null, isActive: true };

export default function AdminBrandsPage() {
  const [brands, setBrands] = React.useState<BrandDTO[] | null>(null);
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [form, setForm] = React.useState<BrandFormState>(emptyForm);
  const [nameError, setNameError] = React.useState<string | null>(null);
  const [saving, setSaving] = React.useState(false);

  // Reusable for refreshing after create/update (regular event handlers, not
  // an effect, so it may freely call setState).
  const loadBrands = React.useCallback(async () => {
    try {
      setBrands(await brandService.listAdmin());
    } catch {
      toast.error("Não foi possível carregar as marcas.");
      setBrands([]);
    }
  }, []);

  // Inlined (rather than calling loadBrands) so setBrands is only ever
  // reached through a .then/.catch callback, not a direct effect-body call.
  React.useEffect(() => {
    brandService.listAdmin().then(setBrands, () => {
      toast.error("Não foi possível carregar as marcas.");
      setBrands([]);
    });
  }, []);

  function openCreateDialog() {
    setEditingId(null);
    setForm(emptyForm);
    setNameError(null);
    setDialogOpen(true);
  }

  function openEditDialog(brand: BrandDTO) {
    setEditingId(brand.id);
    setForm({
      name: brand.name,
      description: brand.description ?? "",
      logo: brand.logoUrl ? { url: brand.logoUrl } : null,
      isActive: brand.isActive,
    });
    setNameError(null);
    setDialogOpen(true);
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    if (form.name.trim().length < 2) {
      setNameError("Informe o nome da marca.");
      return;
    }
    setNameError(null);
    setSaving(true);

    const input: BrandInput = {
      name: form.name.trim(),
      description: form.description.trim() || undefined,
      logoUrl: form.logo?.url,
      isActive: form.isActive,
    };

    try {
      if (editingId) {
        await brandService.update(editingId, input);
      } else {
        await brandService.create(input);
      }
      await loadBrands();
      setDialogOpen(false);
      toast.success(editingId ? "Marca atualizada." : "Marca criada.");
    } catch {
      toast.error("Não foi possível salvar a marca. Verifique os dados e tente novamente.");
    } finally {
      setSaving(false);
    }
  }

  async function toggleActive(brand: BrandDTO) {
    try {
      await brandService.update(brand.id, { isActive: !brand.isActive });
      await loadBrands();
    } catch {
      toast.error("Não foi possível atualizar o status da marca.");
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <Heading as="h1" size="h2">
          Marcas
        </Heading>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger render={<Button onClick={openCreateDialog} />}>
            <PlusIcon /> Nova marca
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <form onSubmit={handleSubmit}>
              <DialogHeader>
                <DialogTitle>{editingId ? "Editar marca" : "Nova marca"}</DialogTitle>
              </DialogHeader>

              <div className="flex flex-col gap-4 py-4">
                <FormField label="Nome" htmlFor="brand-name" error={nameError ?? undefined} required>
                  <Input
                    id="brand-name"
                    value={form.name}
                    aria-invalid={Boolean(nameError)}
                    onChange={(event) => setForm((f) => ({ ...f, name: event.target.value }))}
                  />
                </FormField>

                <FormField label="Descrição" htmlFor="brand-description">
                  <Input
                    id="brand-description"
                    value={form.description}
                    onChange={(event) => setForm((f) => ({ ...f, description: event.target.value }))}
                  />
                </FormField>

                <FormField label="Logo" htmlFor="brand-logo">
                  <ImageUploadField
                    folder="brands"
                    value={form.logo}
                    onChange={(logo) => setForm((f) => ({ ...f, logo }))}
                  />
                </FormField>

                <label className="flex items-center gap-2.5">
                  <Checkbox
                    checked={form.isActive}
                    onCheckedChange={(checked) => setForm((f) => ({ ...f, isActive: checked }))}
                  />
                  <span className="text-body-sm">Marca ativa</span>
                </label>
              </div>

              <DialogFooter>
                <DialogClose render={<Button type="button" variant="outline" />}>Cancelar</DialogClose>
                <Button type="submit" disabled={saving}>
                  {saving ? "Salvando..." : "Salvar marca"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {brands === null && <Skeleton className="h-64 w-full" />}

      {brands?.length === 0 && (
        <EmptyState
          icon={TagIcon}
          title="Nenhuma marca cadastrada"
          description="Crie a primeira marca para organizar seus produtos."
          action={<Button onClick={openCreateDialog}>Nova marca</Button>}
        />
      )}

      {brands && brands.length > 0 && (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Marca</TableHead>
              <TableHead>Slug</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {brands.map((brand) => (
              <TableRow key={brand.id}>
                <TableCell className="font-medium">{brand.name}</TableCell>
                <TableCell className="text-muted-foreground">{brand.slug}</TableCell>
                <TableCell>
                  <button type="button" onClick={() => toggleActive(brand)} className="outline-none">
                    <Badge variant={brand.isActive ? "success" : "outline"}>
                      {brand.isActive ? "Ativa" : "Inativa"}
                    </Badge>
                  </button>
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label="Editar marca"
                    onClick={() => openEditDialog(brand)}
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
