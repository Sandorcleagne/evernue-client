import type { Metadata } from "next";
import { CartView } from "@/components/cart/CartView";

export const metadata: Metadata = { title: "Your cart", robots: { index: false } };

export default function CartPage() {
  return (
    <section className="mx-auto max-w-[1280px] px-6 pt-10">
      <h1 className="mb-8 text-5xl">Your cart</h1>
      <CartView />
    </section>
  );
}
