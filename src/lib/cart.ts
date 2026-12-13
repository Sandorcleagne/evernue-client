import { SITE } from "./site";
import type { CartLine } from "./types";

export interface CartTotals {
  subtotal: number;
  physicalSubtotal: number;
  shipping: number;
  discount: number;
  total: number;
  hasPhysical: boolean;
  hasDigital: boolean;
}

// Display-only maths. The server recalculates everything again when an order is placed.
export function computeTotals(lines: CartLine[], discount = 0): CartTotals {
  const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const physicalSubtotal = lines.filter((l) => l.kind === "physical").reduce((s, l) => s + l.price * l.qty, 0);
  const hasPhysical = physicalSubtotal > 0;
  const hasDigital = lines.some((l) => l.kind === "digital");
  // Shipping is charged on physical items only.
  const shipping = !hasPhysical || physicalSubtotal >= SITE.freeShippingMin ? 0 : SITE.flatShipping;
  return { subtotal, physicalSubtotal, shipping, discount, total: Math.max(0, subtotal + shipping - discount), hasPhysical, hasDigital };
}
