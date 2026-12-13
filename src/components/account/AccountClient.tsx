"use client";

import { useState } from "react";
import type { Product } from "@/lib/types";
import { requestDownload, saveAccountChange } from "@/lib/auth-client";
import { btn, cx } from "@/lib/ui";
import { Field, Notice } from "@/components/forms/Field";
import { ProductArt } from "@/components/art/ProductArt";
import { toneClass } from "@/lib/format";

export function ProfileForms() {
  const [n1, setN1] = useState(""); const [n2, setN2] = useState("");
  const box = "rounded-3xl border border-line bg-white p-7";
  return (
    <div className="grid gap-6">
      <form className={box} onSubmit={async (e) => { e.preventDefault(); const r = await saveAccountChange(); setN1(r.ok ? "" : r.message); }}>
        <h2 className="mb-5 text-2xl">Personal details</h2>
        <div className="flex flex-wrap gap-4"><Field label="Full name" name="name" autoComplete="name" /><Field label="Mobile number" name="mobile" inputMode="numeric" autoComplete="tel-national" /><Field label="Email" name="email" type="email" className="basis-full" autoComplete="email" /></div>
        <button type="submit" className={cx(btn.primary, "mt-5")}>Save changes</button><Notice>{n1}</Notice>
      </form>
      <form className={box} onSubmit={async (e) => { e.preventDefault(); const r = await saveAccountChange(); setN2(r.ok ? "" : r.message); }}>
        <h2 className="mb-5 text-2xl">Change password</h2>
        <div className="flex flex-wrap gap-4"><Field label="Current password" name="current" type="password" className="basis-full" autoComplete="current-password" /><Field label="New password" name="next" type="password" minLength={8} autoComplete="new-password" /><Field label="Confirm new password" name="confirm" type="password" minLength={8} autoComplete="new-password" /></div>
        <button type="submit" className={cx(btn.primary, "mt-5")}>Update password</button><Notice>{n2}</Notice>
      </form>
    </div>
  );
}

export function AddressesView({ addresses }: { addresses: { id: string; label: string; isDefault: boolean; lines: string[] }[] }) {
  const [note, setNote] = useState("");
  const act = async () => { const r = await saveAccountChange(); setNote(r.ok ? "" : r.message); };
  return (
    <div>
      <div className="grid gap-5 sm:grid-cols-2">
        {addresses.map((a) => (
          <div key={a.id} className="rounded-3xl border border-line bg-white p-7">
            <div className="mb-2.5 flex items-center justify-between"><b>{a.label}</b>{a.isDefault && <span className="rounded-full bg-parchment px-2.5 py-1 text-xs font-semibold text-forest">Default</span>}</div>
            <p className="mb-5 leading-relaxed text-ink/80">{a.lines.map((l, i) => <span key={i}>{l}<br /></span>)}</p>
            <div className="flex gap-2"><button type="button" onClick={act} className={cx(btn.small, "bg-forest text-white hover:bg-night")}>Edit</button><button type="button" onClick={act} className={cx(btn.small, "border border-line bg-white text-danger")}>Delete</button></div>
          </div>
        ))}
        <button type="button" onClick={act} className="grid min-h-48 cursor-pointer place-items-center rounded-3xl border-2 border-dashed border-line bg-cream font-semibold text-forest">+ Add a new address</button>
      </div>
      <Notice>{note}</Notice>
    </div>
  );
}

export function LibraryView({ items }: { items: { product: Product; purchasedOn: string }[] }) {
  const [note, setNote] = useState("");
  return (
    <div>
      <ul className="grid gap-5 sm:grid-cols-2">
        {items.map(({ product: p, purchasedOn }) => (
          <li key={p.id} className="flex gap-5 rounded-3xl border border-line bg-white p-5">
            <div className={cx("grid h-36 w-24 flex-none place-items-center rounded-xl", toneClass[p.tone])}><ProductArt art={p.art} className="w-16" /></div>
            <div className="flex flex-1 flex-col justify-between">
              <div><b>{p.name}</b><p className="text-[13px] text-muted">{p.author} · {p.language}<br />Purchased {purchasedOn} · PDF</p></div>
              <button type="button" className={cx(btn.small, "mt-3 bg-forest text-white hover:bg-night")} onClick={async () => { const r = await requestDownload(); setNote(r.ok ? "" : r.message); }}>Download PDF</button>
            </div>
          </li>
        ))}
      </ul>
      <Notice>{note}</Notice>
      <p className="mt-6 rounded-2xl bg-parchment p-5 text-sm leading-relaxed text-ink/80"><b>How downloads work.</b> Each time you press Download, we create a private link that works only for you and expires after a short time. Your files are never publicly shared.</p>
    </div>
  );
}

export function DownloadButton({ label = "Download" }: { label?: string }) {
  const [note, setNote] = useState("");
  return (
    <>
      <button type="button" className={cx(btn.small, "bg-forest text-white hover:bg-night")} onClick={async () => { const r = await requestDownload(); setNote(r.ok ? "" : r.message); }}>{label}</button>
      {note && <span role="status" className="basis-full text-[13px] text-bronze">{note}</span>}
    </>
  );
}
