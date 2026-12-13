"use client";

import Link from "next/link";
import type { Product } from "@/lib/types";
import { toCartLine } from "@/lib/cartline";
import { toneClass } from "@/lib/format";
import { btn, cx } from "@/lib/ui";
import { ProductArt } from "@/components/art/ProductArt";
import { Price } from "@/components/shop/Price";
import { useCart } from "@/components/cart/CartProvider";
import { useWishlist } from "./WishlistProvider";

export function WishlistView({ products }: { products: Product[] }) {
  const { ids, remove, hydrated } = useWishlist();
  const { addLine } = useCart();
  if (!hydrated) return <p className="text-muted" aria-live="polite">Loading your wishlist…</p>;
  const saved = ids.map((id) => products.find((p) => p.id === id)).filter((p): p is Product => Boolean(p));
  if (saved.length === 0) {
    return (
      <div className="rounded-[28px] bg-white p-10 text-center">
        <h2 className="mb-2 text-3xl">Your wishlist is empty</h2>
        <p className="mb-6 text-muted">Tap the heart on any product to save it for later.</p>
        <Link href="/products" className={btn.primary}>Browse products</Link>
      </div>
    );
  }
  return (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-6">
      {saved.map((p) => (
        <li key={p.id} className="rounded-[28px] bg-white p-3">
          <Link href={`/products/${p.slug}`} className={cx("grid h-48 place-items-center rounded-[20px]", toneClass[p.tone])} aria-label={p.name}><ProductArt art={p.art} className="w-28" /></Link>
          <div className="px-2 pb-1 pt-4">
            <Link href={`/products/${p.slug}`} className="mb-1.5 block font-semibold hover:text-forest">{p.name}</Link>
            <Price price={p.price} mrp={p.mrp} />
          </div>
          <div className="flex gap-2 px-2 pb-2 pt-3">
            {p.variants.length > 0 || p.stock === 0
              ? <Link href={`/products/${p.slug}`} className={cx(btn.small, "flex-1 bg-forest text-white hover:bg-night")}>{p.stock === 0 ? "View" : "Choose options"}</Link>
              : <button type="button" onClick={() => addLine(toCartLine(p))} className={cx(btn.small, "flex-1 bg-forest text-white hover:bg-night")}>Add to cart</button>}
            <button type="button" onClick={() => remove(p.id)} className={cx(btn.small, "border border-line bg-white text-muted hover:text-danger")}>Remove</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
