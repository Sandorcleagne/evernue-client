import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { categories, products } from "@/lib/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPaths = ["", "/products", "/categories"];
  return [
    ...staticPaths.map((p) => ({ url: `${SITE.url}${p}`, lastModified: now })),
    ...categories.map((c) => ({ url: `${SITE.url}/categories/${c.slug}`, lastModified: now })),
    ...products.map((p) => ({ url: `${SITE.url}/products/${p.slug}`, lastModified: new Date(p.createdAt) })),
  ];
}
