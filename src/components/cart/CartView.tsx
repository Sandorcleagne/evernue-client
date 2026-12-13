"use client";

import Link from "next/link";
import { useState } from "react";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "./CartProvider";
import { computeTotals } from "@/lib/cart";
import { formatINR, toneClass } from "@/lib/format";
import { SITE } from "@/lib/site";
import { btn, cx, input } from "@/lib/ui";
import { ProductArt } from "@/components/art/ProductArt";

export function CartView() {
  const { lines, hydrated, setQty, removeLine } = useCart();
  const [code, setCode] = useState("");
  const [couponNote, setCouponNote] = useState("");
  const totals = computeTotals(lines);

  if (!hydrated) return <p className="py-20 text-center text-muted" aria-live="polite">Loading your cart…</p>;
  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-xl rounded-[32px] bg-white p-12 text-center">
        <ShoppingBag className="mx-auto mb-4 text-gold" size={40} />
        <h2 className="mb-2 text-3xl">Your cart is empty</h2>
        <p className="mb-6 text-muted">Add a few finds and they will wait for you here.</p>
        <Link href="/products" className={btn.primary}>Shop products</Link>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-start gap-8">
      <ul className="grid min-w-0 flex-1 basis-[620px] gap-4">
        {lines.map((l) => (
          <li key={l.key} className="flex flex-wrap items-center gap-5 rounded-3xl border border-line bg-white p-5">
            <Link href={`/products/${l.slug}`} className={cx("grid size-24 flex-none place-items-center rounded-2xl", toneClass[l.tone])} aria-label={l.name}><ProductArt art={l.art} className="w-16" /></Link>
            <div className="min-w-[200px] flex-1">
              <Link href={`/products/${l.slug}`} className="font-semibold hover:text-forest">{l.name}</Link>
              {l.variantLabel && <p className="text-[13px] text-muted">{l.variantLabel}</p>}
              <span className={cx("mt-2 inline-block rounded-full px-2.5 py-1 text-xs font-semibold", l.kind === "digital" ? "bg-ink text-sand" : "bg-sand text-forest")}>{l.kind === "digital" ? "E-book · Digital" : "Physical"}</span>
            </div>
            {l.kind === "digital" ? (
              <span className="text-[13px] text-muted">Instant download</span>
            ) : (
              <div className="inline-flex items-center rounded-full border border-line bg-white">
                <button type="button" aria-label={`Decrease quantity of ${l.name}`} className="grid size-11 cursor-pointer place-items-center disabled:opacity-40" disabled={l.qty <= 1} onClick={() => setQty(l.key, l.qty - 1)}><Minus size={18} /></button>
                <span className="min-w-8 text-center font-semibold" aria-live="polite">{l.qty}</span>
                <button type="button" aria-label={`Increase quantity of ${l.name}`} className="grid size-11 cursor-pointer place-items-center disabled:opacity-40" disabled={l.qty >= l.maxQty} onClick={() => setQty(l.key, l.qty + 1)}><Plus size={18} /></button>
              </div>
            )}
            <b className="min-w-20 text-right text-[17px]">{formatINR(l.price * l.qty)}</b>
            <button type="button" onClick={() => removeLine(l.key)} className="min-h-11 cursor-pointer text-sm font-medium text-muted hover:text-danger" aria-label={`Remove ${l.name}`}>Remove</button>
          </li>
        ))}
        <li><Link href="/products" className="font-semibold text-forest hover:underline">← Continue shopping</Link></li>
      </ul>

      <aside className="sticky top-28 w-full flex-none rounded-3xl border border-line bg-white p-7 lg:w-[400px]" aria-label="Order summary">
        <h2 className="mb-5 text-3xl">Order summary</h2>
        <form className="mb-6" onSubmit={(e) => { e.preventDefault(); setCouponNote(code.trim() ? "Coupons are checked on the server when you place an order. This unlocks when the backend is connected." : "Enter a coupon code first."); }}>
          <label htmlFor="coupon" className="mb-1.5 block text-[13px] font-semibold">Coupon code</label>
          <div className="flex gap-2.5"><input id="coupon" value={code} onChange={(e) => setCode(e.target.value)} placeholder="Enter code" className={cx(input, "rounded-full")} /><button type="submit" className={cx(btn.primary, "px-5")}>Apply</button></div>
          {couponNote && <p className="mt-2 text-[13px] text-bronze" role="status">{couponNote}</p>}
        </form>
        <dl className="grid gap-3 text-[15px]">
          <div className="flex justify-between"><dt>Subtotal</dt><dd className="font-bold">{formatINR(totals.subtotal)}</dd></div>
          <div className="flex justify-between"><dt>Shipping <span className="text-[13px] text-muted">(physical items only)</span></dt><dd className="font-bold">{totals.shipping === 0 ? <span className="text-forest">Free</span> : formatINR(totals.shipping)}</dd></div>
          <div className="flex justify-between border-t border-line pt-4 text-[19px]"><dt className="font-bold">Total</dt><dd className="font-bold">{formatINR(totals.total)}</dd></div>
        </dl>
        <Link href="/checkout" className={cx(btn.gold, "mt-6 w-full")}>Proceed to Checkout</Link>
        <p className="mt-4 text-[13px] leading-relaxed text-muted">Free shipping on physical items above {formatINR(SITE.freeShippingMin)}. E-books are delivered instantly after payment and never need an address.</p>
      </aside>
    </div>
  );
}
