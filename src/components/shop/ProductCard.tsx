import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/lib/types";
import { discountPercent, toneClass } from "@/lib/format";
import { ProductArt } from "@/components/art/ProductArt";
import { Price } from "./Price";
import { QuickAdd } from "./QuickAdd";
import { WishlistButton } from "@/components/wishlist/WishlistButton";

function badge(p: Product) {
  if (p.kind === "digital") return { text: "E-book · PDF", cls: "bg-ink text-sand" };
  if (p.stock === 0) return { text: "Sold out", cls: "bg-danger text-white" };
  if (p.stock <= 5) return { text: `Only ${p.stock} left`, cls: "bg-gold text-night" };
  const off = discountPercent(p.price, p.mrp);
  return off ? { text: `${off}% off`, cls: "bg-gold text-night" } : null;
}

export function ProductCard({ product: p }: { product: Product }) {
  const b = badge(p);
  const needsChoice = p.variants.length > 0;
  return (
    <article className="group relative rounded-[28px] bg-white p-3 transition hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(7,64,42,.14)]">
      <Link href={`/products/${p.slug}`} className="block" aria-label={p.name}>
        <div className={`relative grid h-56 place-items-center rounded-[20px] ${toneClass[p.tone]}`}>
          {b && <span className={`absolute left-3.5 top-3.5 rounded-full px-3 py-1 text-xs font-semibold ${b.cls}`}>{b.text}</span>}
          <ProductArt art={p.art} className="w-32 transition-transform group-hover:scale-105" />
        </div>
      </Link>
      <WishlistButton productId={p.id} name={p.name} className="absolute right-6 top-6 z-10 size-10 border-0" />
      <div className="flex items-end justify-between gap-2 px-2 pb-2 pt-4">
        <div className="min-w-0">
          <h3 className="mb-1.5 font-sans text-[15px] font-semibold leading-snug">
            <Link href={`/products/${p.slug}`} className="after:absolute after:inset-0 after:rounded-[28px]">{p.name}</Link>
          </h3>
          <Price price={p.price} mrp={p.mrp} />
        </div>
        <div className="relative z-10">
          {p.stock === 0 ? null : needsChoice ? (
            <Link href={`/products/${p.slug}`} aria-label={`Choose options for ${p.name}`} className="grid size-11 place-items-center rounded-full bg-forest text-white hover:bg-night"><ArrowUpRight size={20} /></Link>
          ) : (
            <QuickAdd product={p} />
          )}
        </div>
      </div>
    </article>
  );
}
