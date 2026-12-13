import type { Metadata } from "next";
import Link from "next/link";
import { ForgotForm } from "@/components/auth/SimpleForms";

export const metadata: Metadata = { title: "Reset your password", robots: { index: false } };

export default function ForgotPasswordPage() {
  return (
    <section className="mx-auto max-w-[560px] px-6 pt-10">
      <div className="rounded-3xl border border-line bg-white p-8">
        <h1 className="mb-2 text-4xl">Reset your password</h1>
        <p className="mb-6 leading-relaxed text-ink/80">Enter your email and we will send you a link to set a new password.</p>
        <ForgotForm />
        <p className="mt-5 text-center text-sm"><Link href="/login" className="font-semibold text-forest hover:underline">← Back to sign in</Link></p>
      </div>
    </section>
  );
}
