"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { useStoreData } from "@/components/providers/StoreData";
import { cn } from "@/lib/utils";

/** Gallery-style spans for the desktop bento grid, in collection order. */
const MotionLink = motion.create(Link);

const layout = [
  "lg:col-span-5 lg:row-span-2",
  "lg:col-span-4",
  "lg:col-span-3",
  "lg:col-span-3",
  "lg:col-span-4",
];

export default function CollectionSection() {
  const { collections, products } = useStoreData();
  return (
    <section id="collections" aria-labelledby="collections-heading" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            id="collections-heading"
            eyebrow="Shop by collection"
            title={
              <>
                A little gallery of <em className="text-terracotta">handmade</em> things
              </>
            }
          />
          <p className="max-w-xs text-ink-soft md:pb-2 md:text-right">
            Every piece is shaped, painted and finished by hand, so no two are ever quite the same.
          </p>
        </div>

        <div className="no-scrollbar -mx-5 mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:auto-rows-[17.5rem] lg:grid-cols-12 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0">
          {collections.map((c, i) => {
            const count = products.filter((p) => p.category === c.id).length;
            return (
              <MotionLink
                key={c.id}
                href={c.href}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  "group relative block aspect-[3/4] w-[76vw] max-w-[22rem] shrink-0 snap-start overflow-hidden rounded-[1.75rem] bg-beige sm:w-[44vw] lg:aspect-auto lg:w-auto lg:max-w-none",
                  layout[i],
                )}
                aria-label={`${c.name}: ${c.tagline}. View ${count} ${count === 1 ? "piece" : "pieces"}`}
              >
                <Image
                  src={c.image.src}
                  alt={c.image.alt}
                  fill
                  sizes={i === 0 ? "(min-width: 1024px) 40vw, 76vw" : "(min-width: 1024px) 30vw, 76vw"}
                  className="object-cover transition-transform duration-[1.4s] ease-soft group-hover:scale-[1.07]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/15 to-transparent transition-opacity duration-500 group-hover:from-ink/85" />

                <span className="absolute top-5 left-5 font-serif text-sm text-cream/85 italic">0{i + 1}</span>
                <span className="absolute top-4 right-4 grid size-11 translate-y-1 place-items-center rounded-full bg-cream/90 text-brown opacity-0 backdrop-blur transition-all duration-500 ease-soft group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <ArrowUpRight className="size-5" aria-hidden />
                </span>

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className={cn("font-serif leading-tight font-light text-cream", i === 0 ? "text-3xl sm:text-4xl" : "text-2xl sm:text-[1.7rem]")}>
                    {c.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-cream/80">{c.tagline}</p>
                  <span className="mt-4 inline-flex items-center gap-2 border-b border-cream/40 pb-0.5 text-xs font-bold tracking-[0.18em] text-cream uppercase transition-colors group-hover:border-cream">
                    Explore · {count}
                  </span>
                </div>
              </MotionLink>
            );
          })}
        </div>
      </div>
    </section>
  );
}
