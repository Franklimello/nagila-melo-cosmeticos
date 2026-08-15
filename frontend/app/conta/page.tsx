"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { toast } from "sonner";

import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Heading } from "@/components/ui/typography";
import { useAuth } from "@/hooks/use-auth";

import { AddressesTab } from "./_components/addresses-tab";
import { OrdersTab } from "./_components/orders-tab";
import { ProfileTab } from "./_components/profile-tab";
import { WishlistTab } from "./_components/wishlist-tab";

const ACCOUNT_TABS = [
  { value: "pedidos", label: "Meus pedidos" },
  { value: "dados", label: "Meus dados" },
  { value: "enderecos", label: "Endereços" },
  { value: "favoritos", label: "Favoritos" },
] as const;

type AccountTabValue = (typeof ACCOUNT_TABS)[number]["value"];
const DEFAULT_TAB: AccountTabValue = "pedidos";

function isAccountTabValue(value: string | null): value is AccountTabValue {
  return ACCOUNT_TABS.some((tab) => tab.value === value);
}

// useSearchParams() opts this subtree out of static prerendering unless it is
// wrapped in Suspense (Next.js requirement — see AccountPage below).
function AccountPageContent() {
  // The parent layout (app/conta/layout.tsx) only renders this page once
  // `user` is loaded, and unmounts it if the user signs out — so `user` is
  // guaranteed present on every mount here.
  const { user, signOut } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();

  if (!user) {
    return null;
  }

  const rawTab = searchParams.get("tab");
  const activeTab = isAccountTabValue(rawTab) ? rawTab : DEFAULT_TAB;
  const firstName = user.name.split(" ")[0];

  function handleTabChange(value: string) {
    router.replace(`/conta?tab=${value}`, { scroll: false });
  }

  async function handleSignOut() {
    try {
      await signOut();
      router.push("/");
    } catch {
      toast.error("Não foi possível sair da conta. Tente novamente.");
    }
  }

  return (
    <Tabs value={activeTab} onValueChange={handleTabChange} orientation="vertical" className="gap-14">
      <aside className="flex w-56 shrink-0 flex-col gap-1">
        <Heading as="h2" size="h4" className="mb-4">
          Olá, {firstName}
        </Heading>

        <TabsList variant="line" className="items-stretch gap-0">
          {ACCOUNT_TABS.map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className="w-full justify-start border-b border-border px-1 py-3 text-body-sm"
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        <button
          type="button"
          onClick={handleSignOut}
          className="mt-3 py-2 text-left text-body-sm text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:underline"
        >
          Sair
        </button>
      </aside>

      <div className="min-w-0 flex-1">
        <TabsContent value="pedidos">
          <OrdersTab />
        </TabsContent>
        <TabsContent value="dados">
          <ProfileTab />
        </TabsContent>
        <TabsContent value="enderecos">
          <AddressesTab />
        </TabsContent>
        <TabsContent value="favoritos">
          <WishlistTab />
        </TabsContent>
      </div>
    </Tabs>
  );
}

export default function AccountPage() {
  return (
    <Suspense
      fallback={
        <div className="flex w-full gap-14">
          <Skeleton className="h-64 w-56 shrink-0" />
          <Skeleton className="h-64 flex-1" />
        </div>
      }
    >
      <AccountPageContent />
    </Suspense>
  );
}
