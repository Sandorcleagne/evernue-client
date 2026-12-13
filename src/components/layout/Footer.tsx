import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/site";

const company = [["About Evernue", "/about"], ["Contact Us", "/contact"], ["FAQs", "/faqs"], ["Track Order", "/track-order"]];
const policies = [["Shipping Policy", "/shipping-policy"], ["Return & Refund Policy", "/return-refund-policy"], ["Privacy Policy", "/privacy-policy"], ["Terms & Conditions", "/terms-and-conditions"]];

export function Footer() {
  const col = "grid content-start gap-2 text-sm";
  return (
    <footer className="mt-24 bg-night text-[#d9dfd3]">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="grid content-start gap-3 text-sm">
          <Image src="/evernue-logo.png" alt="Evernue" width={1335} height={385} className="h-14 w-auto rounded-xl" />
          <p>{SITE.tagline}</p>
          <p>evernue.in</p>
        </div>
        <div className={col}><b className="text-white">Company</b>{company.map(([l, h]) => <Link key={h} href={h} className="hover:text-white">{l}</Link>)}</div>
        <div className={col}><b className="text-white">Policies</b>{policies.map(([l, h]) => <Link key={h} href={h} className="hover:text-white">{l}</Link>)}</div>
        <div className={col}><b className="text-white">Follow</b><span>Instagram</span><span>Facebook</span><span>YouTube</span></div>
      </div>
      <div className="border-t border-white/10 px-6 py-5 text-center text-xs">© {new Date().getFullYear()} Evernue. All rights reserved.</div>
    </footer>
  );
}
