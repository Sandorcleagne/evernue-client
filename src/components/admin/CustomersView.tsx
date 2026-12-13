"use client";

import Link from "next/link";
import { useState } from "react";
import { useAdmin } from "@/lib/admin/store";
import { customerOf, customerStats, dateFmt } from "@/lib/admin/derive";
import { formatINR } from "@/lib/format";
import { btn, cx, input } from "@/lib/ui";
import { Card, PageHeader, StatCard, Table, td, th } from "./ui";
import { PayBadge, StatusBadge } from "./OrdersView";

export function CustomersView() {
  const { db } = useAdmin();
  const [q, setQ] = useState("");
  const s = q.trim().toLowerCase();
  const rows = db.customers.filter((c) => !s || [c.name, c.email, c.mobile].some((v) => v.toLowerCase().includes(s)));
  return (
    <>
      <PageHeader title="Customers" subtitle="Registered customers and what they have bought." />
      <Card>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name, email or mobile" aria-label="Search customers" className={cx(input, "mb-5 max-w-sm rounded-full")} />
        <Table min={680}>
          <thead><tr>{["CUSTOMER", "MOBILE", "ORDERS", "SPENT", "JOINED", ""].map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead>
          <tbody>{rows.map((c) => { const st = customerStats(c, db.orders); return (
            <tr key={c.id}><td className={td}><b>{c.name}</b><p className="text-xs text-muted">{c.email}</p></td><td className={td}>{c.mobile}</td><td className={td}>{st.count}</td><td className={cx(td, "font-semibold")}>{formatINR(st.spent)}</td><td className={td}>{dateFmt(c.joinedAt)}</td>
              <td className={cx(td, "text-right")}><Link href={`/admin/customers/${c.id}`} className={cx(btn.small, "bg-forest text-white hover:bg-night")}>View</Link></td></tr>); })}</tbody>
        </Table>
        {rows.length === 0 && <p className="py-10 text-center text-muted">No customers match.</p>}
      </Card>
    </>
  );
}

export function CustomerDetail({ id }: { id: string }) {
  const { db } = useAdmin();
  const c = customerOf(db, id);
  if (!c) return <><PageHeader title="Customer not found" /><Link href="/admin/customers" className="font-semibold text-forest">← Back to customers</Link></>;
  const st = customerStats(c, db.orders);
  return (
    <>
      <PageHeader title={c.name} subtitle={`${c.email} · ${c.mobile} · joined ${dateFmt(c.joinedAt)}`} actions={<Link href="/admin/customers" className="text-sm font-semibold text-forest">← All customers</Link>} />
      <div className="mb-6 flex flex-wrap gap-5"><StatCard label="Orders" value={String(st.count)} /><StatCard label="Total spent" value={formatINR(st.spent)} /></div>
      <Card>
        <h2 className="mb-4 text-2xl">Order history</h2>
        <Table min={560}>
          <thead><tr>{["ORDER", "DATE", "PAYMENT", "STATUS", "TOTAL"].map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead>
          <tbody>{st.orders.map((o) => (<tr key={o.id}><td className={td}><Link href={`/admin/orders/${o.id}`} className="font-bold hover:text-forest">{o.id}</Link></td><td className={td}>{dateFmt(o.placedAt)}</td><td className={td}><PayBadge o={o} /></td><td className={td}><StatusBadge o={o} /></td><td className={cx(td, "font-semibold")}>{formatINR(o.total)}</td></tr>))}</tbody>
        </Table>
        {st.orders.length === 0 && <p className="py-8 text-center text-muted">No orders yet.</p>}
      </Card>
    </>
  );
}
