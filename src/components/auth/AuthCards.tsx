"use client";

import Link from "next/link";
import { useState } from "react";
import { register, signIn } from "@/lib/auth-client";
import { btn, cx } from "@/lib/ui";
import { Field, Notice } from "@/components/forms/Field";

export function AuthCards() {
  const [inNote, setInNote] = useState(""); const [upNote, setUpNote] = useState(""); const [busy, setBusy] = useState(false);
  const box = "flex-1 basis-[400px] rounded-3xl border border-line p-7";
  return (
    <div className="flex flex-wrap gap-8">
      <form className={cx(box, "bg-white")} onSubmit={async (e) => {
        e.preventDefault(); setBusy(true); const f = new FormData(e.currentTarget);
        const r = await signIn({ identifier: String(f.get("identifier")), password: String(f.get("password")) });
        setBusy(false); setInNote(r.ok ? "" : r.message);
      }}>
        <h2 className="mb-5 text-3xl">Sign in</h2>
        <div className="grid gap-4">
          <Field label="Email or mobile" name="identifier" required autoComplete="username" />
          <Field label="Password" name="password" type="password" required autoComplete="current-password" />
        </div>
        <p className="mb-5 mt-3 text-sm"><Link href="/forgot-password" className="font-semibold text-forest hover:underline">Forgot password?</Link></p>
        <button type="submit" disabled={busy} className={cx(btn.primary, "w-full")}>Sign in</button>
        <Notice>{inNote}</Notice>
      </form>

      <form className={cx(box, "bg-parchment")} id="create" onSubmit={async (e) => {
        e.preventDefault(); setBusy(true); const f = new FormData(e.currentTarget);
        const r = await register({ name: String(f.get("name")), mobile: String(f.get("mobile")), email: String(f.get("email")), password: String(f.get("password")) });
        setBusy(false); setUpNote(r.ok ? "" : r.message);
      }}>
        <h2 className="mb-5 text-3xl">Create an account</h2>
        <div className="grid gap-4">
          <Field label="Full name" name="name" required autoComplete="name" />
          <Field label="Mobile number" name="mobile" required inputMode="numeric" pattern="[6-9][0-9]{9}" title="10-digit Indian mobile number" autoComplete="tel-national" />
          <Field label="Email" name="email" type="email" required autoComplete="email" />
          <Field label="Password" name="password" type="password" required minLength={8} autoComplete="new-password" />
        </div>
        <button type="submit" disabled={busy} className={cx(btn.gold, "mt-5 w-full")}>Create account</button>
        <Notice>{upNote}</Notice>
        <p className="mt-4 text-[13px] text-muted">By continuing you agree to our <Link href="/terms-and-conditions" className="font-semibold text-forest">Terms</Link> and <Link href="/privacy-policy" className="font-semibold text-forest">Privacy Policy</Link>.</p>
      </form>
    </div>
  );
}
