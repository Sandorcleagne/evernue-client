import type { Metadata } from "next";
import { AccountShell } from "@/components/account/AccountShell";
import { ProfileForms } from "@/components/account/AccountClient";

export const metadata: Metadata = { title: "My profile", robots: { index: false } };
export default function AccountPage() {
  return <AccountShell active="Profile" title="My profile" subtitle="Manage your personal details and password."><ProfileForms /></AccountShell>;
}
