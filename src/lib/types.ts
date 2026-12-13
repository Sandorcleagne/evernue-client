export type ProductKind = "physical" | "digital";
export type Tone = "sand" | "parchment" | "honey" | "white" | "cream";
export type ArtKey =
  | "lunchbox" | "bottle" | "spoons" | "earrings" | "bracelet" | "organiser"
  | "vase" | "socks" | "gift" | "notebook" | "ebook";

export interface VariantOption { label: string; swatch?: string }
export interface VariantGroup { name: string; options: VariantOption[] }

export interface Category {
  slug: string;
  name: string;
  description: string;
  kind: ProductKind;
  art: ArtKey;
  tone: Tone;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  kind: ProductKind;
  categorySlug: string;
  sku: string;
  price: number; // selling price in INR
  mrp: number;
  stock: number;
  art: ArtKey; // placeholder illustration until real photos are uploaded
  tone: Tone;
  shortDescription: string;
  description: string;
  specs: { name: string; value: string }[];
  variants: VariantGroup[];
  featured: boolean;
  bestSeller: boolean;
  createdAt: string;
  // digital only
  author?: string;
  language?: string;
  pages?: number;
}

export interface CartLine {
  key: string;
  productId: string;
  slug: string;
  name: string;
  price: number;
  mrp: number;
  kind: ProductKind;
  art: ArtKey;
  tone: Tone;
  variantLabel?: string;
  qty: number;
  maxQty: number;
}
