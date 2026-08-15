import { redirect } from "next/navigation";

// "Meus endereços" is now a tab inside the single account page (see
// app/conta/page.tsx) instead of its own route — keep this path alive as a
// redirect so existing links/bookmarks don't 404.
export default function AddressesRedirectPage() {
  redirect("/conta?tab=enderecos");
}
