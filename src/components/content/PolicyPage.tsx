import Link from "next/link";
import { BIZ } from "@/content/business";
import type { Policy } from "@/content/policies";
import { btn } from "@/lib/ui";

export function PolicyPage({ policy }: { policy: Policy }) {
  return (
    <section className="mx-auto max-w-[1280px] px-6 pt-10">
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted"><Link href="/" className="hover:text-forest">Home</Link> / {policy.title}</nav>
      <h1 className="mb-2 text-4xl sm:text-5xl">{policy.title}</h1>
      <p className="mb-8 text-muted">Last updated: {BIZ.lastUpdated}</p>
      <div className="flex flex-wrap items-start gap-10">
        <article className="min-w-0 flex-1 basis-[620px] rounded-3xl border border-line bg-white px-7 pb-9 pt-7 sm:px-10">
          <p className="mb-2 leading-[1.8] text-ink/80">{policy.intro}</p>
          {policy.sections.map((s) => (
            <div key={s.heading}>
              <h2 className="mb-3 mt-9 text-[28px]">{s.heading}</h2>
              {s.body.map((b, i) => Array.isArray(b)
                ? <ul key={i} className="mb-3 list-disc space-y-1 pl-5 leading-[1.8] text-ink/80">{b.map((x) => <li key={x}>{x}</li>)}</ul>
                : <p key={i} className="mb-3 leading-[1.8] text-ink/80">{b}</p>)}
            </div>
          ))}
        </article>
        <aside className="sticky top-28 w-full flex-none rounded-3xl border border-line bg-white p-7 lg:w-[320px]">
          <h2 className="mb-2.5 text-2xl">Need help?</h2>
          <p className="mb-5 text-sm leading-relaxed text-ink/80">Our team is happy to help with orders, delivery and returns.</p>
          <Link href="/contact" className={`${btn.primary} w-full`}>Contact us</Link>
          <p className="mt-5 text-sm"><Link href="/faqs" className="font-semibold text-forest hover:underline">Read the FAQs →</Link></p>
        </aside>
      </div>
    </section>
  );
}
