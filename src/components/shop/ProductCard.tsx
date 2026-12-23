"use client";

import Image from "next/image";
import Link from "next/link";
import { Eye, Plus } from "lucide-react";
import { motion } from "framer-motion";
import { useShop } from "@/components/providers/ShopProvider";
import { useStoreData } from "@/components/providers/StoreData";
import { productHref } from "@/data/products";
import WishlistButton from "./WishlistButton";
import { cn, formatPrice } from "@/lib/utils";
import type { Product } from "@/types";

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { addToBag, openQuickView } = useShop();
  const { categoryLabel } = useStoreData();

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.7, delay: (index % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col"
    >
      <div className="relative overflow-hidden rounded-[1.35rem] bg-beige">
        <Link href={productHref(product)} className="block aspect-[4/5] w-full" tabIndex={-1} aria-hidden>
          <Image
            src={product.image.src}
            alt={product.image.alt}
            fill
            sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 46vw"
            className="object-cover transition-transform duration-[1.1s] ease-soft group-hover:scale-[1.06]"
          />
        </Link>

        <WishlistButton productId={product.id} name={product.name} className="absolute top-3 right-3" />

        {product.badge && (
          <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-cream/90 px-3 py-1 text-[0.68rem] font-bold tracking-[0.14em] text-brown uppercase backdrop-blur">
            {product.badge}
          </span>
        )}

        {/* Desktop hover actions */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 hidden translate-y-3 gap-2 opacity-0 transition-all duration-500 ease-soft group-focus-within:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 md:flex">
          <button
            type="button"
            onClick={() => addToBag(product.id)}
            className="flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-brown text-sm font-semibold text-cream transition-colors hover:bg-ink"
          >
            <Plus className="size-4" aria-hidden /> Add to Bag
          </button>
          <button
            type="button"
            onClick={() => openQuickView(product.id)}
            className="grid size-11 place-items-center rounded-full bg-cream text-brown transition-colors hover:bg-white"
            aria-label={`Quick view: ${product.name}`}
          >
            <Eye className="size-[1.1rem]" aria-hidden />
          </button>
        </div>
      </div>

      <div className="mt-4 flex items-start justify-between gap-3 px-1">
        <div className="min-w-0">
          <p className="text-[0.7rem] font-bold tracking-[0.16em] text-terracotta uppercase">{categoryLabel[product.category]}</p>
          <h3 className="mt-1.5 font-serif text-lg leading-snug text-ink sm:text-xl">
            <Link href={productHref(product)} className="hover:text-terracotta">
              {product.name}
            </Link>
          </h3>
          <p className={cn("mt-1 text-sm", product.price === null ? "text-ink-soft italic" : "font-semibold text-ink")}>
            {formatPrice(product.price)}
          </p>
        </div>
        {/* Touch devices: always-visible add button */}
        <button
          type="button"
          onClick={() => addToBag(product.id)}
          className="mt-1 grid size-11 shrink-0 place-items-center rounded-full border border-brown/25 text-brown transition-colors hover:bg-brown hover:text-cream md:hidden"
          aria-label={`Add ${product.name} to bag`}
        >
          <Plus className="size-4" aria-hidden />
        </button>
      </div>
    </motion.article>
  );
}
