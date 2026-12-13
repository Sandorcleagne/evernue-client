import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AccountShell } from "@/components/account/AccountShell";
import { DownloadButton } from "@/components/account/AccountClient";
import { find, getSampleOrder, orderTotal, sampleOrders, statusCls } from "@/lib/sample-account";
import { SITE } from "@/lib/site";
import { formatINR } from "@/lib/format";
import { btn, cx } from "@/lib/ui";

type Props = { params: Promise<{ id: string }> };
export const metadata: Metadata = { title: "Order details", robots: { index: false } };
export function generateStaticParams() { return sampleOrders.map((o) => ({ id: o.id })); }

const STEPS = ["Order placed", "Packed", "Shipped", "Out for delivery", "Delivered"];
const reached = { Processing: 2, Shipped: 3, Delivered: 5, Cancelled: 1, "Ready to download": 5 } as const;

export default async function OrderDetailPage({ params }: Props) {
  const { id } = await params;
  const o = getSampleOrder(id);
  if (!o) notFound();
  const total = orderTotal(o);
  const physical = o.items.reduce((s, i) => s + ((find(i.productId)?.kind === "physical") ? (find(i.productId)!.price * i.qty) : 0), 0);
  const shipping = physical === 0 || physical >= SITE.freeShippingMin ? 0 : SITE.flatShipping;
  const box = "rounded-3xl border border-line bg-white p-7";
  return (
    <AccountShell active="My orders" title={`Order ${o.id}`} subtitle={`Placed on ${o.placedOn}`}>
      <div className="grid gap-6">
        {o.type !== "Digital" && (
          <section className={box}>
            <div className="mb-5 flex items-center justify-between"><h2 className="text-2xl">Status</h2><span className={cx("rounded-full px-2.5 py-1 text-xs font-semibold", statusCls[o.status])}>{o.status}</span></div>
            <ol className="grid gap-4">
              {STEPS.map((s, i) => (
                <li key={s} className="flex gap-3.5"><span className={cx("mt-0.5 size-5 flex-none rounded-full", i < reached[o.status] ? "bg-forest" : "bg-line")} />
                  <div><b>{s}</b>{s === "Shipped" && o.courier && <p className="text-[13px] text-muted">Courier: {o.courier} · Tracking no.: {o.trackingNo}</p>}</div></li>
              ))}
            </ol>
            <Link href="/track-order" className={cx(btn.small, "mt-5 bg-forest text-white hover:bg-night")}>Track order</Link>
          </section>
        )}
        <section className={box}>
          <h2 className="mb-5 text-2xl">Items</h2>
          <ul className="grid gap-4">
            {o.items.map((i) => { const p = find(i.productId); if (!p) return null; return (
              <li key={p.id + (i.variant ?? "")} className="flex flex-wrap items-center gap-4">
                <div className="min-w-[200px] flex-1"><Link href={`/products/${p.slug}`} className="font-semibold hover:text-forest">{p.name} × {i.qty}</Link><p className="text-[13px] text-muted">{i.variant ?? (p.kind === "digital" ? "Digital · PDF" : "")}</p></div>
                {p.kind === "digital" && <DownloadButton />}
                <b>{formatINR(p.price * i.qty)}</b>
              </li>); })}
          </ul>
        </section>
        <div className="flex flex-wrap gap-6">
          {o.type !== "Digital" && <section className={cx(box, "flex-1 basis-72")}><h2 className="mb-3 text-xl">Delivery address</h2><p className="leading-relaxed text-ink/80">[FULL NAME]<br />[HOUSE NO., STREET, AREA]<br />[CITY, STATE] [PIN CODE]</p></section>}
          <section className={cx(box, "flex-1 basis-72")}>
            <h2 className="mb-4 text-xl">Payment</h2>
            <dl className="grid gap-2.5 text-[15px]">
              <div className="flex justify-between"><dt>Subtotal</dt><dd className="font-bold">{formatINR(total)}</dd></div>
              <div className="flex justify-between"><dt>Shipping</dt><dd className="font-bold">{shipping === 0 ? "Free" : formatINR(shipping)}</dd></div>
              <div className="flex justify-between"><dt>Method</dt><dd className="font-bold">[PAYMENT METHOD]</dd></div>
              <div className="flex justify-between text-lg"><dt className="font-bold">Total</dt><dd className="font-bold">{formatINR(total + shipping)}</dd></div>
            </dl>
          </section>
        </div>
      </div>
    </AccountShell>
  );
}
