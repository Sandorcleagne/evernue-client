import { discountPercent, formatINR } from "@/lib/format";

export function Price({ price, mrp, size = "md" }: { price: number; mrp: number; size?: "md" | "lg" }) {
  const off = discountPercent(price, mrp);
  return (
    <span className="flex flex-wrap items-baseline gap-x-2">
      <span className={size === "lg" ? "text-3xl font-bold" : "text-[17px] font-bold"}>{formatINR(price)}</span>
      {off > 0 && <span className={size === "lg" ? "text-lg text-muted line-through" : "text-[13px] text-muted line-through"}>{formatINR(mrp)}</span>}
      {off > 0 && size === "lg" && <span className="rounded-full bg-gold px-3 py-1 text-xs font-semibold text-night">{off}% off</span>}
    </span>
  );
}
