"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { Category } from "@/lib/types";
import { seedDb } from "./seed";
import type { AdminProduct, Coupon, DB, Order, OrderStatus, Result } from "./types";

// A tiny in-browser "database" so every CRM screen works before the backend exists.
// Each action below is one future API endpoint (see docs/BACKEND-MAP.md). When the
// backend is ready, these functions become fetch() calls and the screens stay the same.
const KEY = "evernue-admin-v1";
const ok = (message?: string): Result => ({ ok: true, message });
const fail = (message: string): Result => ({ ok: false, message });

interface Store {
  db: DB; storageError: string;
  saveProduct: (p: AdminProduct) => Result; deleteProduct: (id: string) => Result; patchProduct: (id: string, patch: Partial<AdminProduct>) => void;
  saveCategory: (c: Category, originalSlug?: string) => Result; deleteCategory: (slug: string) => Result;
  updateOrder: (id: string, status: OrderStatus, ship?: { courier?: string; trackingNo?: string }) => Result;
  cancelOrder: (id: string) => Result; refundOrder: (id: string) => Result;
  saveCoupon: (c: Coupon) => Result; deleteCoupon: (id: string) => Result; patchCoupon: (id: string, patch: Partial<Coupon>) => void;
  resetDemoData: () => void;
}
const Ctx = createContext<Store | null>(null);

export function AdminStoreProvider({ children }: { children: React.ReactNode }) {
  const [db, setDb] = useState<DB | null>(null);
  const [storageError, setStorageError] = useState("");
  const ref = useRef<DB | null>(null);
  ref.current = db;

  useEffect(() => {
    try { const raw = localStorage.getItem(KEY); setDb(raw ? (JSON.parse(raw) as DB) : seedDb()); } catch { setDb(seedDb()); }
  }, []);
  useEffect(() => {
    if (!db) return;
    try { localStorage.setItem(KEY, JSON.stringify(db)); setStorageError(""); }
    catch { setStorageError("Browser storage is full, so recent changes will not survive a refresh. Remove some product images."); }
  }, [db]);

  const update = useCallback((fn: (d: DB) => DB) => setDb((p) => (p ? fn(p) : p)), []);
  const now = () => new Date().toISOString();

  const store = useMemo<Store | null>(() => {
    if (!db) return null;
    const cur = () => ref.current as DB;
    return {
      db, storageError,
      saveProduct: (p) => {
        const d = cur();
        if (d.products.some((x) => x.id !== p.id && x.slug === p.slug)) return fail("Another product already uses this URL slug.");
        if (d.products.some((x) => x.id !== p.id && x.sku.toLowerCase() === p.sku.toLowerCase())) return fail("Another product already uses this SKU.");
        update((s) => ({ ...s, products: s.products.some((x) => x.id === p.id) ? s.products.map((x) => (x.id === p.id ? p : x)) : [p, ...s.products] }));
        return ok("Product saved.");
      },
      deleteProduct: (id) => {
        if (cur().orders.some((o) => o.items.some((i) => i.productId === id))) return fail("This product is in past orders, so it cannot be deleted. Unpublish it instead.");
        update((s) => ({ ...s, products: s.products.filter((x) => x.id !== id) })); return ok("Product deleted.");
      },
      patchProduct: (id, patch) => update((s) => ({ ...s, products: s.products.map((x) => (x.id === id ? { ...x, ...patch } : x)) })),
      saveCategory: (c, original) => {
        const d = cur();
        if (d.categories.some((x) => x.slug === c.slug && x.slug !== original)) return fail("A category with this slug already exists.");
        update((s) => ({
          ...s,
          categories: original ? s.categories.map((x) => (x.slug === original ? c : x)) : [...s.categories, c],
          products: original && original !== c.slug ? s.products.map((p) => (p.categorySlug === original ? { ...p, categorySlug: c.slug } : p)) : s.products,
        }));
        return ok("Category saved.");
      },
      deleteCategory: (slug) => {
        if (cur().products.some((p) => p.categorySlug === slug)) return fail("This category still has products. Move or delete them first.");
        update((s) => ({ ...s, categories: s.categories.filter((c) => c.slug !== slug) })); return ok("Category deleted.");
      },
      updateOrder: (id, status, ship) => {
        const o = cur().orders.find((x) => x.id === id); if (!o) return fail("Order not found.");
        if (o.status === "cancelled") return fail("A cancelled order cannot change status.");
        const order: OrderStatus[] = ["placed", "processing", "shipped", "delivered"];
        if (order.indexOf(status) < order.indexOf(o.status)) return fail("An order cannot move backwards.");
        const hasPhysical = o.items.some((i) => i.kind === "physical");
        if (status === "shipped" && hasPhysical && !(ship?.courier?.trim() && ship?.trackingNo?.trim())) return fail("Add the courier and tracking number before marking as shipped.");
        const label: Record<OrderStatus, string> = { placed: "Order placed", processing: "Packed and processing", shipped: "Handed to courier", delivered: "Delivered", cancelled: "Cancelled" };
        update((s) => ({ ...s, orders: s.orders.map((x) => x.id !== id ? x : {
          ...x, status, courier: ship?.courier?.trim() || x.courier, trackingNo: ship?.trackingNo?.trim() || x.trackingNo,
          paymentStatus: x.paymentMethod === "cod" && status === "delivered" ? "paid" : x.paymentStatus,
          timeline: status === x.status ? x.timeline : [...x.timeline, { at: now(), text: label[status] }],
        }) }));
        return ok("Order updated. The customer would be notified by email.");
      },
      cancelOrder: (id) => {
        const o = cur().orders.find((x) => x.id === id); if (!o) return fail("Order not found.");
        if (o.status === "shipped" || o.status === "delivered") return fail("Shipped or delivered orders follow the return process instead of cancellation.");
        if (o.status === "cancelled") return fail("This order is already cancelled.");
        update((s) => ({
          ...s,
          // Cancelling gives stock back. The real backend does this inside a database transaction.
          products: s.products.map((p) => { const line = o.items.find((i) => i.productId === p.id && i.kind === "physical"); return line ? { ...p, stock: p.stock + line.qty } : p; }),
          orders: s.orders.map((x) => (x.id === id ? { ...x, status: "cancelled", timeline: [...x.timeline, { at: now(), text: "Order cancelled" }] } : x)),
        }));
        return ok("Order cancelled and stock returned.");
      },
      refundOrder: (id) => {
        const o = cur().orders.find((x) => x.id === id); if (!o) return fail("Order not found.");
        if (o.paymentStatus !== "paid") return fail("Only paid orders can be refunded.");
        update((s) => ({ ...s, orders: s.orders.map((x) => (x.id === id ? { ...x, paymentStatus: "refunded", timeline: [...x.timeline, { at: now(), text: "Refund issued" }] } : x)) }));
        return ok("Refund recorded. With Razorpay connected this also calls the refund API.");
      },
      saveCoupon: (c) => {
        if (cur().coupons.some((x) => x.id !== c.id && x.code === c.code)) return fail("This coupon code already exists.");
        update((s) => ({ ...s, coupons: s.coupons.some((x) => x.id === c.id) ? s.coupons.map((x) => (x.id === c.id ? c : x)) : [c, ...s.coupons] })); return ok("Coupon saved.");
      },
      deleteCoupon: (id) => { update((s) => ({ ...s, coupons: s.coupons.filter((c) => c.id !== id) })); return ok("Coupon deleted."); },
      patchCoupon: (id, patch) => update((s) => ({ ...s, coupons: s.coupons.map((c) => (c.id === id ? { ...c, ...patch } : c)) })),
      resetDemoData: () => setDb(seedDb()),
    };
  }, [db, storageError, update]);

  if (!store) return <p className="p-10 text-center text-muted" aria-live="polite">Loading dashboard…</p>;
  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function useAdmin() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useAdmin must be used inside AdminStoreProvider");
  return c;
}
