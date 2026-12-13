"use client";

import { useState } from "react";
import { Check, Plus } from "lucide-react";
import type { Product } from "@/lib/types";
import { toCartLine } from "@/lib/cartline";
import { useCart } from "@/components/cart/CartProvider";

export function QuickAdd({ product }: { product: Product }) {
  const { addLine } = useCart();
  const [added, setAdded] = useState(false);
  return (
    <button
      type="button"
      aria-label={`Add ${product.name} to cart`}
      onClick={() => { addLine(toCartLine(product)); setAdded(true); setTimeout(() => setAdded(false), 1500); }}
      className="grid size-11 flex-none cursor-pointer place-items-center rounded-full bg-forest text-white transition-colors hover:bg-night"
    >
      {added ? <Check size={20} /> : <Plus size={20} />}
    </button>
  );
}
