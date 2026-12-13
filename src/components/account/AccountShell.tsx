import Link from "next/link";
import { cx } from "@/lib/ui";

const NAV = [
  { label: "Profile", href: "/account" }, { label: "My orders", href: "/account/orders" }, { label: "Wishlist", href: "/wishlist" },
  { label: "My Digital Library", href: "/account/library" }, { label: "Saved addresses", href: "/account/addresses" }, { label: "Log out", href: "/login" },
];

export function AccountShell({ active, title, subtitle, preview = true, children }: { active: string; title: string; subtitle: string; preview?: boolean; children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-[1280px] px-6 pt-10">
      <nav aria-label="Breadcrumb" className="mb-3 text-sm text-muted"><Link href="/" className="hover:text-forest">Home</Link> / My account</nav>
      <h1 className="mb-1.5 text-4xl sm:text-5xl">{title}</h1>
      <p className="mb-6 text-ink/80">{subtitle}</p>
      {preview && (
        <p role="note" className="mb-8 rounded-2xl bg-sand px-5 py-3 text-sm text-bronze">Preview: this page shows sample data. Your real details appear here once sign-in is connected in the backend phase.</p>
      )}
      <div className="flex flex-wrap items-start gap-8">
        <aside className="w-full flex-none rounded-3xl border border-line bg-white p-4 lg:w-[270px]">
          <p className="px-4 pb-3 pt-2 font-bold">[CUSTOMER NAME]<br /><span className="text-[13px] font-normal text-muted">[EMAIL]</span></p>
          <nav aria-label="Account" className="grid gap-1">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} aria-current={n.label === active ? "page" : undefined}
                className={cx("flex min-h-11 items-center rounded-xl px-4 text-[15px]", n.label === active ? "bg-sand font-bold text-forest" : "font-medium hover:bg-parchment")}>{n.label}</Link>
            ))}
          </nav>
        </aside>
        <div className="min-w-0 flex-1 basis-[560px]">{children}</div>
      </div>
    </section>
  );
}
