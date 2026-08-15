import Link from "next/link";
import { HeadphonesIcon, ShieldCheckIcon, TruckIcon, WalletIcon } from "lucide-react";

import { Text } from "@/components/ui/typography";

const benefits = [
  { icon: ShieldCheckIcon, label: "Compra segura" },
  { icon: WalletIcon, label: "Pagamento facilitado" },
  { icon: TruckIcon, label: "Envio para todo o Brasil" },
  { icon: HeadphonesIcon, label: "Atendimento rápido" },
];

const linkColumns = [
  {
    title: "Institucional",
    links: [
      { label: "Sobre a loja", href: "/institucional/sobre" },
      { label: "Política de privacidade", href: "/institucional/privacidade" },
      { label: "Termos de uso", href: "/institucional/termos" },
    ],
  },
  {
    title: "Atendimento",
    links: [
      { label: "Meus pedidos", href: "/conta/pedidos" },
      { label: "Trocas e devoluções", href: "/institucional/trocas" },
      { label: "Fale conosco", href: "/institucional/contato" },
    ],
  },
];

// Structural footer (docs/ROADMAP.md Fase 2). Content pulled from
// docs/PROJECT-BRIEF.md §5.1; destination pages are built in later phases.
function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border bg-card pb-20 md:pb-0">
      <div className="mx-auto grid max-w-(--breakpoint-xl) grid-cols-2 gap-6 px-4 py-8 sm:grid-cols-4 md:px-6 lg:px-8">
        {benefits.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-3">
            <Icon className="size-6 shrink-0 text-primary-600" aria-hidden="true" />
            <Text size="body-sm" className="font-medium">
              {label}
            </Text>
          </div>
        ))}
      </div>

      <div className="border-t border-border">
        <div className="mx-auto grid max-w-(--breakpoint-xl) grid-cols-2 gap-8 px-4 py-10 sm:grid-cols-4 md:px-6 lg:px-8">
          {linkColumns.map((column) => (
            <div key={column.title} className="flex flex-col gap-3">
              <Text size="body-sm" className="font-semibold">
                {column.title}
              </Text>
              <ul className="flex flex-col gap-2">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-body-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/30"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-border px-4 py-6 md:px-6 lg:px-8">
        <Text size="caption" muted>
          © {new Date().getFullYear()} Nagila Melo. Todos os direitos reservados.
        </Text>
      </div>
    </footer>
  );
}

export { SiteFooter };
