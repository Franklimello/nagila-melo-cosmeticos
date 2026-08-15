"use client";

import * as React from "react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Heading, Text } from "@/components/ui/typography";
import { api } from "@/lib/api";

// Minimal placeholder proving the admin authorization boundary works end to
// end (ROADMAP.md Fase 3 exit criterion). The real dashboard (faturamento,
// pedidos, estoque baixo...) is built in Fase 9.
export default function AdminDashboardPage() {
  const [backendStatus, setBackendStatus] = React.useState<"checking" | "ok" | "error">("checking");

  React.useEffect(() => {
    api
      .get("/admin/ping")
      .then(() => setBackendStatus("ok"))
      .catch(() => setBackendStatus("error"));
  }, []);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <Badge variant="secondary" className="mb-2">
          Fase 3 — Fundação de autorização
        </Badge>
        <Heading as="h1" size="h2">
          Painel administrativo
        </Heading>
      </div>

      <Card className="max-w-md">
        <CardHeader>
          <CardTitle>Verificação da API</CardTitle>
          <CardDescription>GET /api/admin/ping (protegido por role ADMIN)</CardDescription>
        </CardHeader>
        <CardContent>
          {backendStatus === "checking" && <Text size="body-sm" muted>Verificando...</Text>}
          {backendStatus === "ok" && (
            <Badge variant="success">Backend confirmou permissão de administrador</Badge>
          )}
          {backendStatus === "error" && <Badge variant="destructive">Falha na verificação</Badge>}
        </CardContent>
      </Card>

      <Text size="body-sm" muted className="max-w-md">
        Gestão de produtos, pedidos, estoque, clientes e cupons chega na Fase 9 do roadmap.
      </Text>
    </div>
  );
}
