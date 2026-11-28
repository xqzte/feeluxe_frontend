# FeeLuxe Frontend

React storefront + admin dashboard for FeeLuxe, built with Vite (no heavy UI framework, so the brand system stays fully custom).

## Quick start

```bash
npm install
npm run dev
```

Runs at `http://localhost:5173` and proxies `/api` and `/media` requests to the backend at `http://localhost:8080` (see `vite.config.js`) — so start the backend first.

## Brand system

Colors, type, and the signature "stitch-line" divider all live in `src/styles/theme.css` as CSS custom properties. The burgundy (`--burgundy-900: #4a0616`) is the exact color sampled from the FeeLuxe logo file, so everything stays visually consistent with the brand mark.

To swap the logo later: replace `src/assets/logo.png` and `public/favicon.png` with the new files (same filenames) — every place the logo appears (`src/components/Logo.jsx`) picks it up automatically.

## Structure

```
src/
  api/           one file per backend domain (auth, products, orders, payments, promotions, categories, media)
                 - client.js handles JWT storage + automatic refresh-on-401
  context/       AuthContext (session), CartContext (client-side bag, persisted to localStorage)
  components/    shared UI: Button, ProductCard, Logo, layouts, route guards
  pages/storefront/   Home, Shop, ProductDetail, Cart, Checkout, CheckoutConfirm, Login, Register, MyOrders
  pages/admin/        AdminOrders (landing - orders needing attention), AdminProducts, AdminProductForm,
                       AdminCategories, AdminPromotions
```

## Checkout flow

1. Customer adds items to cart (stored in `localStorage`, no login required to browse/add).
2. At checkout, they must be logged in - `Checkout.jsx` calls `POST /api/orders` then `POST /api/payments/initiate`, and redirects to the returned Paystack `authorizationUrl`.
3. Paystack redirects back to `/checkout/confirm?reference=...` (this matches `STOREFRONT_URL/checkout/confirm` configured in the backend's `application.yml`), which calls `GET /api/payments/verify/{reference}` to confirm server-to-server before showing success.
4. Paystack's webhook (`POST /api/payments/webhook/paystack`) is the authoritative confirmation and works independently of whether the customer's browser makes it back to the confirmation page.

## What's still to build

- Admin analytics/revenue view
- Search-as-you-type on the storefront
- Order status change emails triggered from the frontend/backend
- A dedicated `GET /api/catalog/products/admin/{id}` endpoint (the edit form currently fetches the full admin list and filters client-side - fine at small catalog sizes, worth adding a real endpoint if the catalog grows large)
