import type { Metadata } from "next";
import Link from "next/link";
import { CheckoutForm } from "@/components/cart/CheckoutForm";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default function CheckoutPage() {
  return (
    <section className="mx-auto max-w-[1280px] px-6 pt-10">
      <nav aria-label="Breadcrumb" className="mb-3 text-sm text-muted"><Link href="/cart" className="hover:text-forest">Cart</Link> / Checkout</nav>
      <h1 className="mb-8 text-5xl">Checkout</h1>
      <CheckoutForm />
    </section>
  );
}
