# Evernue storefront (Next.js 16, React 19, TypeScript, Tailwind CSS 4)

## Run it
```bash
npm install
cp .env.example .env.local
npm run dev      # http://localhost:3000
npm run build && npm start
```

## What works now (Phase 2, part 1)
- Homepage: announcement bar, sticky header with live cart count, hero, category bento, new arrivals, digital shelf, trust section, footer.
- Shop page `/products`: server-rendered search, type (physical / e-book), category, price range, sorting, pagination. All filters live in the URL.
- Category pages `/categories` and `/categories/[slug]`, with per-page metadata.
- Product page `/products/[slug]`: variants, quantity, stock states, Add to Cart, Buy Now, specifications beside the selectors, "View more" description, related products, JSON-LD `Product` data, canonical URL.
- Cart `/cart`: add, remove, change quantity, saved in the browser across refreshes, shipping charged on physical items only, mixed carts.
- Checkout `/checkout`: validated form, address hidden for digital-only carts, COD blocked when an e-book is in the cart.
- `sitemap.xml`, `robots.txt`, metadata, 404 page.

- Accounts area: sign in / create account, forgot password, profile, saved addresses, order history and order details, My Digital Library, Track Order. These pages are built and validated, but sign-in is not connected, so they show a clear "not connected" message and the account pages show sample data under a "Preview" banner.
- Wishlist `/wishlist`: works now. Heart buttons on product cards and pages, saved in the browser.
- Info pages: About, Contact, FAQs (with FAQ structured data), Shipping, Return & Refund, Privacy, Terms.

## Fill in your business details once
`src/content/business.ts` holds your support email, phone, address, return window, refund time, delivery time and so on. Policies, FAQs and Contact read from it. Anything still in [BRACKETS] is shown on the site until you fill it in. The policies are general starting drafts, not legal advice; have them reviewed.

## CRM / admin dashboard (`/admin`)
Open `/admin/login`, press Continue (development mode, no password is checked yet).
- Dashboard: sales, orders, products, customers, 7-day revenue chart, items needing attention, recent orders.
- Products and Digital products: add, edit, delete, publish or unpublish, images, variants, specifications, stock, featured and best-seller flags, PDF attachment for e-books, digital sales per e-book.
- Categories, Orders (status flow, courier and tracking, cancel with stock returned, refund), Customers (order history), Coupons (percentage or fixed, minimum order, expiry, usage limit).
- It saves to this browser only (local storage) and does not change the live storefront yet. `docs/BACKEND-MAP.md` shows which API endpoint each action becomes, in the order we will build them.

## Not working yet (needs later phases)
- Order placement, real totals, coupons, stock checks, payments (Razorpay), emails: backend phase. The checkout button says so and never fakes a payment.
- Real sign-in, saving profile or address changes, order tracking, contact-form delivery and secure PDF downloads: all go through `src/lib/auth-client.ts`, which returns "not connected" today. The backend phase replaces that one file.
- Product photos: placeholder illustrations (`src/components/art/ProductArt.tsx`) are used until Cloudinary photos exist. The sample catalog is `src/lib/catalog.ts`.
- Cart prices are display only. The server will recalculate everything.
- Newsletter signup and customer reviews are not built yet; they need the backend and real reviews.

## Where to change business rules
`src/lib/site.ts`: free-shipping threshold (₹499) and flat shipping (₹49, please confirm).
