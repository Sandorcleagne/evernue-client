"use client";

import Link from "next/link";
import { useState } from "react";
import { useAdmin } from "@/lib/admin/store";
import { customerOf, dateFmt, dateTimeFmt, orderKind } from "@/lib/admin/derive";
import type { Order, OrderStatus, Result } from "@/lib/admin/types";
import { formatINR } from "@/lib/format";
import { btn, cx, input } from "@/lib/ui";
import { Badge, Card, ConfirmButton, Flash, Label, PageHeader, Select, Table, td, th } from "./ui";

const STATUS_TONE: Record<OrderStatus, "ok" | "warn" | "bad" | "neutral"> = { placed: "neutral", processing: "warn", shipped: "warn", delivered: "ok", cancelled: "bad" };
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
export const StatusBadge = ({ o }: { o: Order }) => <Badge tone={STATUS_TONE[o.status]}>{cap(o.status)}</Badge>;
export const PayBadge = ({ o }: { o: Order }) => <Badge tone={o.paymentStatus === "paid" ? "ok" : o.paymentStatus === "refunded" ? "bad" : "neutral"}>{o.paymentStatus === "cod" ? "COD" : cap(o.paymentStatus)}</Badge>;

const TABS = ["all", "placed", "processing", "shipped", "delivered", "cancelled", "refunded"] as const;

export function OrdersView() {
  const { db } = useAdmin();
  const [tab, setTab] = useState<(typeof TABS)[number]>("all");
  const [q, setQ] = useState("");
  const rows = [...db.orders].sort((a, b) => b.placedAt.localeCompare(a.placedAt)).filter((o) => {
    const t = tab === "all" || (tab === "refunded" ? o.paymentStatus === "refunded" : o.status === tab);
    const s = q.trim().toLowerCase();
    return t && (!s || o.id.toLowerCase().includes(s) || (customerOf(db, o.customerId)?.name.toLowerCase().includes(s) ?? false));
  });
  return (
    <>
      <PageHeader title="Orders" subtitle="Update status, add tracking, cancel and refund." />
      <Card>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Order status">
            {TABS.map((t) => (<button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={cx("min-h-10 cursor-pointer rounded-full border px-4 text-[13px] font-semibold", tab === t ? "border-forest bg-forest text-white" : "border-line bg-white hover:border-forest")}>{cap(t)}</button>))}
          </div>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search order or customer" aria-label="Search orders" className={cx(input, "max-w-xs rounded-full")} />
        </div>
        <Table min={760}>
          <thead><tr>{["ORDER", "DATE", "CUSTOMER", "TYPE", "PAYMENT", "STATUS", "TOTAL", ""].map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead>
          <tbody>
            {rows.map((o) => (
              <tr key={o.id}>
                <td className={cx(td, "font-bold")}>{o.id}</td><td className={td}>{dateFmt(o.placedAt)}</td><td className={td}>{customerOf(db, o.customerId)?.name}</td>
                <td className={td}>{orderKind(o)}</td><td className={td}><PayBadge o={o} /></td><td className={td}><StatusBadge o={o} /></td>
                <td className={cx(td, "font-semibold")}>{formatINR(o.total)}</td>
                <td className={cx(td, "text-right")}><Link href={`/admin/orders/${o.id}`} className={cx(btn.small, "bg-forest text-white hover:bg-night")}>Manage</Link></td>
              </tr>
            ))}
          </tbody>
        </Table>
        {rows.length === 0 && <p className="py-10 text-center text-muted">No orders match.</p>}
      </Card>
    </>
  );
}

export function OrderDetail({ id }: { id: string }) {
  const { db, updateOrder, cancelOrder, refundOrder } = useAdmin();
  const o = db.orders.find((x) => x.id === id);
  const [status, setStatus] = useState<OrderStatus>(o?.status ?? "placed");
  const [courier, setCourier] = useState(o?.courier ?? "");
  const [tracking, setTracking] = useState(o?.trackingNo ?? "");
  const [res, setRes] = useState<Result | null>(null);
  if (!o) return <><PageHeader title="Order not found" /><Link href="/admin/orders" className="font-semibold text-forest">← Back to orders</Link></>;
  const c = customerOf(db, o.customerId);
  const physical = o.items.some((i) => i.kind === "physical");
  const order: OrderStatus[] = ["placed", "processing", "shipped", "delivered"];
  const options = order.filter((s) => order.indexOf(s) >= order.indexOf(o.status));
  const locked = o.status === "cancelled" || (!physical);
  return (
    <>
      <PageHeader title={`Order ${o.id}`} subtitle={`Placed ${dateTimeFmt(o.placedAt)} · ${orderKind(o)}`} actions={<><StatusBadge o={o} /><PayBadge o={o} /></>} />
      <Flash result={res} />
      <div className="flex flex-wrap items-start gap-6">
        <div className="grid min-w-0 flex-[2] basis-[520px] gap-6">
          <Card>
            <h2 className="mb-4 text-2xl">Items</h2>
            <Table min={460}>
              <thead><tr>{["ITEM", "TYPE", "QTY", "PRICE"].map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead>
              <tbody>{o.items.map((i) => (<tr key={i.productId + (i.variant ?? "")}><td className={td}><b>{i.name}</b>{i.variant && <p className="text-xs text-muted">{i.variant}</p>}</td><td className={td}>{i.kind === "digital" ? "E-book" : "Physical"}</td><td className={td}>{i.qty}</td><td className={cx(td, "font-semibold")}>{formatINR(i.price * i.qty)}</td></tr>))}</tbody>
            </Table>
            <dl className="ml-auto mt-4 grid max-w-xs gap-2 text-sm">
              <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatINR(o.subtotal)}</dd></div>
              <div className="flex justify-between"><dt>Shipping</dt><dd>{o.shipping ? formatINR(o.shipping) : "Free"}</dd></div>
              {o.discount > 0 && <div className="flex justify-between"><dt>Coupon {o.couponCode}</dt><dd>–{formatINR(o.discount)}</dd></div>}
              <div className="flex justify-between border-t border-line pt-2 text-base font-bold"><dt>Total</dt><dd>{formatINR(o.total)}</dd></div>
            </dl>
          </Card>
          <Card>
            <h2 className="mb-4 text-2xl">Timeline</h2>
            <ol className="grid gap-3">{o.timeline.map((t, i) => (<li key={i} className="flex gap-3 text-sm"><span className="mt-1 size-3 flex-none rounded-full bg-forest" /><span><b>{t.text}</b><br /><span className="text-xs text-muted">{dateTimeFmt(t.at)}</span></span></li>))}</ol>
          </Card>
        </div>
        <div className="grid min-w-0 flex-1 basis-[320px] gap-6">
          <Card>
            <h2 className="mb-4 text-2xl">Fulfilment</h2>
            {locked ? (
              <p className="text-sm text-muted">{o.status === "cancelled" ? "This order is cancelled." : "Digital orders are delivered automatically once payment is verified. Nothing to ship."}</p>
            ) : (
              <form className="grid gap-4" onSubmit={(e) => { e.preventDefault(); setRes(updateOrder(o.id, status, { courier, trackingNo: tracking })); }}>
                <Label text="Order status"><Select value={status} onChange={(e) => setStatus(e.target.value as OrderStatus)}>{options.map((s) => <option key={s} value={s}>{cap(s)}</option>)}</Select></Label>
                <Label text="Courier"><input className={input} value={courier} onChange={(e) => setCourier(e.target.value)} placeholder="Courier name" /></Label>
                <Label text="Tracking number"><input className={input} value={tracking} onChange={(e) => setTracking(e.target.value)} placeholder="Tracking number" /></Label>
                <button type="submit" className={cx(btn.primary, "w-full")}>Save and notify customer</button>
              </form>
            )}
            <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4">
              <ConfirmButton label="Cancel order" confirmLabel="Yes, cancel" onConfirm={() => setRes(cancelOrder(o.id))} />
              <ConfirmButton label="Issue refund" confirmLabel="Yes, refund" onConfirm={() => setRes(refundOrder(o.id))} className="text-forest hover:border-forest" />
            </div>
          </Card>
          <Card>
            <h2 className="mb-3 text-2xl">Customer</h2>
            {c && <p className="text-sm leading-relaxed"><Link href={`/admin/customers/${c.id}`} className="font-bold hover:text-forest">{c.name}</Link><br />{c.email}<br />{c.mobile}</p>}
            {o.address && <p className="mt-4 border-t border-line pt-4 text-sm leading-relaxed"><b>Delivery address</b><br />{o.address.line}<br />{o.address.city}, {o.address.state} {o.address.pin}</p>}
            <p className="mt-4 border-t border-line pt-4 text-sm"><b>Payment:</b> {o.paymentMethod === "cod" ? "Cash on delivery" : "Paid online"}</p>
          </Card>
        </div>
      </div>
    </>
  );
}
