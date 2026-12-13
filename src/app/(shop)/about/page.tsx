import type { Metadata } from "next";
import Link from "next/link";
import { getCategories } from "@/lib/catalog";
import { btn, cx } from "@/lib/ui";
import { toneClass } from "@/lib/format";

export const metadata: Metadata = { title: "About us", description: "Evernue is an online store for everyday products at honest prices. Little Things. Bigger Joy.", alternates: { canonical: "/about" } };

const values = [["Affordable prices", "Wholesale-sourced finds, so everyday products cost less."], ["Carefully selected", "Every item is checked before it is listed."], ["Secure and simple", "Safe payments and a checkout that stays out of your way."], ["Real support", "Real people who reply and help with returns."]];

export default async function AboutPage() {
  const cats = await getCategories();
  return (
    <>
      <section className="mx-auto max-w-[1280px] px-6 pt-10">
        <div className="rounded-[40px] bg-sand p-8 sm:p-16">
          <p className="mb-5 inline-block rounded-full border border-forest/35 px-4 py-1.5 text-[13px] font-semibold text-forest">Little Things. Bigger Joy.</p>
          <h1 className="mb-5 max-w-3xl text-5xl leading-[1.05] sm:text-6xl">Everyday finds, picked with care.</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-ink/80">Evernue is an online store for everyday products at honest prices, from kitchen and home to jewellery and gifts, plus e-books you can read the moment you pay.</p>
        </div>
      </section>
      <section className="mx-auto flex max-w-[1280px] flex-wrap gap-12 px-6 pt-20">
        <h2 className="basis-[360px] flex-1 text-4xl sm:text-[40px]">Our story</h2>
        <div className="basis-[480px] flex-[1.2] space-y-4 text-[17px] leading-[1.8] text-ink/80">
          <p>Evernue started with a simple idea: small, useful things can make a day better. We pick products from trusted wholesale markets in Delhi and bring them to your door across India at fair prices.</p>
          <p>[YOUR STORY: who started Evernue, in what year, and why. Add a line or two about what makes your store different.]</p>
        </div>
      </section>
      <section className="mx-auto max-w-[1280px] px-6 pt-20">
        <h2 className="mb-7 text-4xl sm:text-[40px]">What we stand for</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{values.map(([t, d]) => <div key={t} className="rounded-[28px] bg-white p-7"><b className="mb-2 block text-[17px] text-forest">{t}</b><p className="leading-relaxed text-ink/75">{d}</p></div>)}</div>
      </section>
      <section className="mx-auto max-w-[1280px] px-6 pt-20">
        <h2 className="mb-7 text-4xl sm:text-[40px]">What you will find</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{cats.map((c) => <Link key={c.slug} href={`/categories/${c.slug}`} className={cx("rounded-[28px] p-6 font-semibold transition-transform hover:-translate-y-1", toneClass[c.tone])}>{c.name}</Link>)}</div>
      </section>
      <section className="mx-auto max-w-[1280px] px-6 pt-20">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-[40px] bg-gold p-8 text-night sm:p-12">
          <div><h2 className="mb-1.5 text-3xl sm:text-4xl">Ready to find something you love?</h2><p>Browse the latest arrivals or say hello.</p></div>
          <div className="flex flex-wrap gap-3"><Link href="/products" className={btn.primary}>Shop products</Link><Link href="/contact" className={cx(btn.primary, "bg-cream text-night hover:bg-white")}>Contact us</Link></div>
        </div>
      </section>
    </>
  );
}
