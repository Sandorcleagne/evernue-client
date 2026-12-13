"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Check, Minus, Plus } from "lucide-react";
import type { Product } from "@/lib/types";
import { toCartLine } from "@/lib/cartline";
import { btn, cx } from "@/lib/ui";
import { useCart } from "@/components/cart/CartProvider";
import { WishlistButton } from "@/components/wishlist/WishlistButton";

export function ProductPurchase({ product: p, aside }: { product: Product; aside?: React.ReactNode }) {
  const router = useRouter();
  const { addLine } = useCart();
  const [sel, setSel] = useState<Record<string, string>>(() => Object.fromEntries(p.variants.map((g) => [g.name, g.options[0].label])));
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const digital = p.kind === "digital";
  const out = p.stock === 0;
  const max = digital ? 1 : Math.min(p.stock, 10);

  const add = () => {
    addLine(toCartLine(p, sel), digital ? 1 : qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };
  const buyNow = () => { addLine(toCartLine(p, sel), digital ? 1 : qty); router.push("/checkout"); };

  return (
    <div className="grid gap-6">
      <div className="grid gap-8 sm:grid-cols-2">
      <div className="grid content-start gap-6">
      {p.variants.map((g) => (
        <fieldset key={g.name}>
          <legend className="mb-2 text-[13px] font-semibold">{g.name}: <span className="font-normal text-muted">{sel[g.name]}</span></legend>
          <div className="flex flex-wrap gap-3">
            {g.options.map((o) => {
              const on = sel[g.name] === o.label;
              return o.swatch ? (
                <button key={o.label} type="button" aria-label={o.label} aria-pressed={on} onClick={() => setSel({ ...sel, [g.name]: o.label })}
                  className={cx("size-9 cursor-pointer rounded-full border-2 border-line", on && "outline-2 outline-offset-2 outline-forest")} style={{ background: o.swatch }} />
              ) : (
                <button key={o.label} type="button" aria-pressed={on} onClick={() => setSel({ ...sel, [g.name]: o.label })}
                  className={cx("min-h-11 cursor-pointer rounded-full border-[1.5px] px-5 text-sm font-semibold", on ? "border-forest bg-forest text-white" : "border-line bg-white")}>
                  {o.label}
                </button>
              );
            })}
          </div>
        </fieldset>
      ))}

      {!digital && !out && (
        <div>
          <span className="mb-2 block text-[13px] font-semibold">Quantity</span>
          <div className="inline-flex items-center rounded-full border border-line bg-white">
            <button type="button" aria-label="Decrease quantity" className="grid size-11 cursor-pointer place-items-center" onClick={() => setQty(Math.max(1, qty - 1))}><Minus size={18} /></button>
            <span className="min-w-8 text-center font-semibold" aria-live="polite">{qty}</span>
            <button type="button" aria-label="Increase quantity" className="grid size-11 cursor-pointer place-items-center" onClick={() => setQty(Math.min(max, qty + 1))}><Plus size={18} /></button>
          </div>
        </div>
      )}
      </div>
      {aside}
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" disabled={out} onClick={add} className={cx(btn.primary, "flex-1 basis-40")}>
          {added ? <><Check size={18} /> Added to cart</> : "Add to Cart"}
        </button>
        <button type="button" disabled={out} onClick={buyNow} className={cx(btn.gold, "flex-1 basis-40")}>Buy Now</button>
        <WishlistButton productId={p.id} name={p.name} className="size-12" />
      </div>
      <p className="text-sm" aria-live="polite">
        {out ? <b className="text-danger">Out of stock</b> : digital ? <b className="text-forest">Instant download after payment</b> : p.stock <= 5 ? <b className="text-bronze">Only {p.stock} left</b> : <b className="text-forest">In stock</b>}
      </p>
    </div>
  );
}
