import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { ShopProvider } from "@/components/providers/ShopProvider";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { site } from "@/data/site";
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

/**
 * Absolute base URL for canonical and Open Graph links.
 * NEXT_PUBLIC_SITE_URL wins (set it once a custom domain exists); on Vercel it falls back to
 * the project's production domain, which Vercel provides automatically.
 */
function siteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}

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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable} antialiased`}>
      <body className="min-h-dvh overflow-x-clip">
        <a href="#main" className="sr-only z-[100] rounded-full bg-brown px-5 py-3 text-cream focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          Skip to content
        </a>
        <ShopProvider>
          <AnnouncementBar messages={site.announcements} />
          <Header />
          {children}
          <Footer />
        </ShopProvider>
      </body>
    </html>
  );
}
