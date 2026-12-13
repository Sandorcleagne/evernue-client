import type { Metadata } from "next";
import { AccountShell } from "@/components/account/AccountShell";
import { AddressesView } from "@/components/account/AccountClient";
import { sampleAddresses } from "@/lib/sample-account";

export const metadata: Metadata = { title: "Saved addresses", robots: { index: false } };
export default function AddressesPage() {
  return <AccountShell active="Saved addresses" title="Saved addresses" subtitle="Used for your physical orders. E-books never need an address."><AddressesView addresses={sampleAddresses} /></AccountShell>;
}
