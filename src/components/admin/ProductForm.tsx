"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAdmin } from "@/lib/admin/store";
import type { AdminProduct, Result } from "@/lib/admin/types";
import { fileToSmallDataUrl, slugify } from "@/lib/admin/util";
import type { ArtKey, ProductKind, Tone } from "@/lib/types";
import { btn, cx, input } from "@/lib/ui";
import { Card, Flash, Label, PageHeader, Select, TextArea, Toggle } from "./ui";

const ARTS: ArtKey[] = ["lunchbox", "bottle", "spoons", "earrings", "bracelet", "organiser", "vase", "socks", "gift", "notebook", "ebook"];
const TONES: Tone[] = ["sand", "parchment", "honey", "white", "cream"];
const MAX_IMAGES = 5;

interface VariantDraft { name: string; options: string }

function blank(kind: ProductKind, firstCat: string): AdminProduct {
  return {
    id: `p${Date.now().toString(36)}`, slug: "", name: "", kind, categorySlug: firstCat, sku: "", price: 0, mrp: 0,
    stock: kind === "digital" ? 9999 : 0, art: kind === "digital" ? "ebook" : "gift", tone: "sand", shortDescription: "", description: "",
    specs: [], variants: [], featured: false, bestSeller: false, createdAt: new Date().toISOString().slice(0, 10),
    active: false, images: [], author: kind === "digital" ? "" : undefined, language: kind === "digital" ? "English" : undefined, pages: undefined,
  };
}

export function ProductForm({ id, kind }: { id?: string; kind: ProductKind }) {
  const router = useRouter();
  const { db, saveProduct } = useAdmin();
  const existing = id ? db.products.find((p) => p.id === id) : undefined;
  const cats = db.categories.filter((c) => c.kind === kind);
  const listHref = kind === "digital" ? "/admin/digital" : "/admin/products";
  const [p, setP] = useState<AdminProduct>(() => existing ?? blank(kind, cats[0]?.slug ?? ""));
  const [variants, setVariants] = useState<VariantDraft[]>(() => (existing?.variants ?? []).map((v) => ({ name: v.name, options: v.options.map((o) => o.label).join(", ") })));
  const [slugTouched, setSlugTouched] = useState(Boolean(existing));
  const [errors, setErrors] = useState<string[]>([]);
  const [res, setRes] = useState<Result | null>(null);
  const [busy, setBusy] = useState(false);
  const digital = kind === "digital";
  const set = <K extends keyof AdminProduct>(k: K, v: AdminProduct[K]) => setP((d) => ({ ...d, [k]: v }));

  if (id && !existing) return <><PageHeader title="Product not found" /><Link href={listHref} className="font-semibold text-forest">← Back to list</Link></>;

  const addImages = async (files: FileList | null) => {
    if (!files) return; setBusy(true); const added: string[] = []; const msgs: string[] = [];
    for (const f of Array.from(files)) {
      if (p.images.length + added.length >= MAX_IMAGES) { msgs.push(`Only ${MAX_IMAGES} images are allowed.`); break; }
      if (!f.type.startsWith("image/")) { msgs.push(`${f.name} is not an image.`); continue; }
      try { added.push(await fileToSmallDataUrl(f)); } catch (e) { msgs.push((e as Error).message); }
    }
    setP((d) => ({ ...d, images: [...d.images, ...added] })); setBusy(false);
    if (msgs.length) setRes({ ok: false, message: msgs.join(" ") });
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: string[] = [];
    if (!p.name.trim()) errs.push("Enter a name.");
    if (!p.sku.trim()) errs.push("Enter a SKU.");
    if (!p.categorySlug) errs.push("Choose a category.");
    if (!(p.price > 0)) errs.push("Selling price must be above zero.");
    if (!(p.mrp >= p.price)) errs.push("MRP cannot be lower than the selling price.");
    if (!digital && !(Number.isInteger(p.stock) && p.stock >= 0)) errs.push("Stock must be a whole number, zero or more.");
    if (digital && !p.file) errs.push("Attach the e-book PDF.");
    if (digital && !p.author?.trim()) errs.push("Enter the author.");
    if (p.active && !p.description.trim()) errs.push("Add a description before publishing.");
    setErrors(errs); if (errs.length) return;
    const clean: AdminProduct = {
      ...p, name: p.name.trim(), sku: p.sku.trim(), slug: p.slug || slugify(p.name),
      shortDescription: p.shortDescription.trim() || p.description.trim().slice(0, 90),
      specs: p.specs.filter((s) => s.name.trim() && s.value.trim()),
      variants: variants.filter((v) => v.name.trim() && v.options.trim()).map((v) => ({ name: v.name.trim(), options: v.options.split(",").map((o) => o.trim()).filter(Boolean).map((label) => ({ label })) })),
    };
    const r = saveProduct(clean); setRes(r);
    if (r.ok) router.push(listHref);
  };

  const row = "flex flex-wrap gap-3";
  return (
    <>
      <PageHeader title={existing ? `Edit ${digital ? "e-book" : "product"}` : digital ? "Upload e-book" : "Add product"} subtitle={existing ? existing.name : "New items start as drafts. Publish when ready."}
        actions={<Link href={listHref} className="text-sm font-semibold text-forest">← Back to list</Link>} />
      <Flash result={res} />
      <form onSubmit={submit} noValidate className="flex flex-wrap items-start gap-6">
        {errors.length > 0 && <ul role="alert" className="basis-full rounded-2xl bg-[#f6d9d3] p-4 text-sm text-danger">{errors.map((e) => <li key={e}>• {e}</li>)}</ul>}
        <div className="grid min-w-0 flex-[2] basis-[520px] gap-6">
          <Card>
            <h2 className="mb-4 text-2xl">Basic details</h2>
            <div className="grid gap-4">
              <Label text={digital ? "Title" : "Product name"}><input className={input} value={p.name} onChange={(e) => { set("name", e.target.value); if (!slugTouched) set("slug", slugify(e.target.value)); }} /></Label>
              <div className={row}>
                <Label text="URL slug" className="flex-1 basis-48"><input className={input} value={p.slug} onChange={(e) => { setSlugTouched(true); set("slug", slugify(e.target.value)); }} placeholder="auto-from-name" /></Label>
                <Label text="SKU" className="flex-1 basis-40"><input className={input} value={p.sku} onChange={(e) => set("sku", e.target.value)} /></Label>
              </div>
              <Label text="Category"><Select value={p.categorySlug} onChange={(e) => set("categorySlug", e.target.value)}>{cats.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}</Select></Label>
              <Label text="Short description (shown on cards)"><input className={input} value={p.shortDescription} onChange={(e) => set("shortDescription", e.target.value)} /></Label>
              <Label text="Full description"><TextArea rows={6} value={p.description} onChange={(e) => set("description", e.target.value)} /></Label>
            </div>
          </Card>

          {digital && (
            <Card>
              <h2 className="mb-4 text-2xl">E-book details</h2>
              <div className="grid gap-4">
                <div className={row}>
                  <Label text="Author" className="flex-1 basis-48"><input className={input} value={p.author ?? ""} onChange={(e) => set("author", e.target.value)} /></Label>
                  <Label text="Language" className="flex-1 basis-40"><Select value={p.language ?? "English"} onChange={(e) => set("language", e.target.value)}><option>English</option><option>Hindi</option><option>Other</option></Select></Label>
                  <Label text="Pages" className="flex-1 basis-28"><input className={input} type="number" min={1} value={p.pages ?? ""} onChange={(e) => set("pages", e.target.value ? Number(e.target.value) : undefined)} /></Label>
                </div>
                <Label text="PDF file">
                  <input type="file" accept="application/pdf" className={cx(input, "file:mr-3 file:rounded-full file:border-0 file:bg-sand file:px-4 file:py-1.5 file:font-semibold")}
                    onChange={(e) => { const f = e.target.files?.[0]; if (!f) return; if (f.type !== "application/pdf") { setRes({ ok: false, message: "Please choose a PDF file." }); return; } if (f.size > 25 * 1024 * 1024) { setRes({ ok: false, message: "PDF is larger than 25 MB." }); return; } set("file", { name: f.name, sizeKB: Math.round(f.size / 1024) }); }} />
                </Label>
                {p.file && <p className="text-sm">Attached: <b>{p.file.name}</b> ({(p.file.sizeKB / 1024).toFixed(1)} MB)</p>}
                <p className="rounded-xl bg-sand p-3 text-[13px] leading-relaxed text-bronze">Demo note: only the file name and size are kept here. In the backend phase the PDF uploads to private storage and is never given a public link. Buyers get short-lived download links after payment is verified.</p>
              </div>
            </Card>
          )}

          <Card>
            <h2 className="mb-1 text-2xl">{digital ? "Cover image" : "Images"}</h2>
            <p className="mb-4 text-[13px] text-muted">Up to {MAX_IMAGES}. The first image is the main one. Until you upload, the store shows a placeholder illustration.</p>
            <input type="file" accept="image/*" multiple disabled={busy || p.images.length >= MAX_IMAGES} onChange={(e) => { void addImages(e.target.files); e.target.value = ""; }} className={cx(input, "file:mr-3 file:rounded-full file:border-0 file:bg-sand file:px-4 file:py-1.5 file:font-semibold")} aria-label="Upload images" />
            {p.images.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-3">{p.images.map((src, i) => (
                <li key={i} className="w-28">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt={`Upload ${i + 1}`} className="mb-1.5 h-28 w-28 rounded-xl border border-line object-cover" />
                  <div className="flex flex-wrap gap-x-2 text-xs font-semibold">
                    {i > 0 && <button type="button" className="cursor-pointer text-forest" onClick={() => set("images", [src, ...p.images.filter((_, j) => j !== i)])}>Make main</button>}
                    <button type="button" className="cursor-pointer text-danger" onClick={() => set("images", p.images.filter((_, j) => j !== i))}>Remove</button>
                  </div>
                </li>))}</ul>
            )}
            <div className="mt-5 flex flex-wrap gap-3">
              <Label text="Placeholder illustration" className="flex-1 basis-40"><Select value={p.art} onChange={(e) => set("art", e.target.value as ArtKey)}>{ARTS.map((a) => <option key={a}>{a}</option>)}</Select></Label>
              <Label text="Tile colour" className="flex-1 basis-40"><Select value={p.tone} onChange={(e) => set("tone", e.target.value as Tone)}>{TONES.map((t) => <option key={t}>{t}</option>)}</Select></Label>
            </div>
          </Card>

          {!digital && (
            <Card>
              <div className="mb-3 flex items-center justify-between"><h2 className="text-2xl">Variants</h2><button type="button" onClick={() => setVariants([...variants, { name: "", options: "" }])} className={cx(btn.small, "border border-line bg-white text-forest")}>+ Add variant group</button></div>
              <p className="mb-4 text-[13px] text-muted">Example: name “Size”, options “600 ml, 900 ml”. Separate options with commas.</p>
              {variants.length === 0 && <p className="text-sm text-muted">No variants. The product is sold as one option.</p>}
              <div className="grid gap-3">{variants.map((v, i) => (
                <div key={i} className="flex flex-wrap items-end gap-3">
                  <Label text="Group name" className="flex-1 basis-32"><input className={input} value={v.name} onChange={(e) => setVariants(variants.map((x, j) => (j === i ? { ...x, name: e.target.value } : x)))} /></Label>
                  <Label text="Options" className="flex-[2] basis-52"><input className={input} value={v.options} onChange={(e) => setVariants(variants.map((x, j) => (j === i ? { ...x, options: e.target.value } : x)))} /></Label>
                  <button type="button" onClick={() => setVariants(variants.filter((_, j) => j !== i))} className="min-h-11 cursor-pointer px-2 text-sm font-semibold text-danger">Remove</button>
                </div>))}</div>
            </Card>
          )}

          <Card>
            <div className="mb-3 flex items-center justify-between"><h2 className="text-2xl">Specifications</h2><button type="button" onClick={() => set("specs", [...p.specs, { name: "", value: "" }])} className={cx(btn.small, "border border-line bg-white text-forest")}>+ Add row</button></div>
            {p.specs.length === 0 && <p className="text-sm text-muted">No specifications yet.</p>}
            <div className="grid gap-3">{p.specs.map((s, i) => (
              <div key={i} className="flex flex-wrap items-center gap-3">
                <input aria-label="Specification name" className={cx(input, "flex-1 basis-32")} placeholder="Name, e.g. Material" value={s.name} onChange={(e) => set("specs", p.specs.map((x, j) => (j === i ? { ...x, name: e.target.value } : x)))} />
                <input aria-label="Specification value" className={cx(input, "flex-1 basis-32")} placeholder="Value" value={s.value} onChange={(e) => set("specs", p.specs.map((x, j) => (j === i ? { ...x, value: e.target.value } : x)))} />
                <button type="button" onClick={() => set("specs", p.specs.filter((_, j) => j !== i))} className="min-h-11 cursor-pointer px-2 text-sm font-semibold text-danger">Remove</button>
              </div>))}</div>
          </Card>
        </div>

        <div className="grid min-w-0 flex-1 basis-[300px] gap-6 lg:sticky lg:top-8">
          <Card>
            <h2 className="mb-4 text-2xl">Pricing{digital ? "" : " and stock"}</h2>
            <div className="grid gap-4">
              <Label text="Selling price (₹)"><input className={input} type="number" min={0} value={p.price || ""} onChange={(e) => set("price", Number(e.target.value))} /></Label>
              <Label text="MRP (₹)"><input className={input} type="number" min={0} value={p.mrp || ""} onChange={(e) => set("mrp", Number(e.target.value))} /></Label>
              {p.mrp > p.price && p.price > 0 && <p className="text-[13px] text-muted">Customers see <b>{Math.round(((p.mrp - p.price) / p.mrp) * 100)}% off</b>.</p>}
              {!digital && <Label text="Stock quantity"><input className={input} type="number" min={0} value={p.stock} onChange={(e) => set("stock", Number(e.target.value))} /></Label>}
            </div>
          </Card>
          <Card>
            <h2 className="mb-4 text-2xl">Visibility</h2>
            <ul className="grid gap-4 text-[15px]">
              <li className="flex items-center justify-between gap-3">{digital ? "Published" : "Published (visible in store)"}<Toggle checked={p.active} onChange={(v) => set("active", v)} label="Published" /></li>
              <li className="flex items-center justify-between gap-3">Featured<Toggle checked={p.featured} onChange={(v) => set("featured", v)} label="Featured" /></li>
              <li className="flex items-center justify-between gap-3">Best seller<Toggle checked={p.bestSeller} onChange={(v) => set("bestSeller", v)} label="Best seller" /></li>
            </ul>
          </Card>
          <div className="grid gap-3">
            <button type="submit" disabled={busy} className={cx(btn.primary, "w-full")}>{existing ? "Save changes" : digital ? "Save e-book" : "Save product"}</button>
            <Link href={listHref} className={cx(btn.outline, "w-full")}>Cancel</Link>
          </div>
        </div>
      </form>
    </>
  );
}
