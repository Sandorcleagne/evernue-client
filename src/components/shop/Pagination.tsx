import Link from "next/link";
import { cx } from "@/lib/ui";

export function Pagination({ page, pageCount, params }: { page: number; pageCount: number; params: Record<string, string> }) {
  if (pageCount <= 1) return null;
  const href = (n: number) => {
    const sp = new URLSearchParams(params);
    if (n > 1) sp.set("page", String(n)); else sp.delete("page");
    const s = sp.toString();
    return s ? `/products?${s}` : "/products";
  };
  return (
    <nav className="mt-12 flex justify-center gap-2" aria-label="Pagination">
      {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
        <Link key={n} href={href(n)} aria-current={n === page ? "page" : undefined}
          className={cx("grid size-11 place-items-center rounded-full border font-semibold", n === page ? "border-forest bg-forest text-white" : "border-line bg-white hover:border-forest")}>{n}</Link>
      ))}
    </nav>
  );
}
