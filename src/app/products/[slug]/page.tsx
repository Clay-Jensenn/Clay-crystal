import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Gift, Hand, Palette } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/PageHero";
import Accordion from "@/components/ui/Accordion";
import SectionHeading from "@/components/ui/SectionHeading";
import { LinkButton } from "@/components/ui/Button";
import { InstagramIcon } from "@/components/ui/icons";
import ProductGallery from "@/components/product/ProductGallery";
import ProductPurchase from "@/components/product/ProductPurchase";
import ProductCard from "@/components/shop/ProductCard";
import { relatedProducts } from "@/data/products";
import { colorOptions, materialLabel } from "@/lib/catalog";
import { getStoreSnapshot } from "@/services/storefront";
import { cn, formatPrice } from "@/lib/utils";

export async function generateStaticParams() {
  const { products } = await getStoreSnapshot();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { products } = await getStoreSnapshot();
  const product = products.find((item) => item.slug === slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: { title: product.name, description: product.description, images: [{ url: product.image.src, alt: product.image.alt }] },
  };
}

const care: Record<string, string> = {
  concrete: "Wipe with a soft, dry cloth. Keep away from standing water and avoid scrubbing painted or gilded areas.",
  wax: "Trim the wick before each burn, never leave a lit candle unattended, and keep it away from children, pets and drafts.",
  yarn: "Hand-wash gently in cool water and lay flat to dry to keep the ruffles in shape.",
};

export default function ProductPage({ params }: PageProps<"/products/[slug]">) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductContent params={params} />
    </Suspense>
  );
}

function ProductSkeleton() {
  return (
    <main id="main" className="bg-cream" aria-busy>
      <div className="mx-auto grid max-w-7xl animate-pulse gap-10 px-5 pt-16 pb-20 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        <div className="aspect-[4/5] rounded-[1.75rem] bg-beige lg:col-span-7" />
        <div className="space-y-5 lg:col-span-5">
          <div className="h-3 w-24 rounded-full bg-beige" />
          <div className="h-12 w-4/5 rounded-2xl bg-beige" />
          <div className="h-6 w-32 rounded-full bg-beige" />
          <div className="h-24 rounded-2xl bg-beige/70" />
          <div className="h-12 rounded-full bg-beige" />
        </div>
      </div>
    </main>
  );
}

async function ProductContent({ params }: { params: PageProps<"/products/[slug]">["params"] }) {
  const { slug } = await params;
  const { products, collections, categoryLabel, site } = await getStoreSnapshot();
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();

  const collection = collections.find((item) => item.id === product.category);
  const images = [product.image, ...(collection && collection.image.src !== product.image.src ? [collection.image] : [])];
  const related = relatedProducts(product, products);
  const swatches = colorOptions.filter((c) => product.colors.includes(c.id));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.image.src,
    category: categoryLabel[product.category],
    brand: { "@type": "Brand", name: site.name },
    ...(product.price !== null && {
      offers: { "@type": "Offer", price: product.price, priceCurrency: "PKR", availability: "https://schema.org/InStock" },
    }),
  };

  return (
    <main id="main" className="bg-cream">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <div className="mx-auto max-w-7xl px-5 pt-8 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Shop", href: "/shop" },
            { label: categoryLabel[product.category], href: `/collections/${product.category}` },
            { label: product.name },
          ]}
        />
      </div>

      <section aria-labelledby="product-title" className="mx-auto grid max-w-7xl gap-10 px-5 pt-8 pb-20 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:pb-28">
        <div className="lg:col-span-7">
          <div className="lg:sticky lg:top-28">
            <ProductGallery images={images} badge={product.badge} />
          </div>
        </div>

        <div className="lg:col-span-5">
          <p className="eyebrow">{categoryLabel[product.category]}</p>
          <h1 id="product-title" className="mt-3 font-serif text-[2.4rem] leading-[1.05] font-light tracking-[-0.02em] text-ink sm:text-5xl">
            {product.name}
          </h1>
          <p className={cn("mt-4 text-2xl", product.price === null ? "font-serif text-brown italic" : "font-semibold text-brown")}>
            {formatPrice(product.price)}
          </p>
          {product.price === null && <p className="mt-1 text-sm text-ink-soft">Send us a DM and we&rsquo;ll share pricing for your colours.</p>}

          <p className="mt-6 text-lg leading-relaxed text-ink-soft">{product.description}</p>

          <dl className="mt-7 grid grid-cols-2 gap-5 rounded-[1.5rem] bg-cream-deep/70 p-5 text-sm">
            <div>
              <dt className="text-[0.7rem] font-bold tracking-[0.16em] text-terracotta uppercase">Shown in</dt>
              <dd className="mt-2 flex flex-wrap gap-1.5">
                {swatches.map((c) => (
                  <span key={c.id} title={c.label} className="size-6 rounded-full ring-1 ring-brown/20" style={{ background: c.swatch }}>
                    <span className="sr-only">{c.label}</span>
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt className="text-[0.7rem] font-bold tracking-[0.16em] text-terracotta uppercase">Material</dt>
              <dd className="mt-2 text-ink">{product.material ? materialLabel[product.material] : "Ask us"}</dd>
            </div>
          </dl>

          <ProductPurchase product={product} />

          <ul className="mt-8 grid grid-cols-3 gap-3 text-center text-xs text-ink-soft">
            {[
              { icon: Hand, label: "Handmade in Hyderabad" },
              { icon: Palette, label: "Custom colours" },
              { icon: Gift, label: "Gift-worthy" },
            ].map(({ icon: Icon, label }) => (
              <li key={label} className="flex flex-col items-center gap-2 rounded-2xl border border-brown/10 px-2 py-4">
                <Icon className="size-5 text-terracotta" aria-hidden />
                {label}
              </li>
            ))}
          </ul>

          <Accordion
            className="mt-10"
            defaultOpen={0}
            items={[
              {
                title: "Details",
                content: (
                  <ul className="space-y-2">
                    {product.details.map((d) => (
                      <li key={d} className="flex gap-2.5">
                        <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-peach" aria-hidden />
                        {d}
                      </li>
                    ))}
                  </ul>
                ),
              },
              {
                title: "Customisation",
                content: "Customisation is always a yes. Tell us your colours, finish or a combination you have in mind and we'll make it yours. Every piece is handmade, so small variations are part of its charm.",
              },
              {
                title: "Care",
                content: product.material ? care[product.material] : "Handle gently and keep dry. We'll share care tips with your order.",
              },
              {
                title: "Ordering & delivery",
                content: (
                  <>
                    Add pieces to your bag and send your order request, or message us on{" "}
                    <a href={site.instagram.dm} target="_blank" rel="noopener noreferrer" className="font-semibold text-brown underline underline-offset-4">
                      Instagram
                    </a>
                    . Delivery options and timelines are confirmed with you over DM.
                  </>
                ),
              },
            ]}
          />

          {product.isDemoListing && (
            <p className="mt-6 flex gap-3 rounded-2xl bg-beige/70 p-4 text-xs leading-relaxed text-ink-soft">
              <InstagramIcon className="mt-0.5 size-4 shrink-0 text-terracotta" />
              Preview listing based on Clay &amp; Crystal&rsquo;s Instagram. Pricing and availability are confirmed over DM.
            </p>
          )}
        </div>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="border-t border-brown/10 bg-cream-deep/40 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <SectionHeading id="related-heading" eyebrow="You may also love" title={<>Pieces that <em className="text-terracotta">pair beautifully</em></>} />
              <LinkButton href="/shop" tone="outline">Shop all</LinkButton>
            </div>
            <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
