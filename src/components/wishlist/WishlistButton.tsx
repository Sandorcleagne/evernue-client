"use client";

import { Heart } from "lucide-react";
import { cx } from "@/lib/ui";
import { useWishlist } from "./WishlistProvider";

export function WishlistButton({ productId, name, className }: { productId: string; name: string; className?: string }) {
  const { has, toggle, hydrated } = useWishlist();
  const on = hydrated && has(productId);
  return (
    <button type="button" aria-pressed={on} aria-label={on ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`} onClick={() => toggle(productId)}
      className={cx("grid size-11 cursor-pointer place-items-center rounded-full border border-line bg-white text-forest transition-colors hover:border-forest", className)}>
      <Heart size={20} className={on ? "fill-forest" : ""} />
    </button>
  );
}
