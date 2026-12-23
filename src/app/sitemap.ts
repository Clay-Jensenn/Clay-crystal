import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";
import { getStoreSnapshot } from "@/services/storefront";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { products, collections } = await getStoreSnapshot();
  const base = siteUrl();
  const pages = ["", "/shop", "/collections", "/workshops", "/about", "/contact", "/faq", "/shipping-returns", "/privacy", "/terms"];
  return [
    ...pages.map((p) => ({ url: `${base}${p}`, priority: p === "" ? 1 : 0.7 })),
    ...collections.map((c) => ({ url: `${base}${c.href}`, priority: 0.8 })),
    ...products.map((p) => ({ url: `${base}/products/${p.slug}`, lastModified: p.listedAt, priority: 0.8 })),
  ];
}
