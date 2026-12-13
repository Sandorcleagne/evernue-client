const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
export const formatINR = (n: number) => inr.format(n);
export const discountPercent = (price: number, mrp: number) =>
  mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;
export const toneClass: Record<string, string> = {
  sand: "bg-sand", parchment: "bg-parchment", honey: "bg-honey", white: "bg-white", cream: "bg-cream",
};
