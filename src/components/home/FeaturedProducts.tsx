"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LayoutGroup, motion } from "framer-motion";
import ProductCard from "@/components/shop/ProductCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { InstagramIcon } from "@/components/ui/icons";
import { products } from "@/data/products";
import { categoryLabel } from "@/data/collections";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";
import type { CategoryId } from "@/types";

type Filter = "all" | CategoryId;

const filters: Filter[] = ["all", ...(Object.keys(categoryLabel) as CategoryId[])];

export default function FeaturedProducts() {
  const [filter, setFilter] = useState<Filter>("all");

  const visible = filter === "all" ? products.slice(0, 8) : products.filter((p) => p.category === filter);

  return (
    <section id="shop" aria-labelledby="shop-heading" className="grain bg-cream-deep py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start gap-10">
          <SectionHeading
            id="shop-heading"
            eyebrow="Featured handmade creations"
            title={
              <>
                Made by hand, <em className="text-terracotta">chosen</em> with heart
              </>
            }
            intro="Trays with gilded edges, candles that look good enough to sip, and scrunchies crocheted stitch by stitch."
          />

          <LayoutGroup id="filters">
            <div className="no-scrollbar -mx-5 flex w-[calc(100%+2.5rem)] gap-2 overflow-x-auto border-y border-brown/10 px-5 py-3 sm:-mx-6 sm:w-[calc(100%+3rem)] sm:px-6 lg:mx-0 lg:w-full lg:px-0" role="toolbar" aria-label="Filter products">
              {filters.map((f) => {
                const active = filter === f;
                return (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFilter(f)}
                    aria-pressed={active}
                    className={cn(
                      "relative h-10 shrink-0 rounded-full px-4 text-sm font-semibold transition-colors",
                      active ? "text-cream" : "text-brown hover:bg-blush/60",
                    )}
                  >
                    {active && <motion.span layoutId="filter-pill" className="absolute inset-0 -z-0 rounded-full bg-brown" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                    <span className="relative">{f === "all" ? "All" : categoryLabel[f]}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 xl:grid-cols-4">
          {visible.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center gap-4 text-center">
          <Link
            href={filter === "all" ? "/shop" : `/shop?category=${filter}`}
            className="group mb-6 inline-flex min-h-12 items-center gap-2.5 rounded-full bg-brown px-8 font-semibold text-cream shadow-[0_10px_30px_-12px_rgba(117,67,47,.65)] transition hover:bg-ink"
          >
            {filter === "all" ? `View all ${products.length} pieces` : `Shop all ${categoryLabel[filter]}`}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
          <p className="max-w-lg text-sm leading-relaxed text-ink-soft">
            Many pieces are made in small batches or to order, so prices are shared over DM. Want a different colour? Customisation is always yes.
          </p>
          <a
            href={site.instagram.dm}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-brown/30 px-7 font-semibold text-brown transition hover:bg-brown hover:text-cream"
          >
            <InstagramIcon className="size-4" /> Request a custom piece
          </a>
        </div>
      </div>
    </section>
  );
}
