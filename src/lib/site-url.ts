/**
 * Absolute base URL for canonical, Open Graph and sitemap links.
 * NEXT_PUBLIC_SITE_URL wins (set it once a custom domain exists); on Vercel it falls back to
 * the project's production domain, which Vercel provides automatically.
 */
export function siteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}
