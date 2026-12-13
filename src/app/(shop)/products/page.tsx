import type { Metadata } from "next";
import Link from "next/link";
import { getCategories, getProducts, type SortKey } from "@/lib/catalog";
import { btn, cx, input } from "@/lib/ui";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { Pagination } from "@/components/shop/Pagination";

export const metadata: Metadata = {
  title: "All products",
  description: "Shop kitchen, jewellery, home, gifts and instant-download e-books at Evernue.",
  alternates: { canonical: "/products" },
};

const SORTS: { key: SortKey; label: string }[] = [
  { key: "newest", label: "Newest" }, { key: "bestsellers", label: "Best sellers" },
  { key: "price-asc", label: "Price: low to high" }, { key: "price-desc", label: "Price: high to low" },
];
type SP = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
const num = (v?: string) => (v && !Number.isNaN(Number(v)) && v.trim() !== "" ? Number(v) : undefined);

export default async function ProductsPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const q = one(sp.q) ?? "";
  const category = one(sp.category) ?? "";
  const type = one(sp.type) === "digital" ? "digital" : one(sp.type) === "physical" ? "physical" : undefined;
  const min = num(one(sp.min)); const max = num(one(sp.max));
  const sort = (SORTS.find((s) => s.key === one(sp.sort))?.key ?? "newest") as SortKey;
  const pageNo = Number(one(sp.page) ?? 1) || 1;

  const [cats, result] = await Promise.all([getCategories(), getProducts({ q, category: category || undefined, kind: type, min, max, sort, page: pageNo })]);

  const params: Record<string, string> = {};
  if (q) params.q = q; if (category) params.category = category; if (type) params.type = type;
  if (min !== undefined) params.min = String(min); if (max !== undefined) params.max = String(max);
  if (sort !== "newest") params.sort = sort;
  const sortHref = (k: SortKey) => { const s = new URLSearchParams({ ...params, sort: k }); return `/products?${s}`; };
  const label = "mb-2 mt-7 block text-[15px] font-bold";
  const radio = "flex min-h-9 items-center gap-2.5 text-[15px]";

  return (
    <section className="mx-auto max-w-[1280px] px-6 pt-10">
      <nav aria-label="Breadcrumb" className="mb-3 text-sm text-muted"><Link href="/" className="hover:text-forest">Home</Link> / Products</nav>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div><h1 className="mb-1.5 text-5xl">All products</h1><p className="text-ink/80">Everyday finds for kitchen, style, home and gifts, plus instant-download e-books.</p></div>
        <nav aria-label="Sort" className="flex flex-wrap gap-2 text-sm">
          {SORTS.map((s) => (<Link key={s.key} href={sortHref(s.key)} aria-current={sort === s.key ? "true" : undefined} className={cx("rounded-full border px-4 py-2 font-medium", sort === s.key ? "border-forest bg-forest text-white" : "border-line bg-white hover:border-forest")}>{s.label}</Link>))}
        </nav>
      </div>

      <div className="flex flex-wrap items-start gap-10">
        <form action="/products" method="get" className="w-full flex-none lg:w-[250px]">
          <b className="text-[17px]">Filters</b>
          {sort !== "newest" && <input type="hidden" name="sort" value={sort} />}
          <label className={label} htmlFor="q">Search</label>
          <input id="q" name="q" defaultValue={q} placeholder="Search products" className={input} />
          <span className={label}>Type</span>
          {[["", "All"], ["physical", "Physical products"], ["digital", "E-books"]].map(([v, l]) => (<label key={v} className={radio}><input type="radio" name="type" value={v} defaultChecked={(type ?? "") === v} className="size-[18px] accent-forest" />{l}</label>))}
          <span className={label}>Category</span>
          {[{ slug: "", name: "All categories" }, ...cats].map((c) => (<label key={c.slug} className={radio}><input type="radio" name="category" value={c.slug} defaultChecked={category === c.slug} className="size-[18px] accent-forest" />{c.name}</label>))}
          <span className={label}>Price (₹)</span>
          <div className="flex gap-2.5">
            <input name="min" inputMode="numeric" defaultValue={min ?? ""} placeholder="Min" aria-label="Minimum price" className={input} />
            <input name="max" inputMode="numeric" defaultValue={max ?? ""} placeholder="Max" aria-label="Maximum price" className={input} />
          </div>
          <div className="mt-6 grid gap-3"><button type="submit" className={cx(btn.primary, "w-full")}>Apply filters</button><Link href="/products" className="text-center text-sm font-semibold text-forest hover:underline">Clear all</Link></div>
        </form>

        <div className="min-w-0 flex-1 basis-[640px]">
          <p className="mb-5 text-sm text-muted" aria-live="polite">{result.total} {result.total === 1 ? "product" : "products"}</p>
          {result.items.length ? (
            <>
              <ProductGrid products={result.items} />
              <Pagination page={result.page} pageCount={result.pageCount} params={params} />
            </>
          ) : (
            <div className="rounded-[28px] bg-white p-10 text-center"><h2 className="mb-2 text-3xl">No products found</h2><p className="mb-6 text-muted">Try a different search or clear your filters.</p><Link href="/products" className={btn.primary}>Clear filters</Link></div>
          )}
        </div>
      </div>
    </section>
  );
}
