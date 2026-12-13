"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { adminSession } from "@/components/admin/AdminShell";
import { Field } from "@/components/forms/Field";
import { btn, cx } from "@/lib/ui";

export default function AdminLoginPage() {
  const router = useRouter();
  return (
    <div className="grid min-h-screen place-items-center bg-[#f6f0e2] px-5">
      <form className="w-full max-w-md rounded-3xl border border-line bg-white p-8" onSubmit={(e) => { e.preventDefault(); adminSession.start(); router.replace("/admin"); }}>
        <Image src="/evernue-logo.png" alt="Evernue" width={1335} height={385} className="mb-6 h-12 w-auto" />
        <h1 className="mb-1 text-3xl">Admin sign in</h1>
        <p className="mb-6 text-sm text-muted">Only the store owner and staff should be here.</p>
        <div className="grid gap-4">
          <Field label="Email" name="email" type="email" autoComplete="username" />
          <Field label="Password" name="password" type="password" autoComplete="current-password" />
        </div>
        <button type="submit" className={cx(btn.primary, "mt-6 w-full")}>Continue</button>
        <p className="mt-4 rounded-xl bg-sand p-3 text-[13px] leading-relaxed text-bronze">Development mode: no password is checked yet. Real admin login (hashed passwords, secure sessions, admin-only API routes) is what we build in the backend phase.</p>
      </form>
    </div>
  );
}
