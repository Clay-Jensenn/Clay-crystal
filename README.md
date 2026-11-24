# Clay & Crystal: Homepage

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

Content lives in `src/data/*`, so future Collection and Product pages can reuse it.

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
- **Newsletter**: frontend only. Connect an email provider in `Newsletter.tsx`.
- **Checkout**: disabled. Orders are taken by Instagram DM.
- Set `NEXT_PUBLIC_SITE_URL` for correct Open Graph URLs.
