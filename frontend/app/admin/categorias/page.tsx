"use client";

import * as React from "react";
import { FolderTreeIcon, PencilIcon, PlusIcon } from "lucide-react";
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Heading, Text } from "@/components/ui/typography";
import { categoryService, type CategoryInput } from "@/services/category.service";
import type { CategoryDTO } from "@/types/category";

const NO_PARENT = "__none__";

interface CategoryFormState {
  name: string;
  description: string;
  image: ImageUploadFieldValue | null;
  parentId: string;
  isActive: boolean;
}

const emptyForm: CategoryFormState = {
  name: "",
  description: "",
  image: null,
  parentId: NO_PARENT,
  isActive: true,
};

// Groups top-level categories with their children directly beneath them, so
// the flat admin listing still reads as a two-level hierarchy.
function sortForDisplay(categories: CategoryDTO[]): CategoryDTO[] {
  const topLevel = categories.filter((c) => !c.parentId);
  const result: CategoryDTO[] = [];
  for (const parent of topLevel) {
    result.push(parent);
    result.push(...categories.filter((c) => c.parentId === parent.id));
  }
  return result;
}

export default function AdminCategoriesPage() {
  const [categories, setCategories] = React.useState<CategoryDTO[] | null>(null);
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [form, setForm] = React.useState<CategoryFormState>(emptyForm);
  const [nameError, setNameError] = React.useState<string | null>(null);
  const [saving, setSaving] = React.useState(false);

  // Reusable for refreshing after create/update (regular event handlers, not
  // an effect, so it may freely call setState).
  const loadCategories = React.useCallback(async () => {
    try {
      setCategories(await categoryService.listAdmin());
    } catch {
      toast.error("Não foi possível carregar as categorias.");
      setCategories([]);
    }
  }, []);

  // Inlined (rather than calling loadCategories) so setCategories is only
  // ever reached through a .then/.catch callback, not a direct effect-body call.
  React.useEffect(() => {
    categoryService.listAdmin().then(setCategories, () => {
      toast.error("Não foi possível carregar as categorias.");
      setCategories([]);
    });
  }, []);

  // Only top-level categories can be a parent (2-level cap — see
  // backend product.service.ts assertValidParent), and a category can't be
  // its own parent.
  const topLevelCategories = React.useMemo(
    () => (categories ?? []).filter((c) => !c.parentId && c.id !== editingId),
    [categories, editingId],
  );

  function openCreateDialog() {
    setEditingId(null);
    setForm(emptyForm);
    setNameError(null);
    setDialogOpen(true);
  }

  function openEditDialog(category: CategoryDTO) {
    setEditingId(category.id);
    setForm({
      name: category.name,
      description: category.description ?? "",
      image: category.imageUrl ? { url: category.imageUrl } : null,
      parentId: category.parentId ?? NO_PARENT,
      isActive: category.isActive,
    });
    setNameError(null);
    setDialogOpen(true);
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    if (form.name.trim().length < 2) {
      setNameError("Informe o nome da categoria.");
      return;
    }
    setNameError(null);
    setSaving(true);

    const input: CategoryInput = {
      name: form.name.trim(),
      description: form.description.trim() || undefined,
      imageUrl: form.image?.url,
      parentId: form.parentId === NO_PARENT ? null : form.parentId,
      isActive: form.isActive,
    };

    try {
      if (editingId) {
        await categoryService.update(editingId, input);
      } else {
        await categoryService.create(input);
      }
      await loadCategories();
      setDialogOpen(false);
      toast.success(editingId ? "Categoria atualizada." : "Categoria criada.");
    } catch {
      toast.error("Não foi possível salvar a categoria. Verifique os dados e tente novamente.");
    } finally {
      setSaving(false);
    }
  }

  async function toggleActive(category: CategoryDTO) {
    try {
      await categoryService.update(category.id, { isActive: !category.isActive });
      await loadCategories();
    } catch {
      toast.error("Não foi possível atualizar o status da categoria.");
    }
  }

  const displayCategories = categories ? sortForDisplay(categories) : null;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <Heading as="h1" size="h2">
          Categorias
        </Heading>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger render={<Button onClick={openCreateDialog} />}>
            <PlusIcon /> Nova categoria
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <form onSubmit={handleSubmit}>
              <DialogHeader>
                <DialogTitle>{editingId ? "Editar categoria" : "Nova categoria"}</DialogTitle>
              </DialogHeader>

              <div className="flex flex-col gap-4 py-4">
                <FormField label="Nome" htmlFor="category-name" error={nameError ?? undefined} required>
                  <Input
                    id="category-name"
                    value={form.name}
                    aria-invalid={Boolean(nameError)}
                    onChange={(event) => setForm((f) => ({ ...f, name: event.target.value }))}
                  />
                </FormField>

                <FormField label="Descrição" htmlFor="category-description">
                  <Input
                    id="category-description"
                    value={form.description}
                    onChange={(event) => setForm((f) => ({ ...f, description: event.target.value }))}
                  />
                </FormField>

                <FormField
                  label="Categoria pai"
                  htmlFor="category-parent"
                  helpText="Deixe em branco para criar uma categoria principal."
                >
                  <Select
                    value={form.parentId}
                    onValueChange={(value) => setForm((f) => ({ ...f, parentId: String(value) }))}
                  >
                    <SelectTrigger id="category-parent" className="h-11 w-full rounded-control">
                      <SelectValue>
                        {(value: string) =>
                          value === NO_PARENT
                            ? "Nenhuma (categoria principal)"
                            : (topLevelCategories.find((category) => category.id === value)?.name ??
                              "Nenhuma (categoria principal)")
                        }
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={NO_PARENT}>Nenhuma (categoria principal)</SelectItem>
                      {topLevelCategories.map((category) => (
                        <SelectItem key={category.id} value={category.id}>
                          {category.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormField>

                <FormField label="Imagem" htmlFor="category-image">
                  <ImageUploadField
                    folder="categories"
                    value={form.image}
                    onChange={(image) => setForm((f) => ({ ...f, image }))}
                  />
                </FormField>

                <label className="flex items-center gap-2.5">
                  <Checkbox
                    checked={form.isActive}
                    onCheckedChange={(checked) => setForm((f) => ({ ...f, isActive: checked }))}
                  />
                  <span className="text-body-sm">Categoria ativa</span>
                </label>
              </div>

              <DialogFooter>
                <DialogClose render={<Button type="button" variant="outline" />}>Cancelar</DialogClose>
                <Button type="submit" disabled={saving}>
                  {saving ? "Salvando..." : "Salvar categoria"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {displayCategories === null && <Skeleton className="h-64 w-full" />}

      {displayCategories?.length === 0 && (
        <EmptyState
          icon={FolderTreeIcon}
          title="Nenhuma categoria cadastrada"
          description="Crie a primeira categoria para organizar o catálogo."
          action={<Button onClick={openCreateDialog}>Nova categoria</Button>}
        />
      )}

      {displayCategories && displayCategories.length > 0 && (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Categoria</TableHead>
              <TableHead>Slug</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {displayCategories.map((category) => (
              <TableRow key={category.id}>
                <TableCell className="font-medium">
                  {category.parentId && (
                    <Text as="span" size="body-sm" muted className="mr-1.5">
                      —
                    </Text>
                  )}
                  {category.name}
                </TableCell>
                <TableCell className="text-muted-foreground">{category.slug}</TableCell>
                <TableCell>
                  <button type="button" onClick={() => toggleActive(category)} className="outline-none">
                    <Badge variant={category.isActive ? "success" : "outline"}>
                      {category.isActive ? "Ativa" : "Inativa"}
                    </Badge>
                  </button>
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label="Editar categoria"
                    onClick={() => openEditDialog(category)}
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
