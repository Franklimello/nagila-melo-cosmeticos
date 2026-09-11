"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HeartIcon, HomeIcon, SearchIcon, ShoppingBagIcon, UserIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { useCart } from "@/hooks/use-cart";
import { cn } from "@/lib/utils";

const destinations = [
  { label: "Início", href: "/", icon: HomeIcon },
  { label: "Buscar", href: "/busca", icon: SearchIcon },
  { label: "Favoritos", href: "/favoritos", icon: HeartIcon },
  { label: "Carrinho", href: "/carrinho", icon: ShoppingBagIcon },
  { label: "Conta", href: "/conta", icon: UserIcon },
];

// Mobile priority nav (docs/UI-DESIGN-SYSTEM.md §7.6): up to five primary
// destinations, always visible without depending on hover. Desktop uses the
// header nav instead (see SiteHeader).
function MobileBottomNav() {
  const pathname = usePathname();
  const { cart } = useCart();
  const count = cart.itemCount;

  return (
    <nav
      aria-label="Navegação principal"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <ul className="grid grid-cols-5">
        {destinations.map(({ label, href, icon: Icon }) => {
          const isActive = pathname === href;
          const isCart = href === "/carrinho";

          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "flex min-h-11 flex-col items-center justify-center gap-0.5 py-2 text-caption outline-none focus-visible:ring-3 focus-visible:ring-ring/30 focus-visible:ring-inset",
                  isActive ? "text-primary-600" : "text-rose-gray-700",
                )}
              >
                <div className="relative">
                  <Icon className="size-5" aria-hidden="true" />
                  {isCart && count > 0 && (
                    <Badge
                      variant="default"
                      className="absolute -top-1.5 -right-2.5 h-4 min-w-4 justify-center px-0.5 text-[9px]"
                      aria-hidden="true"
                    >
                      {count > 99 ? "99+" : count}
                    </Badge>
                  )}
                </div>
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export { MobileBottomNav };
