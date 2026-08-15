"use client";

import * as React from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Heading } from "@/components/ui/typography";
import { useAuth } from "@/hooks/use-auth";
import { profileFormSchema } from "@/schemas/profile";
import { userService } from "@/services/user.service";

// The parent page (app/conta/page.tsx) only renders the tabs once `user` is
// loaded via app/conta/layout.tsx, and unmounts them if the user signs out —
// so `user` is guaranteed present on every mount and these initializers never
// go stale.
export function ProfileTab() {
  const { user, refreshUser } = useAuth();
  const [name, setName] = React.useState(() => user?.name ?? "");
  const [phone, setPhone] = React.useState(() => user?.phone ?? "");
  const [cpf, setCpf] = React.useState(() => user?.cpf ?? "");
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [saving, setSaving] = React.useState(false);

  if (!user) {
    return null;
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    const result = profileFormSchema.safeParse({ name, phone, cpf });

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
      await userService.updateMe(result.data);
      await refreshUser();
      toast.success("Dados atualizados com sucesso.");
    } catch {
      toast.error("Não foi possível salvar suas informações. Tente novamente.");
    } finally {
      setSaving(false);
    }
  }

  const missingProfile = !user.phone || !user.cpf;

  return (
    <div className="flex flex-col gap-6">
      <Heading as="h1" size="h2">
        Meus dados
      </Heading>

      {missingProfile && (
        <div className="rounded-card border border-warning bg-warning-bg px-4 py-3 text-body-sm text-warning-foreground">
          Complete seu telefone e CPF para agilizar suas próximas compras.
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex max-w-md flex-col gap-4">
        <FormField label="E-mail" htmlFor="email" helpText="Gerenciado pela sua conta Google.">
          <Input id="email" value={user.email} disabled />
        </FormField>

        <FormField label="Nome completo" htmlFor="name" error={errors.name} required>
          <Input
            id="name"
            value={name}
            aria-invalid={Boolean(errors.name)}
            onChange={(event) => setName(event.target.value)}
          />
        </FormField>

        <FormField
          label="Telefone"
          htmlFor="phone"
          helpText="Usado para contato sobre seus pedidos."
          error={errors.phone}
        >
          <Input
            id="phone"
            value={phone}
            placeholder="(11) 98888-7777"
            aria-invalid={Boolean(errors.phone)}
            onChange={(event) => setPhone(event.target.value)}
          />
        </FormField>

        <FormField
          label="CPF"
          htmlFor="cpf"
          helpText="Necessário para emissão de nota fiscal."
          error={errors.cpf}
        >
          <Input
            id="cpf"
            value={cpf}
            placeholder="000.000.000-00"
            aria-invalid={Boolean(errors.cpf)}
            onChange={(event) => setCpf(event.target.value)}
          />
        </FormField>

        <Button type="submit" disabled={saving} className="self-start">
          {saving ? "Salvando..." : "Salvar alterações"}
        </Button>
      </form>
    </div>
  );
}
