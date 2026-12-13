"use client";

import { useState } from "react";
import { requestPasswordReset, sendContactMessage, trackOrder } from "@/lib/auth-client";
import { btn, cx, input } from "@/lib/ui";
import { Field, Notice } from "@/components/forms/Field";

function useSubmit(action: (f: FormData) => Promise<{ ok: boolean; message?: string }>) {
  const [note, setNote] = useState(""); const [busy, setBusy] = useState(false);
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); setBusy(true); const r = await action(new FormData(e.currentTarget)); setBusy(false); setNote(r.ok ? "" : r.message ?? "");
  };
  return { note, busy, onSubmit };
}

export function ForgotForm() {
  const { note, busy, onSubmit } = useSubmit((f) => requestPasswordReset({ email: String(f.get("email")) }));
  return (
    <form onSubmit={onSubmit}>
      <Field label="Email" name="email" type="email" required autoComplete="email" className="w-full" />
      <button type="submit" disabled={busy} className={cx(btn.primary, "mt-5 w-full")}>Send reset link</button>
      <Notice>{note}</Notice>
    </form>
  );
}

export function TrackForm() {
  const { note, busy, onSubmit } = useSubmit((f) => trackOrder({ orderId: String(f.get("orderId")), contact: String(f.get("contact")) }));
  return (
    <form onSubmit={onSubmit} className="rounded-3xl border border-line bg-white p-7">
      <div className="flex flex-wrap items-end gap-4">
        <Field label="Order ID" name="orderId" required placeholder="e.g. EV-1001" />
        <Field label="Mobile number or email" name="contact" required placeholder="Used at checkout" />
        <button type="submit" disabled={busy} className={btn.primary}>Track order</button>
      </div>
      <Notice>{note}</Notice>
    </form>
  );
}

export function ContactForm() {
  const { note, busy, onSubmit } = useSubmit((f) => sendContactMessage(Object.fromEntries(f) as Record<string, string>));
  return (
    <form onSubmit={onSubmit} className="rounded-3xl border border-line bg-white p-7">
      <h2 className="mb-5 text-3xl">Send a message</h2>
      <div className="flex flex-wrap gap-4">
        <Field label="Full name" name="name" required autoComplete="name" />
        <Field label="Email" name="email" type="email" required autoComplete="email" />
        <Field label="Mobile number" name="mobile" inputMode="numeric" autoComplete="tel-national" />
        <Field label="Order ID (optional)" name="orderId" />
        <label className="block basis-full"><span className="mb-1.5 block text-[13px] font-semibold">Subject</span>
          <select name="subject" className={input}><option>Order help</option><option>Returns and refunds</option><option>E-book or download</option><option>Something else</option></select></label>
        <label className="block basis-full"><span className="mb-1.5 block text-[13px] font-semibold">Message</span><textarea name="message" required rows={6} className={input} /></label>
      </div>
      <button type="submit" disabled={busy} className={cx(btn.primary, "mt-5")}>Send message</button>
      <Notice>{note}</Notice>
    </form>
  );
}
