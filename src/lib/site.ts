export const SITE = {
  name: "Evernue",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://evernue.in",
  tagline: "Little Things. Bigger Joy.",
  description:
    "Evernue is an online store for everyday products at honest prices: kitchen, jewellery, home, gifts and instant-download e-books, delivered across India.",
  // Business rules. Confirm these values; they will move to the backend settings later.
  freeShippingMin: 499,
  flatShipping: 49,
} as const;

export const NAV = [
  { label: "Products", href: "/products" },
  { label: "E-Books", href: "/categories/digital-ebooks" },
  { label: "Categories", href: "/categories" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
