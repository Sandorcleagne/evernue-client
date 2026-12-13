import type { CartLine, Product } from "./types";

export function toCartLine(p: Product, selection: Record<string, string> = {}): Omit<CartLine, "qty"> {
  const variantLabel = p.variants.map((g) => selection[g.name] ?? g.options[0]?.label).filter(Boolean).join(" · ") || undefined;
  return {
    key: `${p.id}|${variantLabel ?? ""}`,
    productId: p.id, slug: p.slug, name: p.name, price: p.price, mrp: p.mrp,
    kind: p.kind, art: p.art, tone: p.tone, variantLabel,
    maxQty: p.kind === "digital" ? 1 : Math.max(1, Math.min(p.stock, 10)),
  };
}
