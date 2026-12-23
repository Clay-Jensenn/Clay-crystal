import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { getStoreSnapshot } from "@/services/storefront";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Collections",
  description: "Trays & trinket dishes, candles, statement clocks, crochet accessories and paint-your-own kits, all handmade by Clay & Crystal.",
  alternates: { canonical: "/collections" },
};

export default async function CollectionsPage() {
  const { collections, products } = await getStoreSnapshot();
  return (
    <main id="main">
      <PageHero
        tone="cream"
        crumbs={[{ label: "Home", href: "/" }, { label: "Collections" }]}
        eyebrow="Five little worlds"
        title={
          <>
            Our <em className="text-terracotta">collections</em>
          </>
        }
        intro="From gilded concrete trays to hand-poured candles, every collection is shaped, painted and finished by hand in Hyderabad."
      />

      <section aria-label="All collections" className="bg-cream py-16 sm:py-24">
        <ul className="mx-auto max-w-7xl space-y-20 px-5 sm:space-y-28 sm:px-6 lg:px-8">
          {collections.map((c, i) => {
            const items = products.filter((p) => p.category === c.id);
            const flip = i % 2 === 1;
            return (
              <li key={c.id}>
                <Reveal className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
                  <Link
                    href={c.href}
                    className={cn("group relative block aspect-[4/5] overflow-hidden rounded-[2rem] bg-beige sm:aspect-[16/11] lg:col-span-7 lg:aspect-[5/4]", flip && "lg:order-2")}
                    aria-label={`${c.name}: view collection`}
                  >
                    <Image src={c.image.src} alt={c.image.alt} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover transition-transform duration-[1.4s] ease-soft group-hover:scale-105" />
                    <span className="absolute top-5 left-5 rounded-full bg-cream/90 px-4 py-1.5 font-serif text-sm text-brown italic backdrop-blur">
                      0{i + 1} · {items.length} {items.length === 1 ? "piece" : "pieces"}
                    </span>
                  </Link>

                  <div className={cn("lg:col-span-5", flip && "lg:order-1")}>
                    <p className="eyebrow">{c.tagline}</p>
                    <h2 className="mt-4 font-serif text-4xl leading-tight font-light text-ink sm:text-5xl">{c.name}</h2>
                    <p className="mt-5 text-lg leading-relaxed text-ink-soft">{c.intro}</p>

                    <div className="mt-7 flex -space-x-3">
                      {items.slice(0, 4).map((p) => (
                        <span key={p.id} className="relative size-14 overflow-hidden rounded-full border-[3px] border-cream bg-beige">
                          <Image src={p.image.src} alt="" fill sizes="56px" className="object-cover" />
                        </span>
                      ))}
                    </div>

                    <Link href={c.href} className="group mt-8 inline-flex min-h-12 items-center gap-2.5 rounded-full bg-brown px-7 font-semibold text-cream transition hover:bg-ink">
                      Explore collection <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                    </Link>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}
