import Link from "next/link";
import { btn } from "@/lib/ui";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-6 py-24 text-center">
      <h1 className="mb-3 text-5xl">Page not found</h1>
      <p className="mb-8 text-muted">The page you are looking for may have moved. Try the shop instead.</p>
      <Link href="/products" className={btn.primary}>Shop products</Link>
    </section>
  );
}
