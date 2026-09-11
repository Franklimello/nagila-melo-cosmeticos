"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  HeartIcon,
  LogOutIcon,
  MapPinIcon,
  MenuIcon,
  SearchIcon,
  ShieldIcon,
  ShoppingBagIcon,
  UserIcon,
} from "lucide-react";
import { toast } from "sonner";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useAuth } from "@/hooks/use-auth";
import { useCart } from "@/hooks/use-cart";
import { cn } from "@/lib/utils";
import { categoryService } from "@/services/category.service";
import type { CategoryTreeNode } from "@/types/category";

function usePrimaryNav() {
  const [categories, setCategories] = React.useState<CategoryTreeNode[] | null>(null);

  React.useEffect(() => {
    categoryService.getTree().then(setCategories, () => setCategories([]));
  }, []);

  return (categories ?? []).map((category) => ({
    label: category.name,
    href: `/categoria/${category.slug}`,
  }));
}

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
  const router = useRouter();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = new FormData(event.currentTarget).get("q");
    const trimmed = typeof query === "string" ? query.trim() : "";
    if (trimmed) {
      router.push(`/busca?q=${encodeURIComponent(trimmed)}`);
    }
  }

  return (
    <form role="search" onSubmit={handleSubmit} className={cn("relative", className)}>
      <SearchIcon
        className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
      <Input
        type="search"
        name="q"
        placeholder="Buscar perfumes, marcas..."
        aria-label="Buscar produtos"
        className="pl-10"
      />
    </form>
  );
}

function AccountMenu() {
  const { user, loading, signIn, signOut } = useAuth();
  const router = useRouter();

  if (loading) {
    return <Skeleton className="size-9 rounded-full" />;
  }

  if (!user) {
    return (
      <Button
        variant="ghost"
        size="icon"
        aria-label="Entrar"
        onClick={async () => {
          try {
            await signIn();
          } catch {
            toast.error("Não foi possível entrar com o Google. Tente novamente.");
          }
        }}
      >
        <UserIcon />
      </Button>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="ghost" size="icon" aria-label={`Conta de ${user.name}`} />}
      >
        <Avatar size="sm">
          <AvatarImage src={user.avatarUrl ?? undefined} alt="" />
          <AvatarFallback>{user.name.slice(0, 1).toUpperCase()}</AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <div className="flex flex-col gap-0.5 px-2 py-1.5">
          <span className="text-body-sm font-medium text-foreground">{user.name}</span>
          <span className="text-caption text-muted-foreground">{user.email}</span>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem render={<Link href="/conta?tab=dados" />}>
          <UserIcon /> Meus dados
        </DropdownMenuItem>
        <DropdownMenuItem render={<Link href="/conta?tab=enderecos" />}>
          <MapPinIcon /> Meus endereços
        </DropdownMenuItem>
        {user.role === "ADMIN" && (
          <DropdownMenuItem render={<Link href="/admin" />}>
            <ShieldIcon /> Painel administrativo
          </DropdownMenuItem>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem
          variant="destructive"
          onClick={async () => {
            await signOut();
            router.push("/");
          }}
        >
          <LogOutIcon /> Sair
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function HeaderActions() {
  const { cart } = useCart();
  const count = cart.itemCount;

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
      <AccountMenu />
      <Button
        variant="ghost"
        size="icon"
        aria-label={`Carrinho, ${count} itens`}
        className="relative"
        nativeButton={false}
        render={<Link href="/carrinho" />}
      >
        <ShoppingBagIcon />
        {count > 0 && (
          <Badge
            variant="default"
            className="absolute -top-1 -right-1 h-4.5 min-w-4.5 justify-center px-1 text-[10px]"
            aria-hidden="true"
          >
            {count > 99 ? "99+" : count}
          </Badge>
        )}
      </Button>
    </div>
  );
}

function UtilityBar() {
  return (
    <div className="bg-primary-900 text-primary-50">
      <div className="mx-auto flex h-9 max-w-(--breakpoint-xl) items-center justify-center gap-6 px-4 text-caption font-medium tracking-wide">
        <span>Frete grátis para todo o Brasil</span>
        <span className="hidden sm:inline" aria-hidden="true">
          ·
        </span>
        <span className="hidden sm:inline">Parcelamento em até 3x sem juros</span>
      </div>
    </div>
  );
}

function SiteHeader() {
  const primaryNav = usePrimaryNav();

  return (
    <>
      <UtilityBar />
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
    </>
  );
}

export { SiteHeader };
