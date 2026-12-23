import type { Metadata } from "next";
import { Suspense } from "react";
import ShopBanner from "@/components/shop-page/ShopBanner";
import ShopCatalog, { ShopCatalogFallback } from "@/components/shop-page/ShopCatalog";
import CustomOrderBanner from "@/components/shop-page/CustomOrderBanner";
import Newsletter from "@/components/home/Newsletter";
import { getStoreSnapshot } from "@/services/storefront";

export const metadata: Metadata = {
  title: "Shop Handmade Decor",
  description:
    "Shop handmade concrete trinket trays, candles, statement clocks, crochet scrunchies and paint-your-own kits from Clay & Crystal. Customisation always yes.",
  alternates: { canonical: "/shop" },
  openGraph: { title: "Shop · Clay & Crystal", url: "/shop" },
};

export default async function ShopPage() {
  const { products, site } = await getStoreSnapshot();
  const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: `Shop · ${site.name}`,
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: products.length,
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Product",
        name: p.name,
        description: p.description,
        image: p.image.src,
        ...(p.price !== null && { offers: { "@type": "Offer", price: p.price, priceCurrency: "PKR" } }),
      },
    })),
  },
  };

  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ShopBanner />
      {/* The catalogue reads filters from the URL, so it renders on the client inside Suspense. */}
      <Suspense fallback={<ShopCatalogFallback />}>
        <ShopCatalog />
      </Suspense>
      <CustomOrderBanner />
      <Newsletter />
    </main>
  );
}
