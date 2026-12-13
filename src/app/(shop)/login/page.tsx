import type { Metadata } from "next";
import Link from "next/link";
import { AuthCards } from "@/components/auth/AuthCards";

export const metadata: Metadata = { title: "Sign in or create an account", robots: { index: false } };

export default function LoginPage() {
  return (
    <section className="mx-auto max-w-[1280px] px-6 pt-10">
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted"><Link href="/" className="hover:text-forest">Home</Link> / Sign in</nav>
      <h1 className="mb-8 text-4xl sm:text-5xl">Welcome to Evernue</h1>
      <AuthCards />
    </section>
  );
}
