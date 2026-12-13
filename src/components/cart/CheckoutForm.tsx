"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "./CartProvider";
import { computeTotals } from "@/lib/cart";
import { formatINR } from "@/lib/format";
import { btn, cx, input } from "@/lib/ui";

const STATES = ["Andhra Pradesh","Assam","Bihar","Chandigarh","Chhattisgarh","Delhi","Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Odisha","Punjab","Rajasthan","Tamil Nadu","Telangana","Uttar Pradesh","Uttarakhand","West Bengal","Other"];

function Field({ label, name, ...rest }: { label: string; name: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block flex-1 basis-56" htmlFor={name}>
      <span className="mb-1.5 block text-[13px] font-semibold">{label}</span>
      <input id={name} name={name} className={input} {...rest} />
    </label>
  );
}

export function CheckoutForm() {
  const { lines, hydrated } = useCart();
  const totals = computeTotals(lines);
  const [pay, setPay] = useState<"online" | "cod">("online");
  const [notice, setNotice] = useState("");
  const cod = pay === "cod" && !totals.hasDigital;
  const box = "rounded-3xl border border-line bg-white p-7";

  if (!hydrated) return <p className="py-20 text-center text-muted">Loading…</p>;
  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-xl rounded-[32px] bg-white p-12 text-center">
        <h2 className="mb-2 text-3xl">Nothing to check out yet</h2>
        <p className="mb-6 text-muted">Your cart is empty.</p>
        <Link href="/products" className={btn.primary}>Shop products</Link>
      </div>
    );
  }

  return (
    <form
      className="flex flex-wrap items-start gap-8"
      onSubmit={(e) => {
        e.preventDefault();
        // The order API and Razorpay are connected in the backend phase. We never fake a successful payment.
        setNotice("Payments and order placement are not connected yet, so no order was created. They switch on in the backend and Razorpay phases.");
      }}
    >
      <div className="grid min-w-0 flex-1 basis-[600px] gap-6">
        <section className={box}>
          <h2 className="mb-5 text-2xl">Contact details</h2>
          <div className="flex flex-wrap gap-4">
            <Field label="Full name" name="name" required autoComplete="name" />
            <Field label="Mobile number" name="mobile" required inputMode="numeric" pattern="[6-9][0-9]{9}" title="10-digit Indian mobile number" autoComplete="tel-national" />
            <Field label="Email" name="email" type="email" required autoComplete="email" />
          </div>
        </section>

        {totals.hasPhysical && (
          <section className={box}>
            <h2 className="mb-1 text-2xl">Delivery address</h2>
            <p className="mb-5 text-[13px] text-muted">Needed for your physical items only. E-books are delivered to your account.</p>
            <div className="flex flex-wrap gap-4">
              <Field label="Address" name="address" required autoComplete="street-address" />
              <label className="block flex-1 basis-56"><span className="mb-1.5 block text-[13px] font-semibold">State</span>
                <select name="state" required defaultValue="" className={input}><option value="" disabled>Select state</option>{STATES.map((s) => <option key={s}>{s}</option>)}</select>
              </label>
              <Field label="City" name="city" required autoComplete="address-level2" />
              <Field label="PIN code" name="pin" required inputMode="numeric" pattern="[1-9][0-9]{5}" title="6-digit PIN code" autoComplete="postal-code" />
            </div>
          </section>
        )}

        <section className={box}>
          <h2 className="mb-5 text-2xl">Payment method</h2>
          <fieldset className="grid gap-3">
            <legend className="sr-only">Payment method</legend>
            <label className={cx("flex cursor-pointer items-center gap-4 rounded-2xl border p-4", pay === "online" ? "border-forest" : "border-line")}>
              <input type="radio" name="pay" checked={pay === "online"} onChange={() => setPay("online")} className="size-5 accent-forest" />
              <span><b>Pay online</b><br /><span className="text-[13px] text-muted">UPI, cards and net banking on our secure payment partner’s page</span></span>
            </label>
            <label className={cx("flex items-center gap-4 rounded-2xl border p-4", totals.hasDigital ? "cursor-not-allowed opacity-55" : "cursor-pointer", cod ? "border-forest" : "border-line")}>
              <input type="radio" name="pay" disabled={totals.hasDigital} checked={cod} onChange={() => setPay("cod")} className="size-5 accent-forest" />
              <span><b>Cash on delivery</b><br /><span className="text-[13px] text-muted">{totals.hasDigital ? "Unavailable while your cart has an e-book" : "Pay when your order arrives"}</span></span>
            </label>
          </fieldset>
        </section>
      </div>

      <aside className={cx(box, "sticky top-28 w-full flex-none lg:w-[400px]")} aria-label="Order summary">
        <h2 className="mb-5 text-3xl">Order summary</h2>
        <ul className="mb-4 grid gap-3 text-sm">
          {lines.map((l) => (
            <li key={l.key} className="flex justify-between gap-3"><span>{l.name} × {l.qty}<br /><span className="text-xs text-muted">{l.variantLabel ?? (l.kind === "digital" ? "Digital · instant download" : "")}</span></span><b>{formatINR(l.price * l.qty)}</b></li>
          ))}
        </ul>
        <dl className="grid gap-3 border-t border-line pt-4 text-[15px]">
          <div className="flex justify-between"><dt>Subtotal</dt><dd className="font-bold">{formatINR(totals.subtotal)}</dd></div>
          <div className="flex justify-between"><dt>Shipping</dt><dd className="font-bold">{totals.shipping === 0 ? <span className="text-forest">Free</span> : formatINR(totals.shipping)}</dd></div>
          <div className="flex justify-between text-[19px]"><dt className="font-bold">Total</dt><dd className="font-bold">{formatINR(totals.total)}</dd></div>
        </dl>
        <button type="submit" className={cx(btn.gold, "mt-6 w-full")}>{cod ? "Place order" : `Pay ${formatINR(totals.total)}`}</button>
        {notice && <p role="status" className="mt-4 rounded-xl bg-sand p-3 text-[13px] leading-relaxed text-bronze">{notice}</p>}
        <p className="mt-4 text-[13px] leading-relaxed text-muted">Totals shown here are for display. The server recalculates prices, stock and shipping before any order is created.</p>
      </aside>
    </form>
  );
}
