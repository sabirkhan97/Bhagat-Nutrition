# Bhagat Nutrition — React Storefront

A responsive, motion-rich storefront redesign for Bhagat Nutrition. Built with React, TypeScript, Vite, Tailwind CSS, Framer Motion and Lucide icons.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

For a production bundle:

```bash
npm run build
npm run preview
```

## What's included

- Animated first-visit loading screen inspired by the dumbbell loading reference.
- Auto-advancing hero carousel with manual controls.
- Responsive desktop mega-menu and mobile navigation.
- Light / dark / system theme selector (system is the default).
- Shop by category, brand and goal.
- Search, category/brand/price/stock filters and sorting.
- JSON-driven products, categories, brands, goals, video cards, story slides, testimonials, FAQs and store settings.
- Product detail pages with gallery thumbnails, hover zoom, flavour/size choices and recommendations.
- Product-card hover image swap and quick add.
- Shopping bag persisted in browser `localStorage` (per browser profile/device).
- Required checkout fields: full name, Indian 10-digit mobile, house/flat number, street/locality, city, state and 6-digit PIN code.
- Mock order service that logs the full structured order payload to the browser console. No payment gateway or server API is connected.
- Contact form mock logging, Gurugram map embed and WhatsApp support shortcut.
- Responsive story, video, why-us, testimonials, FAQ and footer sections. Testimonial cards are visibly marked placeholder content until approved reviews are supplied.
- Reduced-motion support and image skeleton/fallback treatment.

## Easy content editing

Edit these files instead of changing components:

| File | What to change |
| --- | --- |
| `src/data/products.json` | Product name, price, images, category ID, brand ID, tags, goals, variants and descriptions |
| `src/data/categories.json` | Product category names and slugs |
| `src/data/brands.json` | Brand list and brand display names |
| `src/data/content.json` | Hero slides, shop goals, benefits, testimonials, FAQ, video cards and story slides |
| `src/data/site.json` | Store address, map embed, WhatsApp number, email, light/dark logo paths, shipping threshold and social URL |
| `public/assets/bhagat-logo.png` and `public/assets/bhagat-logo-dark.png` | Replace the light and dark transparent logo variants while keeping the same filenames |

### Product data relationships

Each product has a stable `id`, `categoryId`, and `brandId`. Those IDs match records in `categories.json` and `brands.json`. `goalIds` match the goal IDs in `content.json`. Keep IDs stable when changing names so products continue to connect to their categories, brands and goal filters.

### Replacing image URLs

Product images are stored on each product record (`image`, `imageHover`, and `images`). The current starter catalogue includes selected product photography from the source stores and temporary remote imagery. Replace those URLs with your own Cloudinary or Google Drive delivery URLs later. For a final production site, use an image CDN that serves responsive, cacheable image variants; do not use private Google Drive sharing URLs as image sources.

### WhatsApp and contact settings

`src/data/site.json` has an example WhatsApp number (`919876543210`). Replace it with the store's confirmed WhatsApp number in international digits, without `+` or spaces, before publishing. The email is also editable there. The existing store address seeded in the configuration is the address displayed on the current Bhagat Nutrition site; verify it before launch.

### Videos

Video cards use a thumbnail plus a YouTube search URL based on the `search` field in `content.json`. Replace those search phrases with a direct public YouTube URL or an approved hosted video player when the brand's final video assets are ready.

## Cart and checkout behaviour

The bag is persisted under `bhagat-cart-v1` in `localStorage`. This is client-side storage only, not a server-side customer cart. Checkout validates delivery details in the browser and calls `src/services/orderApi.ts`. That function currently logs a `POST /api/orders (mock)` payload and returns a demo order ID. Replace it with your backend endpoint when your admin/order service is ready. Never rely on localStorage or client-side validation as the source of truth for a live order.

## Production checklist

1. Confirm phone, WhatsApp, support email, store address, map pin, policies and social URLs.
2. Replace any demo/temporary product and video imagery with approved brand assets.
3. Verify every product's current price, availability, pack size, ingredient details and claims; add only genuine, permissioned review content.
4. Connect checkout to a secure backend, server-side validation, order database and payment provider.
5. Add real returns/shipping/privacy/terms pages and analytics only after configuring the required policies and consent.
6. Deploy the built `dist/` folder through your preferred static hosting provider.

## Important note

This is a complete front-end prototype, not a live e-commerce backend. The cart is browser-local, contact and order submissions are mock actions, and no payment is collected.
