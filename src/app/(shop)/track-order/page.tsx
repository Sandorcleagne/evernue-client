import type { Metadata } from "next";
import Link from "next/link";
import { TrackForm } from "@/components/auth/SimpleForms";

export const metadata: Metadata = { title: "Track your order", description: "Check the status of your Evernue order.", alternates: { canonical: "/track-order" } };

export default function TrackOrderPage() {
  return (
    <section className="mx-auto max-w-[900px] px-6 pt-10">
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted"><Link href="/" className="hover:text-forest">Home</Link> / Track Order</nav>
      <h1 className="mb-2 text-4xl sm:text-5xl">Track your order</h1>
      <p className="mb-8 text-ink/80">Enter your order ID and the mobile number or email used at checkout.</p>
      <TrackForm />
      <p className="mt-6 text-sm text-muted">Digital items are never shipped. Find them in <Link href="/account/library" className="font-semibold text-forest">My Digital Library</Link>.</p>
    </section>
  );
}
