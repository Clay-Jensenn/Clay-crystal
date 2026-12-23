# Clay & Crystal: E-commerce Website

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Structure

```
src/
  app/                 layout (fonts, metadata), page (homepage), icons & OG image
  components/
    layout/            AnnouncementBar, Header (sticky + mobile menu), Footer, Logo
    home/              Hero, Marquee, CollectionSection, FeaturedProducts, BrandStory,
                       WorkshopSection, InstagramGallery, BrandValues, Newsletter
    shop/              ProductCard, ProductQuickView, ShoppingBagDrawer, SearchDialog, AddedToast
    providers/         ShopProvider (bag / search / quick-view UI state)
    ui/                Overlay (accessible modal), Reveal, Button, SectionHeading, icons
  data/                site.ts, products.ts, collections.ts, workshops.ts, gallery.ts
  lib/                 cart-store.ts (localStorage bag), utils.ts
  types/               shared types
public/images/         brand/, products/, workshops/, gallery/
```

Content is edited in the admin panel. `src/data/*` holds the starting content, used by the seed script and
as the fallback when no database is configured.

## Pages

| Route | What it is |
|---|---|
| `/` | Homepage |
| `/shop` | Catalogue with filters, search, sort (state in the URL) |
| `/collections`, `/collections/[id]` | Collection index and one page per collection |
| `/products/[slug]` | Product page: gallery with zoom, quantity, save, related pieces, sticky add bar |
| `/cart` | Full bag page with save-for-later |
| `/checkout` | Order-request form (validated). Builds a message the customer sends on Instagram DM. No payment is taken. |
| `/wishlist` | Saved pieces (localStorage) |
| `/workshops` | Workshop details, dates, pricing, FAQ |
| `/about`, `/contact`, `/faq` | Brand story, contact options + message form, FAQ (with FAQPage JSON-LD) |
| `/shipping-returns`, `/privacy`, `/terms` | Policy pages, marked as drafts for the brand to confirm |
| 404, `sitemap.xml`, `robots.txt` | Branded not-found page and SEO files |

Bag and saved pieces live in localStorage. Order requests, contact messages and newsletter sign-ups are
saved to MongoDB, and checkout and contact also prepare a message for Instagram DM. No payment is taken.

## Admin panel (`/admin`)

1. Copy `.env.example` to `.env` and set `MONGODB_URI`, `ADMIN_EMAIL` and `ADMIN_PASSWORD`.
2. `npm run seed` loads the starting content and creates the admin account. It never overwrites records.
3. `npm run dev`, then sign in at `/admin`.

It manages products, collections, the workshop, FAQ, policies, store settings, order requests, messages
and subscribers. Change the seeded password under **Your account**.

**Images:** uploads are saved to `public/uploads` (4 MB limit). Back that folder up, or commit it. Hosts
with a read-only disk, such as Vercel, can't accept uploads: add images on your own computer, then commit
and deploy them. Or set the three `CLOUDINARY_*` variables to store images in Cloudinary instead.

**Not built:** separate staff accounts and roles.

### Shop page (`/shop`)

`src/app/shop/page.tsx` → `components/shop-page/` (ShopBanner, ShopCatalog, FilterPanel, CustomOrderBanner).
Filter/sort logic is in `src/lib/catalog.ts`, separate from the UI.

- Filters: category, colour (swatches), material, price (listed / on request), highlights (new, gold-leaf).
  Counts are faceted, so each number reflects the other active filters.
- Filters, search and sort live in the URL, so links are shareable:
  `/shop?category=trays&color=gold&sort=newest`. Homepage collection cards link here.
- Desktop: sticky sidebar. Mobile/tablet: filter drawer with a live "Show N pieces" button.
- Product colours, materials and dates (`colors`, `material`, `goldDetail`, `listedAt` in `products.ts`)
  come from the photos and post dates. Confirm them with the brand.

## Asset sources

All photos are the brand's own public Instagram posts and reels (@clayand_crystal, Oct–Nov 2026),
saved locally and resized or cropped for the web. Product images in `public/images/products/` are crops
of those photos. Reel-cover images are only 640px tall, so swap in originals when available.
The logo is the official file supplied by the client, used unaltered.

## Before launch (to confirm with the brand)

- **Prices**: only the DIY gift box has a price (Rs. 500, read from a box tag in the 5 Nov post).
  Every other product shows "Price on request" (`price: null` in `products.ts`).
- **Product names**: these are descriptive working titles, except "Iced Coffee Candle" (from its label).
  All listings are flagged `isDemoListing: true`.
- **Workshops**: pricing and details are from the 4 & 15 Nov 2026 sessions. Add new dates to
  `workshops.ts`; past dates are never shown as upcoming.
- **Contact**: email and WhatsApp are empty in `site.ts` and show as "coming soon".
- **Handle mismatch**: one Instagram caption tells people to DM `@clayandcrystal`. The real handle is `@clayand_crystal`.
- **Newsletter**: addresses are saved and can be downloaded from the admin panel. No emails are sent.
- **Checkout**: creates an order request sent over Instagram DM. Add a payment provider when ready.
- **Policies**: shipping, privacy and terms pages are drafts. Have the brand confirm them.
- Set `NEXT_PUBLIC_SITE_URL` for correct Open Graph URLs.
