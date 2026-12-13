// SAMPLE DATA. This module is the only place the storefront reads products from.
// In the backend phase, replace these functions with calls to the Express/MongoDB API;
// the signatures (async, filter object in, typed result out) are designed to stay the same.
import type { Category, Product, VariantGroup } from "./types";

export const categories: Category[] = [
  { slug: "kitchen-dining", name: "Kitchen & Dining", description: "Tiffins, bottles and everyday kitchen tools.", kind: "physical", art: "lunchbox", tone: "sand" },
  { slug: "fashion-jewellery", name: "Fashion & Jewellery", description: "Earrings, bracelets and small style pieces.", kind: "physical", art: "earrings", tone: "parchment" },
  { slug: "home-living", name: "Home & Living", description: "Decor and organisers that keep home tidy.", kind: "physical", art: "organiser", tone: "honey" },
  { slug: "everyday-essentials", name: "Everyday Essentials", description: "Socks and basics you reach for every day.", kind: "physical", art: "socks", tone: "white" },
  { slug: "gifts-accessories", name: "Gifts & Accessories", description: "Cute, giftable finds for any occasion.", kind: "physical", art: "gift", tone: "parchment" },
  { slug: "digital-ebooks", name: "Digital E-books", description: "Instant-download PDFs. No shipping needed.", kind: "digital", art: "ebook", tone: "sand" },
];

const colour = (...opts: [string, string][]): VariantGroup => ({
  name: "Colour",
  options: opts.map(([label, swatch]) => ({ label, swatch })),
});
const FOREST = "#07402A", GOLD = "#D9A850", CREAM = "#FCF6EA";

const base = { variants: [] as VariantGroup[], featured: false, bestSeller: false };

export const products: Product[] = [
  { ...base, id: "p01", slug: "steel-insulated-lunch-box", name: "Steel Insulated Lunch Box", kind: "physical", categorySlug: "kitchen-dining", sku: "EV-KD-001", price: 399, mrp: 499, stock: 42, art: "lunchbox", tone: "sand", featured: true, bestSeller: true, createdAt: "2026-11-10",
    shortDescription: "Keeps food warm for hours, with a leak-proof lid.",
    description: "A stainless steel lunch box with an insulated body and a tight, leak-proof lid. It carries dal, rice or sabzi to school, college or the office without spills, and it is easy to wash by hand.",
    specs: [{ name: "Material", value: "Stainless steel" }, { name: "Capacity", value: "600 ml / 900 ml" }, { name: "Care", value: "Hand wash" }],
    variants: [colour(["Forest green", FOREST], ["Gold", GOLD], ["Cream", CREAM]), { name: "Size", options: [{ label: "600 ml" }, { label: "900 ml" }] }] },
  { ...base, id: "p02", slug: "steel-water-bottle", name: "Steel Water Bottle", kind: "physical", categorySlug: "kitchen-dining", sku: "EV-KD-002", price: 349, mrp: 449, stock: 25, art: "bottle", tone: "parchment", bestSeller: true, createdAt: "2026-10-28",
    shortDescription: "A sturdy bottle for school, gym and travel.",
    description: "A single-wall steel bottle with a screw cap and a wide mouth for easy filling and cleaning. Light enough for a daily bag.",
    specs: [{ name: "Material", value: "Stainless steel" }, { name: "Capacity", value: "750 ml" }],
    variants: [colour(["Gold", GOLD], ["Forest green", FOREST])] },
  { ...base, id: "p03", slug: "kitchen-spoon-set", name: "Kitchen Spoon Set of 3", kind: "physical", categorySlug: "kitchen-dining", sku: "EV-KD-003", price: 249, mrp: 329, stock: 60, art: "spoons", tone: "white", createdAt: "2026-11-15",
    shortDescription: "Three everyday serving and cooking spoons.",
    description: "A set of three long-handled spoons for stirring, serving and cooking. Smooth finish, comfortable grip.",
    specs: [{ name: "Pieces", value: "3" }, { name: "Material", value: "Stainless steel" }] },
  { ...base, id: "p04", slug: "pearl-drop-earrings", name: "Pearl Drop Earrings", kind: "physical", categorySlug: "fashion-jewellery", sku: "EV-FJ-001", price: 249, mrp: 349, stock: 18, art: "earrings", tone: "parchment", featured: true, createdAt: "2026-11-18",
    shortDescription: "Light, elegant drops for daily or festive wear.",
    description: "Gold-tone drop earrings with a faux pearl finish. Lightweight enough to wear all day, and smart enough for a celebration.",
    specs: [{ name: "Type", value: "Artificial jewellery" }, { name: "Finish", value: "Gold tone" }, { name: "Closure", value: "Push back" }] },
  { ...base, id: "p05", slug: "layered-bracelet", name: "Layered Charm Bracelet", kind: "physical", categorySlug: "fashion-jewellery", sku: "EV-FJ-002", price: 199, mrp: 299, stock: 30, art: "bracelet", tone: "honey", bestSeller: true, createdAt: "2026-10-20",
    shortDescription: "A stackable bracelet with small bead accents.",
    description: "A delicate bracelet with a gold-tone chain and bead accents. Wear it alone or stack it with a watch.",
    specs: [{ name: "Type", value: "Artificial jewellery" }, { name: "Adjustable", value: "Yes" }] },
  { ...base, id: "p06", slug: "hoop-earrings-set", name: "Hoop Earrings, Set of 3 Pairs", kind: "physical", categorySlug: "fashion-jewellery", sku: "EV-FJ-003", price: 299, mrp: 399, stock: 14, art: "earrings", tone: "sand", createdAt: "2026-09-30",
    shortDescription: "Three pairs in different sizes.",
    description: "Three pairs of lightweight hoops in small, medium and large sizes, so one purchase covers every outfit.",
    specs: [{ name: "Pairs", value: "3" }, { name: "Finish", value: "Gold tone" }] },
  { ...base, id: "p07", slug: "foldable-storage-organiser", name: "Foldable Storage Organiser", kind: "physical", categorySlug: "home-living", sku: "EV-HL-001", price: 299, mrp: 399, stock: 4, art: "organiser", tone: "honey", bestSeller: true, createdAt: "2026-11-05",
    shortDescription: "Folds flat when you are not using it.",
    description: "A sturdy fabric organiser for wardrobes, shelves and under-bed storage. It folds flat, so it takes no room when empty.",
    specs: [{ name: "Material", value: "Fabric with reinforced frame" }, { name: "Foldable", value: "Yes" }] },
  { ...base, id: "p08", slug: "ceramic-flower-vase", name: "Ceramic Flower Vase", kind: "physical", categorySlug: "home-living", sku: "EV-HL-002", price: 449, mrp: 599, stock: 12, art: "vase", tone: "parchment", featured: true, createdAt: "2026-11-19",
    shortDescription: "A small vase that lifts any shelf or table.",
    description: "A compact ceramic vase with a smooth glaze. Works with fresh flowers, dried stems or on its own.",
    specs: [{ name: "Material", value: "Ceramic" }, { name: "Height", value: "18 cm" }] },
  { ...base, id: "p09", slug: "desk-organiser", name: "Desk Organiser Tray", kind: "physical", categorySlug: "home-living", sku: "EV-HL-003", price: 349, mrp: 449, stock: 22, art: "organiser", tone: "sand", createdAt: "2026-09-12",
    shortDescription: "Three compartments for pens, notes and cables.",
    description: "A tidy tray for desks and study tables with separate compartments for stationery, notes and small accessories.",
    specs: [{ name: "Compartments", value: "3" }] },
  { ...base, id: "p10", slug: "cotton-crew-socks-pack-of-3", name: "Cotton Crew Socks, Pack of 3", kind: "physical", categorySlug: "everyday-essentials", sku: "EV-EE-001", price: 179, mrp: 249, stock: 4, art: "socks", tone: "white", bestSeller: true, createdAt: "2026-11-02",
    shortDescription: "Soft cotton socks for every day.",
    description: "Three pairs of breathable cotton-blend crew socks with a comfortable, stretchy cuff.",
    specs: [{ name: "Pack", value: "3 pairs" }, { name: "Material", value: "Cotton blend" }] },
  { ...base, id: "p11", slug: "ankle-socks-pack-of-5", name: "Ankle Socks, Pack of 5", kind: "physical", categorySlug: "everyday-essentials", sku: "EV-EE-002", price: 229, mrp: 299, stock: 40, art: "socks", tone: "parchment", createdAt: "2026-10-08",
    shortDescription: "Low-cut socks for shoes and sneakers.",
    description: "Five pairs of low-cut ankle socks that stay put inside shoes and sneakers.",
    specs: [{ name: "Pack", value: "5 pairs" }, { name: "Material", value: "Cotton blend" }] },
  { ...base, id: "p12", slug: "sports-socks-pack-of-3", name: "Sports Socks, Pack of 3", kind: "physical", categorySlug: "everyday-essentials", sku: "EV-EE-003", price: 199, mrp: 279, stock: 0, art: "socks", tone: "honey", createdAt: "2026-08-22",
    shortDescription: "Cushioned socks for running and the gym.",
    description: "Cushioned sports socks with a snug fit for workouts and long walks.",
    specs: [{ name: "Pack", value: "3 pairs" }] },
  { ...base, id: "p13", slug: "gift-box-set", name: "Gift Box Set", kind: "physical", categorySlug: "gifts-accessories", sku: "EV-GA-001", price: 549, mrp: 699, stock: 15, art: "gift", tone: "parchment", featured: true, createdAt: "2026-11-12",
    shortDescription: "A ready-to-give box with a ribbon.",
    description: "A neatly packed gift box with a ribbon, ready to give for birthdays, festivals and thank-yous.",
    specs: [{ name: "Packaging", value: "Gift box with ribbon" }] },
  { ...base, id: "p14", slug: "pocket-notebook-set", name: "Pocket Notebook Set", kind: "physical", categorySlug: "gifts-accessories", sku: "EV-GA-002", price: 249, mrp: 329, stock: 35, art: "notebook", tone: "sand", createdAt: "2026-11-20",
    shortDescription: "Two small notebooks with a bookmark.",
    description: "Two pocket-size notebooks with a ribbon bookmark, good for lists, ideas and travel notes.",
    specs: [{ name: "Pieces", value: "2" }, { name: "Size", value: "A6" }] },
  { ...base, id: "p15", slug: "mini-gift-hamper", name: "Mini Gift Hamper", kind: "physical", categorySlug: "gifts-accessories", sku: "EV-GA-003", price: 799, mrp: 999, stock: 8, art: "gift", tone: "honey", createdAt: "2026-10-15",
    shortDescription: "A bigger box for bigger occasions.",
    description: "A larger gift hamper with room for several small items, packed with care.",
    specs: [{ name: "Packaging", value: "Hamper box" }] },
  // Digital products. Titles are sample placeholders; real e-books are added from the admin dashboard.
  { ...base, id: "d01", slug: "sample-ebook-one", name: "Sample E-book One", kind: "digital", categorySlug: "digital-ebooks", sku: "EV-DG-001", price: 199, mrp: 299, stock: 9999, art: "ebook", tone: "sand", featured: true, bestSeller: true, createdAt: "2026-11-17", author: "Evernue Author", language: "English", pages: 60,
    shortDescription: "Instant PDF download.",
    description: "This is a sample e-book listing. Add your real title, cover and PDF from the admin dashboard. After payment is verified, the buyer finds it in My Digital Library.",
    specs: [{ name: "Format", value: "PDF" }, { name: "Pages", value: "60" }, { name: "Delivery", value: "Instant, after payment" }] },
  { ...base, id: "d02", slug: "sample-ebook-two", name: "Sample E-book Two", kind: "digital", categorySlug: "digital-ebooks", sku: "EV-DG-002", price: 149, mrp: 199, stock: 9999, art: "ebook", tone: "parchment", createdAt: "2026-11-01", author: "Evernue Author", language: "Hindi", pages: 48,
    shortDescription: "Instant PDF download.",
    description: "Another sample e-book listing, here in Hindi, to show how language is displayed.",
    specs: [{ name: "Format", value: "PDF" }, { name: "Pages", value: "48" }] },
  { ...base, id: "d03", slug: "sample-ebook-three", name: "Sample E-book Three", kind: "digital", categorySlug: "digital-ebooks", sku: "EV-DG-003", price: 249, mrp: 349, stock: 9999, art: "ebook", tone: "honey", createdAt: "2026-09-25", author: "Evernue Author", language: "English", pages: 80,
    shortDescription: "Instant PDF download.",
    description: "A third sample e-book listing to show a fuller shelf.",
    specs: [{ name: "Format", value: "PDF" }, { name: "Pages", value: "80" }] },
];

export type SortKey = "newest" | "bestsellers" | "price-asc" | "price-desc";
export interface ProductFilters {
  q?: string; category?: string; kind?: "physical" | "digital"; min?: number; max?: number;
  sort?: SortKey; page?: number; pageSize?: number; featured?: boolean;
}
export interface ProductPage { items: Product[]; total: number; page: number; pageCount: number }

export async function getCategories() { return categories; }
export async function getCategory(slug: string) { return categories.find((c) => c.slug === slug) ?? null; }
export async function getProduct(slug: string) { return products.find((p) => p.slug === slug) ?? null; }
export async function getAllProductSlugs() { return products.map((p) => p.slug); }

export async function getProducts(f: ProductFilters = {}): Promise<ProductPage> {
  const q = f.q?.trim().toLowerCase();
  let list = products.filter((p) =>
    (!q || p.name.toLowerCase().includes(q) || p.shortDescription.toLowerCase().includes(q)) &&
    (!f.category || p.categorySlug === f.category) &&
    (!f.kind || p.kind === f.kind) &&
    (f.min === undefined || p.price >= f.min) &&
    (f.max === undefined || p.price <= f.max) &&
    (!f.featured || p.featured));
  const sort = f.sort ?? "newest";
  list = [...list].sort((a, b) =>
    sort === "price-asc" ? a.price - b.price :
    sort === "price-desc" ? b.price - a.price :
    sort === "bestsellers" ? Number(b.bestSeller) - Number(a.bestSeller) || b.createdAt.localeCompare(a.createdAt) :
    b.createdAt.localeCompare(a.createdAt));
  const pageSize = f.pageSize ?? 9;
  const pageCount = Math.max(1, Math.ceil(list.length / pageSize));
  const page = Math.min(Math.max(1, f.page ?? 1), pageCount);
  return { items: list.slice((page - 1) * pageSize, page * pageSize), total: list.length, page, pageCount };
}

export async function getNewArrivals(n = 4) {
  return (await getProducts({ kind: "physical", sort: "newest", pageSize: n })).items;
}
export async function getRelated(p: Product, n = 4) {
  return products.filter((x) => x.categorySlug === p.categorySlug && x.id !== p.id).slice(0, n);
}
