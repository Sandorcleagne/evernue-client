export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");
const base = "inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full px-7 text-[15px] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50";
export const btn = {
  primary: `${base} bg-forest text-white hover:bg-night`,
  gold: `${base} bg-gold text-night hover:bg-honey`,
  outline: `${base} border-[1.5px] border-forest text-forest hover:bg-forest hover:text-white`,
  small: "inline-flex min-h-10 cursor-pointer items-center justify-center rounded-full px-5 text-sm font-semibold transition-colors",
};
export const input = "w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] placeholder:text-muted/70 focus:border-forest";
