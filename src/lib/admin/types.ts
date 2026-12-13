import type { Category, Product, ProductKind } from "@/lib/types";

// An admin product is a storefront product plus management fields.
export interface AdminProduct extends Product {
  active: boolean;            // published and visible in the store
  images: string[];           // small data URLs for now; Cloudinary URLs after the backend phase
  file?: { name: string; sizeKB: number }; // digital products: the private PDF (metadata only in this mock)
}

export type OrderStatus = "placed" | "processing" | "shipped" | "delivered" | "cancelled";
export type PaymentStatus = "paid" | "pending" | "cod" | "refunded";

export interface OrderItem { productId: string; name: string; price: number; qty: number; variant?: string; kind: ProductKind }
export interface Order {
  id: string; customerId: string; placedAt: string; items: OrderItem[];
  address?: { line: string; city: string; state: string; pin: string };
  paymentMethod: "online" | "cod"; paymentStatus: PaymentStatus; status: OrderStatus;
  courier?: string; trackingNo?: string;
  subtotal: number; shipping: number; discount: number; total: number; couponCode?: string;
  timeline: { at: string; text: string }[];
}
export interface Customer { id: string; name: string; email: string; mobile: string; joinedAt: string }
export interface Coupon {
  id: string; code: string; type: "percent" | "fixed"; value: number; minOrder: number;
  expiresAt: string; usageLimit?: number; used: number; active: boolean;
}
export interface DB { products: AdminProduct[]; categories: Category[]; orders: Order[]; customers: Customer[]; coupons: Coupon[] }
export type Result = { ok: true; message?: string } | { ok: false; message: string };
