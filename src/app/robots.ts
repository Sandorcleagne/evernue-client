import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

export default function robots(): MetadataRoute.Robots {
  if (!allowIndexing) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/account", "/cart", "/checkout"] }],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}