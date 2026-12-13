import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/auth/SimpleForms";
import { BIZ } from "@/content/business";

export const metadata: Metadata = { title: "Contact us", description: "Questions about an order, a product or an e-book? Contact Evernue.", alternates: { canonical: "/contact" } };

export default function ContactPage() {
  const info = [["EMAIL", BIZ.supportEmail], ["PHONE / WHATSAPP", BIZ.phone], ["ADDRESS", BIZ.address], ["SUPPORT HOURS", BIZ.supportHours]];
  return (
    <section className="mx-auto max-w-[1280px] px-6 pt-10">
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted"><Link href="/" className="hover:text-forest">Home</Link> / Contact Us</nav>
      <h1 className="mb-2 text-4xl sm:text-5xl">Contact us</h1>
      <p className="mb-8 max-w-xl text-ink/80">Questions about an order, a product or an e-book? Send us a message and we will reply as soon as we can.</p>
      <div className="flex flex-wrap items-start gap-8">
        <div className="min-w-0 flex-1 basis-[520px]"><ContactForm /></div>
        <div className="grid flex-1 basis-[340px] gap-4">
          {info.map(([l, v]) => (<div key={l} className="rounded-3xl border border-line bg-white px-6 py-5"><span className="text-xs font-bold tracking-wider text-forest">{l}</span><p className="mt-1.5 text-base">{v}</p></div>))}
          <p className="text-sm"><Link href="/faqs" className="font-semibold text-forest hover:underline">Check the FAQs for quick answers →</Link></p>
        </div>
      </div>
    </section>
  );
}
