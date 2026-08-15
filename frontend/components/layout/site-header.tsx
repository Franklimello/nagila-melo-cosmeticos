"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HeartIcon, MenuIcon, SearchIcon, ShoppingBagIcon, UserIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const primaryNav = [
  { label: "Perfumes", href: "/categoria/perfumes" },
  { label: "Corpo", href: "/categoria/corpo" },
  { label: "Rosto", href: "/categoria/rosto" },
  { label: "Cabelo", href: "/categoria/cabelo" },
  { label: "Masculino", href: "/categoria/masculino" },
  { label: "Feminino", href: "/categoria/feminino" },
];

function Logo() {
  return (
    <Link
      href="/"
      className="shrink-0 rounded-control text-h4 font-bold text-primary-700 outline-none focus-visible:ring-3 focus-visible:ring-ring/30"
    >
      Nagila Melo
    </Link>
  );
}

function NavLink({ href, label }: { href: string; label: string }) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "rounded-control px-3 py-2 text-body-sm font-medium outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/30",
        isActive
          ? "bg-primary-50 text-primary-800"
          : "text-rose-gray-700 hover:bg-rose-gray-100",
      )}
    >
      {label}
    </Link>
  );
}

function SearchField({ className }: { className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <SearchIcon
        className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
      <Input
        type="search"
        placeholder="Buscar perfumes, marcas..."
        aria-label="Buscar produtos"
        className="pl-10"
      />
    </div>
  );
}

function HeaderActions() {
  return (
    <div className="flex items-center gap-1">
      <Button
        variant="ghost"
        size="icon"
        aria-label="Favoritos"
        nativeButton={false}
        render={<Link href="/favoritos" />}
      >
        <HeartIcon />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        aria-label="Minha conta"
        nativeButton={false}
        render={<Link href="/conta" />}
      >
        <UserIcon />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        aria-label="Carrinho, 0 itens"
        className="relative"
        nativeButton={false}
        render={<Link href="/carrinho" />}
      >
        <ShoppingBagIcon />
        <Badge
          variant="default"
          className="absolute -top-1 -right-1 h-4.5 min-w-4.5 justify-center px-1 text-[10px]"
          aria-hidden="true"
        >
          0
        </Badge>
      </Button>
    </div>
  );
}

function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card">
      <div className="mx-auto flex h-16 max-w-(--breakpoint-xl) items-center gap-4 px-4 md:px-6 lg:px-8">
        <Sheet>
          <SheetTrigger
            render={
              <Button variant="ghost" size="icon" className="md:hidden" aria-label="Abrir menu" />
            }
          >
            <MenuIcon />
          </SheetTrigger>
          <SheetContent side="left" className="w-4/5 max-w-xs gap-0 p-0">
            <SheetHeader className="border-b border-border p-4">
              <SheetTitle>Menu</SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-1 p-4" aria-label="Categorias">
              {primaryNav.map((item) => (
                <NavLink key={item.href} {...item} />
              ))}
            </nav>
          </SheetContent>
        </Sheet>

        <Logo />

        <nav className="hidden items-center gap-1 md:flex" aria-label="Categorias">
          {primaryNav.map((item) => (
            <NavLink key={item.href} {...item} />
          ))}
        </nav>

        <SearchField className="ml-auto hidden max-w-sm flex-1 sm:block" />

        <HeaderActions />
      </div>

      <div className="border-t border-border px-4 py-2.5 sm:hidden">
        <SearchField />
      </div>
    </header>
  );
}

export { SiteHeader };
