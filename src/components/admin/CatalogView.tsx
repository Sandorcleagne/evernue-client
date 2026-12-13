"use client";

import Link from "next/link";
import { useState } from "react";
import { useAdmin } from "@/lib/admin/store";
import { digitalSalesByProduct } from "@/lib/admin/derive";
import type { Result } from "@/lib/admin/types";
import type { ProductKind } from "@/lib/types";
import { formatINR } from "@/lib/format";
import { btn, cx, input } from "@/lib/ui";
import { Badge, Card, ConfirmButton, Flash, PageHeader, ProductThumb, Select, StatCard, Table, Toggle, td, th } from "./ui";

export function CatalogView({ kind }: { kind?: ProductKind }) {
  const { db, deleteProduct, patchProduct } = useAdmin();
  const [q, setQ] = useState(""); const [cat, setCat] = useState(""); const [state, setState] = useState("");
  const [res, setRes] = useState<Result | null>(null);
  const digital = kind === "digital";
  const sales = digitalSalesByProduct(db.orders);
  const base = digital ? "/admin/digital" : "/admin/products";
  const edit = (p: { id: string; kind: ProductKind }) => (p.kind === "digital" ? `/admin/digital/${p.id}` : `/admin/products/${p.id}`);
  const s = q.trim().toLowerCase();
  const rows = db.products.filter((p) => (!kind || p.kind === kind) && (!cat || p.categorySlug === cat) &&
    (!state || (state === "published" ? p.active : state === "draft" ? !p.active : p.kind === "physical" && p.stock <= 5)) &&
    (!s || p.name.toLowerCase().includes(s) || p.sku.toLowerCase().includes(s)));
  const cats = db.categories.filter((c) => !kind || c.kind === kind);
  const digitalList = db.products.filter((p) => p.kind === "digital");
  const revenue = [...sales.values()].reduce((a, v) => a + v.revenue, 0);
  const sold = [...sales.values()].reduce((a, v) => a + v.sold, 0);

  return (
    <>
      <PageHeader title={digital ? "Digital products" : "Products"} subtitle={digital ? "E-books and downloads. Files are stored privately and customers only get temporary links." : "Everything you sell. Unpublished products are hidden from the store."}
        actions={<Link href={`${base}/new`} className={btn.primary}>{digital ? "+ Upload e-book" : "+ Add product"}</Link>} />
      {digital && <div className="mb-6 flex flex-wrap gap-5"><StatCard label="Digital sales" value={formatINR(revenue)} /><StatCard label="E-books sold" value={String(sold)} /><StatCard label="Published" value={`${digitalList.filter((p) => p.active).length} of ${digitalList.length}`} /></div>}
      <Flash result={res} />
      <Card>
        <div className="mb-5 flex flex-wrap gap-3">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name or SKU" aria-label="Search products" className={cx(input, "max-w-xs rounded-full")} />
          <Select value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Category" className="max-w-[220px] rounded-full"><option value="">All categories</option>{cats.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}</Select>
          <Select value={state} onChange={(e) => setState(e.target.value)} aria-label="Status" className="max-w-[180px] rounded-full"><option value="">Any status</option><option value="published">Published</option><option value="draft">Draft</option>{!digital && <option value="low">Low stock</option>}</Select>
        </div>
        <Table min={digital ? 820 : 900}>
          <thead><tr>{(digital ? ["E-BOOK", "PRICE", "PUBLISHED", "SOLD", "REVENUE", "FILE", ""] : ["PRODUCT", "CATEGORY", "PRICE / MRP", "STOCK", "PUBLISHED", "FEATURED", "BEST SELLER", ""]).map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead>
          <tbody>{rows.map((p) => {
            const sale = sales.get(p.id);
            return (
              <tr key={p.id}>
                <td className={td}><div className="flex items-center gap-3"><ProductThumb p={p} /><div><b>{p.name}</b><p className="text-xs text-muted">{digital ? `${p.author ?? "No author"} · ${p.language ?? ""}` : p.sku}</p></div></div></td>
                {!digital && <td className={td}>{db.categories.find((c) => c.slug === p.categorySlug)?.name}</td>}
                <td className={td}>{formatINR(p.price)}{!digital && <span className="text-xs text-muted"> / {formatINR(p.mrp)}</span>}</td>
                {!digital && <td className={td}>{p.kind === "digital" ? "Digital" : p.stock === 0 ? <Badge tone="bad">Sold out</Badge> : p.stock <= 5 ? <Badge tone="warn">{p.stock} left</Badge> : p.stock}</td>}
                <td className={td}><Toggle checked={p.active} onChange={(v) => patchProduct(p.id, { active: v })} label={`${p.name} published`} /></td>
                {digital ? (<><td className={td}>{sale?.sold ?? 0}</td><td className={td}>{formatINR(sale?.revenue ?? 0)}</td><td className={td}><span className="text-xs">{p.file ? `${p.file.name} · ${(p.file.sizeKB / 1024).toFixed(1)} MB` : <Badge tone="bad">No file</Badge>}</span></td></>) : (<>
                  <td className={td}><Toggle checked={p.featured} onChange={(v) => patchProduct(p.id, { featured: v })} label={`${p.name} featured`} /></td>
                  <td className={td}><Toggle checked={p.bestSeller} onChange={(v) => patchProduct(p.id, { bestSeller: v })} label={`${p.name} best seller`} /></td></>)}
                <td className={cx(td, "whitespace-nowrap text-right")}>
                  <Link href={edit(p)} className={cx(btn.small, "mr-1.5 bg-forest text-white hover:bg-night")}>Edit</Link>
                  <ConfirmButton label="Delete" onConfirm={() => setRes(deleteProduct(p.id))} />
                </td>
              </tr>);
          })}</tbody>
        </Table>
        {rows.length === 0 && <p className="py-10 text-center text-muted">Nothing matches. Try clearing the filters.</p>}
      </Card>
    </>
  );
}
