import type { Metadata } from "next";
import Link from "next/link";
import { getCategories } from "@/lib/catalog";
import { toneClass } from "@/lib/format";
import { ProductArt } from "@/components/art/ProductArt";

export const metadata: Metadata = { title: "Shop by category", description: "Browse every Evernue category.", alternates: { canonical: "/categories" } };

export default async function CategoriesPage() {
  const cats = await getCategories();
  return (
    <section className="mx-auto max-w-[1280px] px-6 pt-10">
      <h1 className="mb-2 text-5xl">Shop by category</h1>
      <p className="mb-10 text-ink/80">Find what you need, or browse something new.</p>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {cats.map((c) => (
          <Link key={c.slug} href={`/categories/${c.slug}`} className={`relative flex min-h-56 flex-col justify-between overflow-hidden rounded-[28px] p-7 transition-transform hover:-translate-y-1 ${toneClass[c.tone]}`}>
            <div><h2 className="text-3xl">{c.name}</h2><p className="mt-1 max-w-[220px] text-sm text-ink/75">{c.description}</p></div>
            <ProductArt art={c.art} className="absolute bottom-3 right-4 w-28" />
          </Link>
        ))}
      </div>
    </section>
  );
}
