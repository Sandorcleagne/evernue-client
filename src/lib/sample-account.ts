// SAMPLE DATA for the account pages while there is no backend. Every page that uses this
// shows a "preview" banner. Replace with API calls scoped to the signed-in customer.
import { products } from "./catalog";
import type { Product } from "./types";

export type OrderStatus = "Processing" | "Shipped" | "Delivered" | "Cancelled" | "Ready to download";
export interface SampleOrder {
  id: string; placedOn: string; status: OrderStatus; type: "Physical" | "Digital" | "Mixed";
  items: { productId: string; qty: number; variant?: string }[]; courier?: string; trackingNo?: string;
}

export const sampleOrders: SampleOrder[] = [
  { id: "EV-1001", placedOn: "18 Nov 2026", status: "Shipped", type: "Mixed", courier: "[COURIER]", trackingNo: "[TRACKING NO.]",
    items: [{ productId: "p01", qty: 2, variant: "Forest green · 600 ml" }, { productId: "p04", qty: 1 }, { productId: "d01", qty: 1 }] },
  { id: "EV-1000", placedOn: "12 Nov 2026", status: "Ready to download", type: "Digital", items: [{ productId: "d02", qty: 1 }] },
  { id: "EV-0999", placedOn: "02 Nov 2026", status: "Delivered", type: "Physical", items: [{ productId: "p13", qty: 1 }] },
  { id: "EV-0998", placedOn: "25 Oct 2026", status: "Cancelled", type: "Physical", items: [{ productId: "p07", qty: 1 }] },
];

export const find = (id: string): Product | undefined => products.find((p) => p.id === id);
export const orderTotal = (o: SampleOrder) => o.items.reduce((s, i) => s + (find(i.productId)?.price ?? 0) * i.qty, 0);
export const getSampleOrder = (id: string) => sampleOrders.find((o) => o.id === id);

export const sampleAddresses = [
  { id: "a1", label: "Home", isDefault: true, lines: ["[FULL NAME]", "[HOUSE NO., STREET, AREA]", "[CITY, STATE] [PIN CODE]", "[MOBILE]"] },
  { id: "a2", label: "Work", isDefault: false, lines: ["[FULL NAME]", "[OFFICE ADDRESS]", "[CITY, STATE] [PIN CODE]", "[MOBILE]"] },
];
export const sampleLibrary = [{ productId: "d01", purchasedOn: "18 Nov 2026" }, { productId: "d02", purchasedOn: "12 Nov 2026" }];

export const statusCls: Record<OrderStatus, string> = { Processing: "bg-sand text-bronze", Shipped: "bg-sand text-bronze", Delivered: "bg-parchment text-forest", "Ready to download": "bg-parchment text-forest", Cancelled: "bg-[#f6d9d3] text-danger" };
