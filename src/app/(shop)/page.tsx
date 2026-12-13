import Link from "next/link";
import { getCategories, getNewArrivals, getProducts } from "@/lib/catalog";
import { btn, cx } from "@/lib/ui";
import { toneClass } from "@/lib/format";
import { ProductArt } from "@/components/art/ProductArt";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { ProductCard } from "@/components/shop/ProductCard";
import type { ArtKey, Tone } from "@/lib/types";

const heroTiles: { art: ArtKey; tone: Tone; cls: string }[] = [
  { art: "gift", tone: "cream", cls: "h-56" },
  { art: "lunchbox", tone: "parchment", cls: "mt-10 h-56" },
  { art: "earrings", tone: "honey", cls: "-mt-5 h-40" },
  { art: "bottle", tone: "white", cls: "mt-5 h-40" },
];
const trust = [
  ["Affordable prices", "Wholesale-sourced, so everyday products cost less."],
  ["Carefully selected", "Every item is checked before it is listed."],
  ["Secure payments", "UPI, cards, net banking and cash on delivery."],
  ["Reliable support", "Real people, quick replies, easy returns."],
];

export default async function HomePage() {
  const [categories, arrivals, ebooks] = await Promise.all([getCategories(), getNewArrivals(4), getProducts({ kind: "digital", sort: "bestsellers", pageSize: 3 })]);
  const tile = "relative flex flex-col justify-between overflow-hidden rounded-[28px] p-6 transition-transform hover:-translate-y-1";
  const [kitchen, fashion, home, essentials, gifts, digital] = categories;

  return (
    <>
      <section className="mx-auto max-w-[1280px] px-6 pt-6">
        <div className="relative grid items-center gap-10 overflow-hidden rounded-[40px] bg-sand p-8 sm:p-14 lg:grid-cols-2 lg:p-[72px_64px]">
          <div>
            <p className="mb-6 inline-block rounded-full border border-forest/35 px-4 py-1.5 text-[13px] font-semibold text-forest">Little Things. Bigger Joy.</p>
            <h1 className="mb-5 text-5xl leading-[1.04] sm:text-6xl lg:text-[68px]">Everyday finds that bring bigger joy.</h1>
            <p className="mb-8 max-w-[480px] text-lg leading-relaxed text-ink/80">Kitchen, jewellery, home and gifts at honest prices, delivered across India. Plus e-books you can read the moment you pay.</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/products" className={btn.gold}>Shop Products</Link>
              <Link href="/categories/digital-ebooks" className={btn.outline}>Browse E-Books</Link>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-2 text-sm text-forest"><li>UPI, cards, net banking</li><li>Cash on delivery</li><li>Instant PDF downloads</li></ul>
          </div>
          <div className="grid grid-cols-2 gap-4" aria-hidden="true">
            {heroTiles.map((t) => (
              <div key={t.art} className={cx("grid place-items-center rounded-[28px]", toneClass[t.tone], t.cls)}><ProductArt art={t.art} className="w-28 sm:w-32" /></div>
            ))}
          </div>
        </div>
      </section>

      <section id="categories" className="mx-auto max-w-[1280px] px-6 pt-20">
        <div className="mb-7 flex items-end justify-between"><h2 className="text-4xl sm:text-[44px]">Shop by category</h2><Link href="/categories" className="font-semibold text-forest hover:underline">View all</Link></div>
        <div className="grid auto-rows-[220px] grid-cols-2 gap-5 lg:grid-cols-4">
          <Link href={`/categories/${kitchen.slug}`} className={cx(tile, "col-span-2 row-span-2 bg-gold text-night")}>
            <div><h3 className="text-3xl">{kitchen.name}</h3><p className="mt-1 text-sm opacity-80">{kitchen.description}</p></div>
            <ProductArt art="lunchbox" className="absolute bottom-3 right-4 w-56 sm:w-64" />
          </Link>
          {[[fashion, "bg-sand", "earrings"], [home, "bg-white", "organiser"], [essentials, "bg-honey", "socks"], [gifts, "bg-parchment", "gift"]].map(([c, bg, art]) => {
            const cat = c as typeof fashion;
            return (
              <Link key={cat.slug} href={`/categories/${cat.slug}`} className={cx(tile, bg as string)}>
                <div><h3 className="font-sans text-lg font-bold">{cat.name}</h3><p className="mt-1 text-[13px] opacity-75">{cat.description}</p></div>
                <ProductArt art={art as ArtKey} className="absolute bottom-3 right-4 w-24" />
              </Link>
            );
          })}
          <Link href={`/categories/${digital.slug}`} className={cx(tile, "col-span-2 bg-charcoal text-cream")}>
            <div><h3 className="text-[26px]">{digital.name}</h3><p className="mt-1 text-sm opacity-75">Instant PDF download, no shipping.</p></div>
            <ProductArt art="ebook" className="absolute bottom-3 right-6 w-32" />
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-6 pt-20">
        <div className="mb-7 flex items-end justify-between"><h2 className="text-4xl sm:text-[44px]">New arrivals</h2><Link href="/products?sort=newest" className="font-semibold text-forest hover:underline">View all</Link></div>
        <ProductGrid products={arrivals} />
      </section>

      <section className="mx-auto max-w-[1280px] px-6 pt-20" aria-labelledby="digital-heading">
        <div className="rounded-[40px] bg-sand p-8 sm:p-14">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
            <div><h2 id="digital-heading" className="mb-2 text-4xl sm:text-[44px]">Read it the moment you pay</h2><p className="text-ink/80">Pay once, download anytime from your account. No shipping needed.</p></div>
            <Link href="/categories/digital-ebooks" className={btn.primary}>Explore E-Books</Link>
          </div>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-6">{ebooks.items.map((p) => <ProductCard key={p.id} product={p} />)}</div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-6 pt-20">
        <h2 className="mb-7 text-4xl sm:text-[44px]">Why Evernue</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {trust.map(([t, d]) => (<div key={t} className="rounded-[28px] bg-white p-7"><b className="mb-2 block text-[17px] text-forest">{t}</b><p className="leading-relaxed text-ink/75">{d}</p></div>))}
        </div>
      </section>
    </>
  );
}
