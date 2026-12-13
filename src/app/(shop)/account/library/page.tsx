import type { Metadata } from "next";
import { AccountShell } from "@/components/account/AccountShell";
import { LibraryView } from "@/components/account/AccountClient";
import { find, sampleLibrary } from "@/lib/sample-account";
import type { Product } from "@/lib/types";

export const metadata: Metadata = { title: "My Digital Library", robots: { index: false } };
export default function LibraryPage() {
  const items = sampleLibrary.flatMap((l) => { const product = find(l.productId); return product ? [{ product: product as Product, purchasedOn: l.purchasedOn }] : []; });
  return <AccountShell active="My Digital Library" title="My Digital Library" subtitle="Every e-book you have bought. Download again any time."><LibraryView items={items} /></AccountShell>;
}
