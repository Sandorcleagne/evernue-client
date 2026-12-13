import type { Metadata } from "next";
import { AccountShell } from "@/components/account/AccountShell";
import { WishlistView } from "@/components/wishlist/WishlistView";
import { getProducts } from "@/lib/catalog";

export const metadata: Metadata = { title: "My wishlist", robots: { index: false } };
export default async function WishlistPage() {
  const { items } = await getProducts({ pageSize: 200 });
  return (
    <AccountShell active="Wishlist" title="My wishlist" subtitle="Things you saved for later. Saved in this browser until you sign in." preview={false}>
      <WishlistView products={items} />
    </AccountShell>
  );
}
