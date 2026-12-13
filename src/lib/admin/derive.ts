import type { Customer, DB, Order } from "./types";

export const orderKind = (o: Order) => {
  const p = o.items.some((i) => i.kind === "physical"); const d = o.items.some((i) => i.kind === "digital");
  return p && d ? "Mixed" : d ? "Digital" : "Physical";
};
export const isSale = (o: Order) => o.status !== "cancelled" && o.paymentStatus !== "refunded";
export const totalSales = (orders: Order[]) => orders.filter(isSale).reduce((s, o) => s + o.total, 0);

export const dateFmt = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
export const dateTimeFmt = (iso: string) => new Date(iso).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });

export function revenueLastDays(orders: Order[], n = 7) {
  const out: { label: string; amount: number }[] = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i); const key = d.toDateString();
    out.push({ label: d.toLocaleDateString("en-IN", { weekday: "short" }), amount: orders.filter((o) => isSale(o) && new Date(o.placedAt).toDateString() === key).reduce((s, o) => s + o.total, 0) });
  }
  return out;
}

export function digitalSalesByProduct(orders: Order[]) {
  const m = new Map<string, { sold: number; revenue: number }>();
  for (const o of orders.filter(isSale)) for (const i of o.items.filter((x) => x.kind === "digital")) {
    const cur = m.get(i.productId) ?? { sold: 0, revenue: 0 }; m.set(i.productId, { sold: cur.sold + i.qty, revenue: cur.revenue + i.price * i.qty });
  }
  return m;
}

export function customerStats(c: Customer, orders: Order[]) {
  const mine = orders.filter((o) => o.customerId === c.id);
  return { orders: mine, count: mine.length, spent: totalSales(mine) };
}
export const customerOf = (db: DB, id: string) => db.customers.find((c) => c.id === id);
