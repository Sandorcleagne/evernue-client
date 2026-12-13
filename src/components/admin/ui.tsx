"use client";

import Link from "next/link";
import { useState } from "react";
import type { Result } from "@/lib/admin/types";
import type { AdminProduct } from "@/lib/admin/types";
import { toneClass } from "@/lib/format";
import { btn, cx, input } from "@/lib/ui";
import { ProductArt } from "@/components/art/ProductArt";

export const Card = ({ className, children }: { className?: string; children: React.ReactNode }) => (
  <div className={cx("min-w-0 rounded-3xl border border-line bg-white p-6", className)}>{children}</div>
);

export function PageHeader({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: React.ReactNode }) {
  return (
    <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
      <div><h1 className="text-3xl sm:text-4xl">{title}</h1>{subtitle && <p className="mt-1 text-sm text-muted">{subtitle}</p>}</div>
      {actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
    </div>
  );
}

export function StatCard({ label, value, hint, href }: { label: string; value: string; hint?: string; href?: string }) {
  const body = (<><span className="text-[13px] text-muted">{label}</span><div className="mt-1.5 text-3xl font-bold">{value}</div>{hint && <span className="mt-1 block text-xs text-muted">{hint}</span>}</>);
  const cls = "block min-w-0 flex-1 basis-48 rounded-3xl border border-line bg-white p-5";
  return href ? <Link href={href} className={cx(cls, "transition-colors hover:border-forest")}>{body}</Link> : <div className={cls}>{body}</div>;
}

const tones = { ok: "bg-parchment text-forest", warn: "bg-sand text-bronze", bad: "bg-[#f6d9d3] text-danger", neutral: "bg-[#efe9dc] text-ink/80" };
export const Badge = ({ tone = "neutral", children }: { tone?: keyof typeof tones; children: React.ReactNode }) => (
  <span className={cx("inline-block whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold", tones[tone])}>{children}</span>
);

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={checked} aria-label={label} onClick={() => onChange(!checked)}
      className={cx("relative h-6 w-[42px] flex-none cursor-pointer rounded-full transition-colors", checked ? "bg-forest" : "bg-[#d9d2c2]")}>
      <span className={cx("absolute top-[3px] size-[18px] rounded-full bg-white transition-all", checked ? "left-[21px]" : "left-[3px]")} />
    </button>
  );
}

// Two-step delete: first click asks, second click confirms. No browser popups.
export function ConfirmButton({ label, confirmLabel = "Confirm", onConfirm, className }: { label: string; confirmLabel?: string; onConfirm: () => void; className?: string }) {
  const [asking, setAsking] = useState(false);
  return asking ? (
    <span className="inline-flex gap-1.5">
      <button type="button" onClick={() => { setAsking(false); onConfirm(); }} className={cx(btn.small, "bg-danger text-white")}>{confirmLabel}</button>
      <button type="button" onClick={() => setAsking(false)} className={cx(btn.small, "border border-line bg-white")}>Keep</button>
    </span>
  ) : (
    <button type="button" onClick={() => setAsking(true)} className={cx(btn.small, "border border-line bg-white text-danger hover:border-danger", className)}>{label}</button>
  );
}

export function Flash({ result }: { result: Result | null }) {
  if (!result?.message) return null;
  return <p role="status" className={cx("mb-5 rounded-2xl px-5 py-3 text-sm", result.ok ? "bg-parchment text-forest" : "bg-[#f6d9d3] text-danger")}>{result.message}</p>;
}

export const Select = (p: React.SelectHTMLAttributes<HTMLSelectElement>) => <select {...p} className={cx(input, p.className)} />;
export const TextArea = (p: React.TextareaHTMLAttributes<HTMLTextAreaElement>) => <textarea {...p} className={cx(input, p.className)} />;
export const Label = ({ text, children, className }: { text: string; children: React.ReactNode; className?: string }) => (
  <label className={cx("block", className)}><span className="mb-1.5 block text-[13px] font-semibold">{text}</span>{children}</label>
);

export const th = "px-3 pb-3 text-left text-xs font-semibold tracking-wide text-muted whitespace-nowrap";
export const td = "border-t border-line px-3 py-3.5 align-middle";
export const Table = ({ children, min = 640 }: { children: React.ReactNode; min?: number }) => (
  <div className="overflow-x-auto"><table className="w-full text-left text-sm" style={{ minWidth: min }}>{children}</table></div>
);

export function ProductThumb({ p, size = 52 }: { p: AdminProduct; size?: number }) {
  return (
    <span className={cx("grid flex-none place-items-center overflow-hidden rounded-xl", toneClass[p.tone])} style={{ width: size, height: size }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {p.images[0] ? <img src={p.images[0]} alt="" className="size-full object-cover" /> : <ProductArt art={p.art} className="w-3/4" />}
    </span>
  );
}
