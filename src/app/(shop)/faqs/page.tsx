import type { Metadata } from "next";
import Link from "next/link";
import { faqs } from "@/content/policies";
import { btn } from "@/lib/ui";

export const metadata: Metadata = { title: "FAQs", description: "Answers about orders, payments, returns and e-books at Evernue.", alternates: { canonical: "/faqs" } };

export default function FaqPage() {
  const jsonLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.flatMap((g) => g.items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } }))) };
  return (
    <section className="mx-auto max-w-[900px] px-6 pt-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted"><Link href="/" className="hover:text-forest">Home</Link> / FAQs</nav>
      <h1 className="mb-2 text-4xl sm:text-5xl">Frequently asked questions</h1>
      <p className="text-ink/80">Quick answers about orders, payments, returns and e-books.</p>
      {faqs.map((g, gi) => (
        <div key={g.group}>
          <h2 className="mb-4 mt-10 text-[28px]">{g.group}</h2>
          {g.items.map(([q, a], i) => (
            <details key={q} open={gi === 0 && i === 0} className="mb-3 rounded-[20px] border border-line bg-white px-6">
              <summary className="min-h-14 cursor-pointer py-4 text-base font-semibold">{q}</summary>
              <p className="pb-5 leading-relaxed text-ink/80">{a}</p>
            </details>
          ))}
        </div>
      ))}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-line bg-white p-7">
        <div><b className="text-lg">Still need help?</b><p className="text-[15px] text-muted">Our team will get back to you.</p></div>
        <Link href="/contact" className={btn.primary}>Contact us</Link>
      </div>
    </section>
  );
}
