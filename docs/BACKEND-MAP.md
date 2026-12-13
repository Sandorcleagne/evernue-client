# Backend map: what each CRM action becomes

The CRM runs on an in-browser store (`src/lib/admin/store.tsx`). Every function in it is one future
API endpoint. When we build the backend together, we replace each function body with a `fetch()` call
and the screens do not change. This table is also our learning plan, in the order we will build it.

| CRM action (store.tsx) | Future endpoint | The real backend concept it teaches |
|---|---|---|
| admin login (`AdminShell`, `/admin/login`) | `POST /api/auth/login`, `POST /api/auth/logout` | Password hashing (bcrypt/argon2), sessions vs JWT, httpOnly cookies, login rate limiting |
| route guard in `AdminShell` | middleware `requireAuth`, `requireRole("admin")` | Authentication vs authorisation, protecting every admin route on the server, not just in the UI |
| `saveProduct` | `POST /api/admin/products`, `PUT /api/admin/products/:id` | Mongoose schemas, validation (zod), unique indexes (slug, SKU), error handling middleware |
| `deleteProduct` (blocked if ordered) | `DELETE /api/admin/products/:id` | Referential integrity, soft delete (archive) vs hard delete |
| image upload in `ProductForm` | `POST /api/admin/uploads/image` | Multipart uploads, file type and size checks, Cloudinary |
| e-book PDF upload | `POST /api/admin/uploads/pdf` | Private object storage, never returning a public URL |
| `saveCategory`, `deleteCategory` | `/api/admin/categories` | Relations between collections, cascading updates (slug rename) |
| `updateOrder` | `PATCH /api/admin/orders/:id/status` | State machines (allowed transitions), audit trail, triggering emails |
| `cancelOrder` (returns stock) | `POST /api/admin/orders/:id/cancel` | MongoDB transactions: order change and stock change succeed or fail together |
| `refundOrder` | `POST /api/admin/orders/:id/refund` | Calling the Razorpay refund API, idempotency |
| `saveCoupon` | `/api/admin/coupons` | Server-side coupon validation: expiry, minimum order, usage limits, race conditions |
| dashboard numbers (`derive.ts`) | `GET /api/admin/stats` | MongoDB aggregation pipelines ($group, $match, $sort) |
| customer list and history | `GET /api/admin/customers`, `/:id` | Pagination, search, indexes, joins with `$lookup` |

## Storefront side (built after the admin API)
- Checkout button: `POST /api/orders` recalculates prices, stock, shipping and coupon on the server, creates a pending order, then creates a Razorpay order.
- Razorpay: verify the payment signature on the server, plus a webhook as a safety net, before marking an order paid.
- Digital downloads: `GET /api/downloads/:productId` checks the logged-in user bought it and payment is verified, then returns a short-lived signed link.

## Suggested build order
1. Express + TypeScript project, MongoDB connection, error handling, environment config.
2. User model and authentication (register, login, sessions, roles).
3. Category and Product models and the admin product APIs (CRUD with validation and indexes).
4. Cloudinary image upload and private PDF storage.
5. Cart-to-order flow with server-side totals, stock checks and transactions.
6. Coupons, Razorpay payment and webhook verification, order emails.
7. Admin stats with aggregation pipelines, then security hardening and deployment.
