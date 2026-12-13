import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllProductSlugs, getCategory, getProduct, getRelated } from "@/lib/catalog";
import { SITE } from "@/lib/site";
import { formatINR, toneClass } from "@/lib/format";
import { ProductArt } from "@/components/art/ProductArt";
import { Price } from "@/components/shop/Price";
import { ProductPurchase } from "@/components/shop/ProductPurchase";
import { ProductGrid } from "@/components/shop/ProductGrid";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() { return (await getAllProductSlugs()).map((slug) => ({ slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.shortDescription,
    alternates: { canonical: `/products/${p.slug}` },
    openGraph: { title: p.name, description: p.shortDescription, url: `/products/${p.slug}`, type: "website" },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) notFound();
  const [category, related] = await Promise.all([getCategory(p.categorySlug), getRelated(p)]);
  const digital = p.kind === "digital";

  // Structured data for Google. Add "image" once real product photos are uploaded.
  const jsonLd = {
    "@context": "https://schema.org", "@type": "Product", name: p.name, description: p.description, sku: p.sku,
    brand: { "@type": "Brand", name: SITE.name },
    offers: { "@type": "Offer", url: `${SITE.url}/products/${p.slug}`, priceCurrency: "INR", price: p.price,
      availability: p.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock", itemCondition: "https://schema.org/NewCondition" },
  };

  const specs = (
    <div>
      <span className="mb-3 block text-[15px] font-bold">Specifications</span>
      <dl className="grid gap-2.5 text-[13px]">
        {digital && p.author && <div className="flex justify-between gap-3 border-b border-line pb-2.5"><dt className="text-muted">Author</dt><dd className="font-bold">{p.author}</dd></div>}
        {digital && p.language && <div className="flex justify-between gap-3 border-b border-line pb-2.5"><dt className="text-muted">Language</dt><dd className="font-bold">{p.language}</dd></div>}
        {p.specs.map((s) => (<div key={s.name} className="flex justify-between gap-3 border-b border-line pb-2.5"><dt className="text-muted">{s.name}</dt><dd className="text-right font-bold">{s.value}</dd></div>))}
        <div className="flex justify-between gap-3"><dt className="text-muted">SKU</dt><dd className="font-bold">{p.sku}</dd></div>
      </dl>
    </div>
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="mx-auto max-w-[1280px] px-6 pt-10">
        <nav aria-label="Breadcrumb" className="mb-5 text-sm text-muted">
          <Link href="/" className="hover:text-forest">Home</Link> / <Link href="/products" className="hover:text-forest">Products</Link> / {category && <><Link href={`/categories/${category.slug}`} className="hover:text-forest">{category.name}</Link> / </>}{p.name}
        </nav>
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div className={`grid h-[360px] place-items-center rounded-[32px] sm:h-[520px] ${toneClass[p.tone]}`}>
            <ProductArt art={p.art} className="w-60 sm:w-80" />
          </div>
          <div>
            {category && <Link href={`/categories/${category.slug}`} className="text-[13px] font-semibold text-forest hover:underline">{category.name}</Link>}
            <h1 className="mb-4 mt-2 text-4xl leading-tight sm:text-[46px]">{p.name}</h1>
            <div className="mb-5"><Price price={p.price} mrp={p.mrp} size="lg" /></div>
            <div className="mb-6 text-base leading-relaxed text-ink/80">
              <p className="line-clamp-3">{p.description}</p>
              <details className="group"><summary className="mt-1.5 inline-flex min-h-8 cursor-pointer font-semibold text-forest group-open:hidden">View more</summary><p className="mt-2">{p.description}</p></details>
            </div>
            <ProductPurchase product={p} aside={specs} />
            <div className="mt-8 rounded-3xl border border-line bg-white p-6 text-sm">
              {digital ? (
                <p className="leading-relaxed"><b>Instant delivery.</b> After payment is verified, this e-book appears in My Digital Library in your account. No shipping address is needed.</p>
              ) : (
                <>
                  <p className="mb-2 flex justify-between gap-4"><b>Shipping</b><span className="text-muted">Free above {formatINR(SITE.freeShippingMin)}</span></p>
                  <p className="flex justify-between gap-4"><b>Returns</b><Link href="/return-refund-policy" className="font-semibold text-forest hover:underline">See return policy</Link></p>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
      {related.length > 0 && (
        <section className="mx-auto max-w-[1280px] px-6 pt-20">
          <h2 className="mb-7 text-4xl">You may also like</h2>
          <ProductGrid products={related} />
        </section>
      )}
    </>
  );
}
