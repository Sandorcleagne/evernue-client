"use client";

import { useState } from "react";
import { useAdmin } from "@/lib/admin/store";
import type { Coupon, Result } from "@/lib/admin/types";
import { formatINR } from "@/lib/format";
import { btn, cx, input } from "@/lib/ui";
import { Badge, Card, ConfirmButton, Flash, Label, PageHeader, Select, Table, Toggle, td, th } from "./ui";

const blank = (): Coupon => ({ id: `k${Date.now().toString(36)}`, code: "", type: "percent", value: 10, minOrder: 0, expiresAt: "", usageLimit: undefined, used: 0, active: true });
const today = () => new Date().toISOString().slice(0, 10);

function status(c: Coupon) {
  if (!c.active) return <Badge>Inactive</Badge>;
  if (c.expiresAt < today()) return <Badge tone="bad">Expired</Badge>;
  if (c.usageLimit !== undefined && c.used >= c.usageLimit) return <Badge tone="warn">Used up</Badge>;
  return <Badge tone="ok">Active</Badge>;
}

export function CouponsView() {
  const { db, saveCoupon, deleteCoupon, patchCoupon } = useAdmin();
  const [draft, setDraft] = useState<Coupon>(blank());
  const [editing, setEditing] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [res, setRes] = useState<Result | null>(null);
  const set = <K extends keyof Coupon>(k: K, v: Coupon[K]) => setDraft((d) => ({ ...d, [k]: v }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = draft.code.trim().toUpperCase(); const errs: string[] = [];
    if (!/^[A-Z0-9]{4,20}$/.test(code)) errs.push("Code must be 4 to 20 letters or numbers, no spaces.");
    if (draft.type === "percent" ? !(draft.value >= 1 && draft.value <= 100) : !(draft.value >= 1)) errs.push(draft.type === "percent" ? "Percentage must be between 1 and 100." : "Fixed discount must be at least ₹1.");
    if (!(draft.minOrder >= 0)) errs.push("Minimum order cannot be negative.");
    if (!draft.expiresAt) errs.push("Choose an expiry date.");
    if (draft.usageLimit !== undefined && !(Number.isInteger(draft.usageLimit) && draft.usageLimit > 0)) errs.push("Usage limit must be a whole number above zero, or empty.");
    setErrors(errs); if (errs.length) return;
    const r = saveCoupon({ ...draft, code }); setRes(r);
    if (r.ok) { setDraft(blank()); setEditing(false); }
  };

  return (
    <>
      <PageHeader title="Coupons" subtitle="Discount codes customers can use at checkout. The server checks every code again when an order is placed." />
      <Flash result={res} />
      <div className="flex flex-wrap items-start gap-6">
        <Card className="flex-[2] basis-[520px]">
          <Table min={640}>
            <thead><tr>{["CODE", "DISCOUNT", "MIN ORDER", "EXPIRES", "USED", "STATUS", "ACTIVE", ""].map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead>
            <tbody>{db.coupons.map((c) => (
              <tr key={c.id}>
                <td className={cx(td, "font-bold")}>{c.code}</td><td className={td}>{c.type === "percent" ? `${c.value}%` : `${formatINR(c.value)} off`}</td><td className={td}>{formatINR(c.minOrder)}</td>
                <td className={td}>{c.expiresAt}</td><td className={td}>{c.used}{c.usageLimit !== undefined ? ` / ${c.usageLimit}` : ""}</td><td className={td}>{status(c)}</td>
                <td className={td}><Toggle checked={c.active} onChange={(v) => patchCoupon(c.id, { active: v })} label={`${c.code} active`} /></td>
                <td className={cx(td, "whitespace-nowrap text-right")}>
                  <button type="button" onClick={() => { setDraft(c); setEditing(true); setErrors([]); }} className={cx(btn.small, "mr-1.5 bg-forest text-white hover:bg-night")}>Edit</button>
                  <ConfirmButton label="Delete" confirmLabel="Delete" onConfirm={() => setRes(deleteCoupon(c.id))} />
                </td>
              </tr>))}</tbody>
          </Table>
          {db.coupons.length === 0 && <p className="py-10 text-center text-muted">No coupons yet.</p>}
        </Card>
        <Card className="flex-1 basis-[320px]">
          <h2 className="mb-4 text-2xl">{editing ? "Edit coupon" : "Create coupon"}</h2>
          <form onSubmit={submit} className="grid gap-4" noValidate>
            {errors.length > 0 && <ul role="alert" className="grid gap-1 rounded-xl bg-[#f6d9d3] p-3 text-[13px] text-danger">{errors.map((e) => <li key={e}>{e}</li>)}</ul>}
            <Label text="Code"><input className={cx(input, "uppercase")} value={draft.code} onChange={(e) => set("code", e.target.value)} placeholder="e.g. WELCOME10" /></Label>
            <Label text="Type"><Select value={draft.type} onChange={(e) => set("type", e.target.value as Coupon["type"])}><option value="percent">Percentage (%)</option><option value="fixed">Fixed amount (₹)</option></Select></Label>
            <Label text={draft.type === "percent" ? "Percentage off" : "Amount off (₹)"}><input className={input} type="number" min={1} value={draft.value} onChange={(e) => set("value", Number(e.target.value))} /></Label>
            <Label text="Minimum order (₹)"><input className={input} type="number" min={0} value={draft.minOrder} onChange={(e) => set("minOrder", Number(e.target.value))} /></Label>
            <Label text="Expiry date"><input className={input} type="date" value={draft.expiresAt} onChange={(e) => set("expiresAt", e.target.value)} /></Label>
            <Label text="Usage limit (optional)"><input className={input} type="number" min={1} value={draft.usageLimit ?? ""} onChange={(e) => set("usageLimit", e.target.value === "" ? undefined : Number(e.target.value))} placeholder="Unlimited" /></Label>
            <button type="submit" className={cx(btn.primary, "w-full")}>{editing ? "Save coupon" : "Create coupon"}</button>
            {editing && <button type="button" onClick={() => { setDraft(blank()); setEditing(false); setErrors([]); }} className="text-sm font-semibold text-forest">Cancel editing</button>}
          </form>
        </Card>
      </div>
    </>
  );
}
