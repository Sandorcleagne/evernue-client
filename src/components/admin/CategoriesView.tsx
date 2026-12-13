"use client";

import { useState } from "react";
import { useAdmin } from "@/lib/admin/store";
import { slugify } from "@/lib/admin/util";
import type { Result } from "@/lib/admin/types";
import type { ArtKey, Category, Tone } from "@/lib/types";
import { btn, cx, input } from "@/lib/ui";
import { Card, ConfirmButton, Flash, Label, PageHeader, Select, Table, TextArea, td, th } from "./ui";

const ARTS: ArtKey[] = ["lunchbox", "bottle", "spoons", "earrings", "bracelet", "organiser", "vase", "socks", "gift", "notebook", "ebook"];
const TONES: Tone[] = ["sand", "parchment", "honey", "white", "cream"];
const blank = (): Category => ({ slug: "", name: "", description: "", kind: "physical", art: "gift", tone: "sand" });

export function CategoriesView() {
  const { db, saveCategory, deleteCategory } = useAdmin();
  const [draft, setDraft] = useState<Category>(blank());
  const [original, setOriginal] = useState<string | undefined>();
  const [slugTouched, setSlugTouched] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [res, setRes] = useState<Result | null>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const slug = draft.slug || slugify(draft.name); const errs: string[] = [];
    if (!draft.name.trim()) errs.push("Enter a category name.");
    if (!slug) errs.push("The URL slug cannot be empty.");
    setErrors(errs); if (errs.length) return;
    const r = saveCategory({ ...draft, slug, name: draft.name.trim() }, original); setRes(r);
    if (r.ok) { setDraft(blank()); setOriginal(undefined); setSlugTouched(false); }
  };

  return (
    <>
      <PageHeader title="Categories" subtitle="Groups that products belong to. The slug becomes the web address, for example /categories/home-living." />
      <Flash result={res} />
      <div className="flex flex-wrap items-start gap-6">
        <Card className="flex-[2] basis-[460px]">
          <Table min={520}>
            <thead><tr>{["CATEGORY", "SLUG", "TYPE", "PRODUCTS", ""].map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead>
            <tbody>{db.categories.map((c) => (
              <tr key={c.slug}><td className={cx(td, "font-bold")}>{c.name}</td><td className={td}>{c.slug}</td><td className={td}>{c.kind === "digital" ? "Digital" : "Physical"}</td><td className={td}>{db.products.filter((p) => p.categorySlug === c.slug).length}</td>
                <td className={cx(td, "whitespace-nowrap text-right")}>
                  <button type="button" onClick={() => { setDraft(c); setOriginal(c.slug); setSlugTouched(true); setErrors([]); }} className={cx(btn.small, "mr-1.5 bg-forest text-white hover:bg-night")}>Edit</button>
                  <ConfirmButton label="Delete" onConfirm={() => setRes(deleteCategory(c.slug))} />
                </td></tr>))}</tbody>
          </Table>
        </Card>
        <Card className="flex-1 basis-[320px]">
          <h2 className="mb-4 text-2xl">{original ? "Edit category" : "Add category"}</h2>
          <form onSubmit={submit} className="grid gap-4" noValidate>
            {errors.length > 0 && <ul role="alert" className="rounded-xl bg-[#f6d9d3] p-3 text-[13px] text-danger">{errors.map((e) => <li key={e}>{e}</li>)}</ul>}
            <Label text="Name"><input className={input} value={draft.name} onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value, slug: slugTouched ? d.slug : slugify(e.target.value) }))} /></Label>
            <Label text="URL slug"><input className={input} value={draft.slug} onChange={(e) => { setSlugTouched(true); setDraft((d) => ({ ...d, slug: slugify(e.target.value) })); }} /></Label>
            <Label text="Description"><TextArea rows={3} value={draft.description} onChange={(e) => setDraft((d) => ({ ...d, description: e.target.value }))} /></Label>
            <Label text="Type"><Select value={draft.kind} onChange={(e) => setDraft((d) => ({ ...d, kind: e.target.value as Category["kind"] }))}><option value="physical">Physical products</option><option value="digital">Digital products</option></Select></Label>
            <Label text="Placeholder illustration"><Select value={draft.art} onChange={(e) => setDraft((d) => ({ ...d, art: e.target.value as ArtKey }))}>{ARTS.map((a) => <option key={a}>{a}</option>)}</Select></Label>
            <Label text="Tile colour"><Select value={draft.tone} onChange={(e) => setDraft((d) => ({ ...d, tone: e.target.value as Tone }))}>{TONES.map((t) => <option key={t}>{t}</option>)}</Select></Label>
            <button type="submit" className={cx(btn.primary, "w-full")}>{original ? "Save category" : "Add category"}</button>
            {original && <button type="button" onClick={() => { setDraft(blank()); setOriginal(undefined); setSlugTouched(false); }} className="text-sm font-semibold text-forest">Cancel editing</button>}
          </form>
        </Card>
      </div>
    </>
  );
}
