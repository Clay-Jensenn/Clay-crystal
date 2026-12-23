import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Fraunces, Manrope } from "next/font/google";
import AppShell from "@/components/providers/AppShell";
import { StoreDataProvider } from "@/components/providers/StoreData";
import { site } from "@/data/site";
import { siteUrl } from "@/lib/site-url";
import { getStoreSnapshot } from "@/services/storefront";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "opsz"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const title = `${site.name}: Handmade Concrete Decor, Candles & Workshops`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: title, template: `%s · ${site.name}` },
  description: site.description,
  keywords: ["handmade decor", "concrete trays", "trinket trays", "candles", "concrete art workshop", "Hyderabad", "Pakistan", "Clay & Crystal"],
  openGraph: {
    type: "website",
    siteName: site.name,
    title,
    description: site.description,
    locale: "en_PK",
  },
  twitter: { card: "summary_large_image", title, description: site.description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#f7ede5",
  colorScheme: "light",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const data = await getStoreSnapshot();
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable} antialiased`}>
      <body className="min-h-dvh overflow-x-clip">
        <a href="#main" className="sr-only z-[100] rounded-full bg-brown px-5 py-3 text-cream focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          Skip to content
        </a>
        <StoreDataProvider value={{ products: data.products, collections: data.collections, categoryLabel: data.categoryLabel, site: data.site, workshop: data.workshop }}>
          {/* The shell reads the path, which is unknown until request time for products added after a build. */}
          <Suspense fallback={null}>
            <AppShell>{children}</AppShell>
          </Suspense>
        </StoreDataProvider>
      </body>
    </html>
  );
}
