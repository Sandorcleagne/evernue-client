"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { NAV } from "@/lib/site";
import { btn, cx } from "@/lib/ui";
import { useCart } from "@/components/cart/CartProvider";

export function Header() {
  const pathname = usePathname();
  const { count, hydrated } = useCart();
  const [open, setOpen] = useState(false);
  const iconLink = "flex items-center gap-1.5 text-sm font-medium hover:text-forest";

  return (
    <div className="sticky top-0 z-30 px-3 pt-3 sm:px-6">
      <header className="mx-auto max-w-[1280px] rounded-3xl border border-line bg-cream/95 shadow-[0_8px_24px_rgba(7,64,42,.08)] backdrop-blur lg:rounded-full">
        <div className="flex h-[68px] items-center gap-2 px-3 sm:gap-4 sm:px-4 lg:gap-7 lg:pl-6 lg:pr-3">
          <button className="grid size-10 flex-none place-items-center lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
          <Link href="/" className="min-w-0 flex-none" aria-label="Evernue home">
            <Image src="/evernue-logo.png" alt="Evernue" width={1335} height={385} className="h-8 w-auto sm:h-11" priority />
          </Link>
          <nav className="hidden flex-1 items-center gap-7 lg:flex" aria-label="Main">
            {NAV.map((n) => {
              const active = pathname === n.href || pathname.startsWith(n.href + "/");
              return (
                <Link key={n.href} href={n.href} className={cx("border-b-2 py-1 text-[15px] font-medium hover:text-forest", active ? "border-gold font-bold text-forest" : "border-transparent")}>
                  {n.label}
                </Link>
              );
            })}
          </nav>
          <div className="ml-auto flex items-center gap-3 lg:ml-0 lg:gap-5">
            <Link href="/products" className="hidden size-11 place-items-center sm:grid lg:size-auto" aria-label="Search products"><Search size={20} /></Link>
            <Link href="/login" className={cx(iconLink, "hidden sm:flex")}><User size={20} /> Account</Link>
            <Link href="/wishlist" className={cx(iconLink, "hidden sm:flex")}><Heart size={20} /> Wishlist</Link>
            <Link href="/cart" className={cx(btn.primary, "min-h-11 gap-2 px-3 sm:px-5")} aria-label={`Cart, ${hydrated ? count : 0} items`}>
              <ShoppingBag size={20} />
              <span className="hidden sm:inline">Cart</span>
              <span className="rounded-full bg-gold px-2 py-0.5 text-xs font-bold text-night">{hydrated ? count : 0}</span>
            </Link>
          </div>
        </div>
        {open && (
          <nav className="grid gap-1 border-t border-line p-3 lg:hidden" aria-label="Mobile">
            <form action="/products" method="get" role="search" className="mb-2 flex gap-2">
              <input name="q" placeholder="Search products" aria-label="Search products" className="min-w-0 flex-1 rounded-full border border-line bg-white px-4 py-2.5 text-[15px]" />
              <button type="submit" className="grid size-11 flex-none cursor-pointer place-items-center rounded-full bg-forest text-white" aria-label="Search"><Search size={18} /></button>
            </form>
            {[...NAV, { label: "Account", href: "/login" }, { label: "Wishlist", href: "/wishlist" }].map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="flex min-h-11 items-center rounded-xl px-3 font-medium hover:bg-sand">{n.label}</Link>
            ))}
          </nav>
        )}
      </header>
    </div>
  );
}
