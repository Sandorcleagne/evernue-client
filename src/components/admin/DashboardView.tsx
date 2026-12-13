"use client";

import Link from "next/link";
import { useAdmin } from "@/lib/admin/store";
import { digitalSalesByProduct, isSale, revenueLastDays, totalSales, customerOf, dateFmt } from "@/lib/admin/derive";
import { formatINR } from "@/lib/format";
import { Badge, Card, PageHeader, StatCard, Table, td, th } from "./ui";
import { StatusBadge } from "./OrdersView";

export function DashboardView() {
  const { db } = useAdmin();
  const sales = totalSales(db.orders);
  const days = revenueLastDays(db.orders, 7);
  const max = Math.max(1, ...days.map((d) => d.amount));
  const lowStock = db.products.filter((p) => p.kind === "physical" && p.active && p.stock <= 5);
  const toProcess = db.orders.filter((o) => o.status === "placed" || o.status === "processing").length;
  const needRefund = db.orders.filter((o) => o.status === "cancelled" && o.paymentStatus === "paid").length;
  const digitalRevenue = [...digitalSalesByProduct(db.orders).values()].reduce((s, v) => s + v.revenue, 0);
  const recent = [...db.orders].sort((a, b) => b.placedAt.localeCompare(a.placedAt)).slice(0, 5);

  return (
    <>
      <PageHeader title="Dashboard" subtitle="How the store is doing. Cancelled and refunded orders are not counted as sales." />
      <div className="mb-6 flex flex-wrap gap-5">
        <StatCard label="Total sales" value={formatINR(sales)} href="/admin/orders" />
        <StatCard label="Total orders" value={String(db.orders.length)} href="/admin/orders" />
        <StatCard label="Products" value={String(db.products.length)} hint={`${db.products.filter((p) => p.active).length} published`} href="/admin/products" />
        <StatCard label="Customers" value={String(db.customers.length)} href="/admin/customers" />
      </div>
      <div className="mb-6 flex flex-wrap gap-6">
        <Card className="flex-[2] basis-[460px]">
          <h2 className="mb-1 text-2xl">Revenue overview</h2><p className="mb-5 text-[13px] text-muted">Last 7 days</p>
          <div className="flex h-56 items-end gap-3" role="img" aria-label={`Revenue for the last 7 days: ${days.map((d) => `${d.label} ${formatINR(d.amount)}`).join(", ")}`}>
            {days.map((d, i) => (
              <div key={i} className="flex flex-1 flex-col items-center justify-end gap-2" title={`${d.label}: ${formatINR(d.amount)}`}>
                <span className="text-[11px] text-muted">{d.amount ? formatINR(d.amount) : ""}</span>
                <div className={i === days.length - 1 ? "w-full max-w-11 rounded-t-xl bg-gold" : "w-full max-w-11 rounded-t-xl bg-honey"} style={{ height: `${Math.max(4, (d.amount / max) * 170)}px` }} />
                <span className="text-xs text-muted">{d.label}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card className="flex-1 basis-[320px]">
          <h2 className="mb-4 text-2xl">Needs attention</h2>
          <ul className="grid gap-3 text-[15px]">
            <li className="flex justify-between"><Link href="/admin/orders" className="hover:text-forest">Orders to process</Link><b>{toProcess}</b></li>
            <li className="flex justify-between"><Link href="/admin/products" className="hover:text-forest">Low-stock products</Link><b>{lowStock.length}</b></li>
            <li className="flex justify-between"><Link href="/admin/orders" className="hover:text-forest">Cancelled, refund due</Link><b>{needRefund}</b></li>
            <li className="flex justify-between"><Link href="/admin/digital" className="hover:text-forest">Digital sales</Link><b>{formatINR(digitalRevenue)}</b></li>
          </ul>
          {lowStock.length > 0 && <div className="mt-5 border-t border-line pt-4 text-sm"><b>Running low</b><ul className="mt-2 grid gap-1.5">{lowStock.map((p) => <li key={p.id} className="flex justify-between gap-3"><Link href={`/admin/products/${p.id}`} className="hover:text-forest">{p.name}</Link><Badge tone={p.stock === 0 ? "bad" : "warn"}>{p.stock === 0 ? "Sold out" : `${p.stock} left`}</Badge></li>)}</ul></div>}
        </Card>
      </div>
      <Card>
        <div className="mb-4 flex items-center justify-between"><h2 className="text-2xl">Recent orders</h2><Link href="/admin/orders" className="text-sm font-semibold text-forest hover:underline">View all</Link></div>
        <Table min={560}>
          <thead><tr>{["ORDER", "DATE", "CUSTOMER", "STATUS", "TOTAL"].map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead>
          <tbody>{recent.map((o) => (
            <tr key={o.id}><td className={td}><Link href={`/admin/orders/${o.id}`} className="font-bold hover:text-forest">{o.id}</Link></td><td className={td}>{dateFmt(o.placedAt)}</td><td className={td}>{customerOf(db, o.customerId)?.name}</td><td className={td}><StatusBadge o={o} /></td><td className={`${td} font-semibold`}>{formatINR(o.total)}</td></tr>
          ))}</tbody>
        </Table>
        <p className="mt-3 text-xs text-muted">{db.orders.filter(isSale).length} of {db.orders.length} orders count as sales.</p>
      </Card>
    </>
  );
}
