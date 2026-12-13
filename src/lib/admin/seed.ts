// SAMPLE DATA for the CRM demo. Real data comes from MongoDB in the backend phase.
import { categories, products } from "@/lib/catalog";
import { SITE } from "@/lib/site";
import type { AdminProduct, Coupon, Customer, DB, Order, OrderItem, OrderStatus } from "./types";

const DAY = 86_400_000;
const iso = (daysAgo: number, hour = 11) => { const d = new Date(Date.now() - daysAgo * DAY); d.setHours(hour, 0, 0, 0); return d.toISOString(); };

const customers: Customer[] = Array.from({ length: 8 }, (_, i) => ({
  id: `c${i + 1}`, name: `Sample customer ${i + 1}`, email: `sample${i + 1}@example.com`, mobile: `900000000${i + 1}`, joinedAt: iso(60 - i * 6),
}));

type Plan = [cust: number, daysAgo: number, items: [string, number, string?][], method: "online" | "cod", status: OrderStatus, coupon?: string];
const plan: Plan[] = [
  [0, 13, [["p13", 1]], "online", "delivered"],
  [2, 12, [["d02", 1]], "online", "delivered"],
  [4, 10, [["p07", 1]], "online", "cancelled"],
  [1, 9, [["p10", 2], ["p11", 1]], "cod", "delivered"],
  [5, 7, [["p02", 1, "Gold"], ["p05", 1]], "online", "delivered", "WELCOME10"],
  [3, 6, [["d01", 1], ["d03", 1]], "online", "delivered"],
  [6, 5, [["p08", 1]], "online", "shipped"],
  [0, 4, [["p01", 2, "Forest green · 600 ml"], ["p04", 1], ["d01", 1]], "online", "shipped"],
  [7, 3, [["p14", 2], ["p03", 1]], "cod", "processing"],
  [2, 2, [["p15", 1]], "online", "processing"],
  [4, 1, [["p06", 1], ["p09", 1]], "cod", "placed"],
  [1, 0, [["p01", 1, "Gold · 900 ml"]], "online", "placed"],
];

const pOf = (id: string) => products.find((p) => p.id === id)!;

function makeOrder([c, ago, rawItems, method, status, coupon]: Plan, n: number): Order {
  const items: OrderItem[] = rawItems.map(([id, qty, variant]) => ({ productId: id, name: pOf(id).name, price: pOf(id).price, qty, variant, kind: pOf(id).kind }));
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const physical = items.filter((i) => i.kind === "physical").reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = physical === 0 || physical >= SITE.freeShippingMin ? 0 : SITE.flatShipping;
  const discount = coupon ? Math.round(subtotal * 0.1) : 0;
  const digitalOnly = physical === 0;
  const finalStatus: OrderStatus = digitalOnly && status !== "cancelled" ? "delivered" : status;
  const paymentStatus = method === "cod" ? (finalStatus === "delivered" ? "paid" : "cod") : status === "cancelled" ? (n % 2 ? "refunded" : "paid") : "paid";
  const placedAt = iso(ago, 10 + (n % 6));
  const steps: [OrderStatus, string][] = [["placed", "Order placed"], ["processing", "Packed and processing"], ["shipped", "Handed to courier"], ["delivered", "Delivered"]];
  const order: OrderStatus[] = ["placed", "processing", "shipped", "delivered"];
  const upto = finalStatus === "cancelled" ? 0 : order.indexOf(finalStatus);
  const timeline = steps.slice(0, upto + 1).map(([, text], i) => ({ at: new Date(new Date(placedAt).getTime() + i * 8 * 3_600_000).toISOString(), text }));
  if (finalStatus === "cancelled") timeline.push({ at: new Date(new Date(placedAt).getTime() + 3_600_000).toISOString(), text: "Order cancelled" });
  return {
    id: `EV-${1001 + n}`, customerId: customers[c].id, placedAt, items, paymentMethod: method, paymentStatus, status: finalStatus,
    address: digitalOnly ? undefined : { line: "12, Sample Street, Sample Nagar", city: "New Delhi", state: "Delhi", pin: "110001" },
    courier: ["shipped", "delivered"].includes(finalStatus) && !digitalOnly ? "Sample Courier" : undefined,
    trackingNo: ["shipped", "delivered"].includes(finalStatus) && !digitalOnly ? `SC${900100 + n}` : undefined,
    subtotal, shipping, discount, total: subtotal + shipping - discount, couponCode: coupon, timeline,
  };
}

const coupons: Coupon[] = [
  { id: "k1", code: "WELCOME10", type: "percent", value: 10, minOrder: 499, expiresAt: iso(-90).slice(0, 10), used: 24, active: true },
  { id: "k2", code: "FLAT50", type: "fixed", value: 50, minOrder: 299, expiresAt: iso(-30).slice(0, 10), usageLimit: 100, used: 61, active: true },
  { id: "k3", code: "FESTIVE", type: "percent", value: 15, minOrder: 999, expiresAt: iso(10).slice(0, 10), used: 0, active: false },
];

export function seedDb(): DB {
  const adminProducts: AdminProduct[] = products.map((p) => ({ ...p, active: true, images: [], file: p.kind === "digital" ? { name: `${p.slug}.pdf`, sizeKB: 1800 } : undefined }));
  return { products: adminProducts, categories: [...categories], orders: plan.map(makeOrder), customers, coupons };
}
