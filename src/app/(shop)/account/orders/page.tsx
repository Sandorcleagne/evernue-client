import type { Metadata } from "next";
import Link from "next/link";
import { AccountShell } from "@/components/account/AccountShell";
import { orderTotal, sampleOrders, statusCls } from "@/lib/sample-account";
import { formatINR } from "@/lib/format";
import { btn, cx } from "@/lib/ui";

export const metadata: Metadata = { title: "My orders", robots: { index: false } };

export default function OrdersPage() {
  return (
    <AccountShell active="My orders" title="My orders" subtitle="Track, review and re-order what you have bought.">
      <div className="overflow-x-auto rounded-3xl border border-line bg-white p-4">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead><tr className="text-xs tracking-wide text-muted">{["ORDER", "DATE", "TYPE", "STATUS", "TOTAL", ""].map((h) => <th key={h} className="px-3 pb-3 font-semibold">{h}</th>)}</tr></thead>
          <tbody>
            {sampleOrders.map((o) => (
              <tr key={o.id} className="border-t border-line">
                <td className="px-3 py-4 font-bold">{o.id}</td><td className="px-3">{o.placedOn}</td><td className="px-3">{o.type}</td>
                <td className="px-3"><span className={cx("rounded-full px-2.5 py-1 text-xs font-semibold", statusCls[o.status])}>{o.status}</span></td>
                <td className="px-3 font-semibold">{formatINR(orderTotal(o))}</td>
                <td className="px-3 text-right"><Link href={`/account/orders/${o.id}`} className={cx(btn.small, "bg-forest text-white hover:bg-night")}>View details</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AccountShell>
  );
}
