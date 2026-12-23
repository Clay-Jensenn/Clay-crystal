import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowRight, SlidersHorizontal } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { LinkButton } from "@/components/ui/Button";
import ProductCard from "@/components/shop/ProductCard";
import CustomOrderBanner from "@/components/shop-page/CustomOrderBanner";
import { getStoreSnapshot } from "@/services/storefront";

export async function generateStaticParams() {
  const { collections } = await getStoreSnapshot();
  return collections.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: PageProps<"/collections/[id]">): Promise<Metadata> {
  const { id } = await params;
  const { collections } = await getStoreSnapshot();
  const c = collections.find((item) => item.id === id);
  if (!c) return {};
  return {
    title: c.name,
    description: c.intro,
    alternates: { canonical: `/collections/${c.id}` },
    openGraph: { title: c.name, description: c.intro, images: [{ url: c.image.src, alt: c.image.alt }] },
  };
}

export default function CollectionPage({ params }: PageProps<"/collections/[id]">) {
  return (
    <Suspense fallback={<CollectionSkeleton />}>
      <CollectionContent params={params} />
    </Suspense>
  );
}

function CollectionSkeleton() {
  return (
    <main id="main" aria-busy>
      <div className="animate-pulse bg-blush/45">
        <div className="mx-auto max-w-7xl space-y-5 px-5 pt-16 pb-20 sm:px-6 lg:px-8">
          <div className="h-3 w-40 rounded-full bg-beige" />
          <div className="h-16 w-3/5 rounded-2xl bg-beige" />
          <div className="h-5 w-2/5 rounded-full bg-beige/70" />
        </div>
      </div>
    </main>
  );
}

async function CollectionContent({ params }: { params: PageProps<"/collections/[id]">["params"] }) {
  const { id } = await params;
  const { collections, products } = await getStoreSnapshot();
  const collection = collections.find((item) => item.id === id);
  if (!collection) notFound();

  const items = products.filter((p) => p.category === collection.id);
  const others = collections.filter((c) => c.id !== collection.id);
  const [first, ...rest] = collection.name.split(" ");

  return (
    <main id="main">
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Collections", href: "/collections" }, { label: collection.name }]}
        eyebrow={collection.tagline}
        title={
          <>
            {first} <em className="text-terracotta">{rest.join(" ")}</em>
          </>
        }
        intro={collection.intro}
        image={collection.image}
      >
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href="#pieces" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brown px-7 font-semibold text-cream transition hover:bg-ink">
            View {items.length} {items.length === 1 ? "piece" : "pieces"}
          </a>
          <LinkButton href={`/shop?category=${collection.id}`} tone="outline">
            <SlidersHorizontal className="size-4" aria-hidden /> Filter in shop
          </LinkButton>
        </div>
      </PageHero>

      <section id="pieces" aria-label={`${collection.name} pieces`} className="scroll-mt-24 bg-cream py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <p className="text-sm text-ink-soft">
            Showing <strong className="text-ink">{items.length}</strong> handmade {items.length === 1 ? "piece" : "pieces"}
          </p>
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      <CustomOrderBanner />

      <section aria-labelledby="more-collections" className="bg-cream py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-6">
            <h2 id="more-collections" className="font-serif text-3xl font-light text-ink sm:text-4xl">
              Explore more <em className="text-terracotta">collections</em>
            </h2>
            <Link href="/collections" className="hidden items-center gap-2 text-sm font-semibold text-brown hover:underline sm:inline-flex">
              All collections <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <ul className="no-scrollbar -mx-5 mt-10 flex snap-x gap-4 overflow-x-auto px-5 sm:mx-0 sm:grid sm:grid-cols-2 sm:px-0 lg:grid-cols-4">
            {others.map((c) => (
              <li key={c.id} className="w-[70%] shrink-0 snap-start sm:w-auto">
                <Link href={c.href} className="group relative block aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-beige">
                  <Image src={c.image.src} alt={c.image.alt} fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 70vw" className="object-cover transition-transform duration-[1.1s] ease-soft group-hover:scale-105" />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" />
                  <span className="absolute inset-x-5 bottom-5 text-cream">
                    <span className="block font-serif text-2xl leading-tight">{c.name}</span>
                    <span className="mt-1 flex items-center gap-1.5 text-sm text-cream/80">
                      Explore <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" aria-hidden />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
