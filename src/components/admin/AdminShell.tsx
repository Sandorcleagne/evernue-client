"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useAdmin } from "@/lib/admin/store";
import { cx } from "@/lib/ui";

const SESSION = "evernue-admin-session";
const NAV = [
  { label: "Dashboard", href: "/admin" }, { label: "Products", href: "/admin/products" }, { label: "Digital products", href: "/admin/digital" },
  { label: "Categories", href: "/admin/categories" }, { label: "Orders", href: "/admin/orders" }, { label: "Customers", href: "/admin/customers" }, { label: "Coupons", href: "/admin/coupons" },
];
export const adminSession = {
  start: () => { try { localStorage.setItem(SESSION, "dev"); } catch { /* ignore */ } },
  end: () => { try { localStorage.removeItem(SESSION); } catch { /* ignore */ } },
};

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname(); const router = useRouter();
  const { db, storageError } = useAdmin();
  const [signedIn, setSignedIn] = useState<boolean | null>(null);
  const [open, setOpen] = useState(false);
  const isLogin = pathname === "/admin/login";

  // Development stand-in for real admin authentication. The backend phase replaces this with a
  // server-checked session (httpOnly cookie) and a role check on every admin API route.
  useEffect(() => { try { setSignedIn(localStorage.getItem(SESSION) === "dev"); } catch { setSignedIn(false); } }, [pathname]);
  useEffect(() => { if (signedIn === false && !isLogin) router.replace("/admin/login"); }, [signedIn, isLogin, router]);

  if (isLogin) return <>{children}</>;
  if (!signedIn) return <p className="p-10 text-center text-muted">Checking access…</p>;

  const toProcess = db.orders.filter((o) => o.status === "placed" || o.status === "processing").length;
  const link = (href: string) => (href === "/admin" ? pathname === href : pathname.startsWith(href));
  const nav = (
    <nav aria-label="Admin" className="grid gap-1">
      {NAV.map((n) => (
        <Link key={n.href} href={n.href} onClick={() => setOpen(false)} aria-current={link(n.href) ? "page" : undefined}
          className={cx("flex min-h-11 items-center justify-between rounded-xl px-4 text-[15px]", link(n.href) ? "bg-gold/20 font-semibold text-sand" : "text-[#d9d2c2] hover:bg-white/5")}>
          {n.label}{n.label === "Orders" && toProcess > 0 && <span className="rounded-full bg-gold px-2 py-0.5 text-xs font-bold text-night">{toProcess}</span>}
        </Link>
      ))}
    </nav>
  );
  const side = (
    <div className="flex h-full flex-col p-5">
      <div className="mb-2 rounded-xl bg-cream px-3 py-2"><Image src="/evernue-logo.png" alt="Evernue" width={1335} height={385} className="h-9 w-auto" /></div>
      <p className="mb-5 ml-1 text-[11px] font-bold tracking-[.08em] text-gold">ADMIN</p>
      {nav}
      <div className="mt-auto grid gap-1 border-t border-white/10 pt-4 text-[15px] text-[#d9d2c2]">
        <Link href="/" className="flex min-h-11 items-center rounded-xl px-4 hover:bg-white/5">← View store</Link>
        <button type="button" onClick={() => { adminSession.end(); router.replace("/admin/login"); }} className="flex min-h-11 cursor-pointer items-center rounded-xl px-4 text-left hover:bg-white/5">Log out</button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f6f0e2] lg:flex">
      <aside className="sticky top-0 hidden h-screen w-[250px] flex-none bg-charcoal lg:block">{side}</aside>
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between bg-charcoal px-4 text-cream lg:hidden">
        <button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)} className="grid size-11 cursor-pointer place-items-center">{open ? <X /> : <Menu />}</button>
        <b className="font-serif text-lg font-normal">Evernue admin</b><span className="size-11" />
      </header>
      {open && <div className="fixed inset-x-0 bottom-0 top-14 z-20 overflow-y-auto bg-charcoal lg:hidden">{side}</div>}
      <main className="min-w-0 flex-1 p-5 sm:p-8 lg:p-10">
        {storageError && <p role="alert" className="mb-5 rounded-2xl bg-[#f6d9d3] px-5 py-3 text-sm text-danger">{storageError}</p>}
        <p className="mb-6 rounded-2xl bg-sand px-5 py-3 text-[13px] text-bronze">Demo mode: this dashboard saves to this browser only and does not change the live store yet. It connects to the real database in the backend phase.</p>
        {children}
      </main>
    </div>
  );
}
