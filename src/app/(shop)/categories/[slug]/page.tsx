import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, getCategory, getProducts } from "@/lib/catalog";
import { ProductGrid } from "@/components/shop/ProductGrid";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return categories.map((c) => ({ slug: c.slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = await getCategory(slug);
  if (!c) return {};
  return { title: c.name, description: c.description, alternates: { canonical: `/categories/${c.slug}` }, openGraph: { title: c.name, description: c.description } };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const c = await getCategory(slug);
  if (!c) notFound();
  const { items, total } = await getProducts({ category: slug, pageSize: 24 });
  return (
    <section className="mx-auto max-w-[1280px] px-6 pt-10">
      <nav aria-label="Breadcrumb" className="mb-3 text-sm text-muted"><Link href="/" className="hover:text-forest">Home</Link> / <Link href="/categories" className="hover:text-forest">Categories</Link> / {c.name}</nav>
      <h1 className="mb-1.5 text-5xl">{c.name}</h1>
      <p className="mb-2 text-ink/80">{c.description}</p>
      <p className="mb-8 text-sm text-muted">{total} {total === 1 ? "product" : "products"}</p>
      <ProductGrid products={items} />
    </section>
  );
}
