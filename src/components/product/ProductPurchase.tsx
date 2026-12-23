"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Minus, Plus, ShoppingBag } from "lucide-react";
import { useShop } from "@/components/providers/ShopProvider";
import WishlistButton from "@/components/shop/WishlistButton";
import { InstagramIcon } from "@/components/ui/icons";
import { MAX_QTY } from "@/lib/cart-store";
import { useStoreData } from "@/components/providers/StoreData";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types";

/** Quantity, add-to-bag, save and DM actions, plus a sticky bar once the main button scrolls away. */
export default function ProductPurchase({ product }: { product: Product }) {
  const { site } = useStoreData();
  const { addToBag, openBag } = useShop();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [showSticky, setShowSticky] = useState(false);
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!added) return;
    const t = window.setTimeout(() => setAdded(false), 2400);
    return () => window.clearTimeout(t);
  }, [added]);

  useEffect(() => {
    const el = mainRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setShowSticky(!entry.isIntersecting && entry.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const add = () => {
    addToBag(product.id, qty);
    setAdded(true);
  };

  return (
    <>
      <div ref={mainRef} className="mt-8 space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex h-12 items-center rounded-full border border-brown/25" role="group" aria-label="Quantity">
            <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1} className="grid size-12 place-items-center text-brown disabled:opacity-40" aria-label="Decrease quantity">
              <Minus className="size-4" aria-hidden />
            </button>
            <output className="w-7 text-center font-semibold tabular-nums" aria-live="polite">{qty}</output>
            <button type="button" onClick={() => setQty((q) => Math.min(MAX_QTY, q + 1))} disabled={qty >= MAX_QTY} className="grid size-12 place-items-center text-brown disabled:opacity-40" aria-label="Increase quantity">
              <Plus className="size-4" aria-hidden />
            </button>
          </div>
          <button
            type="button"
            onClick={add}
            className="flex h-12 min-w-[12rem] flex-1 items-center justify-center gap-2 rounded-full bg-brown font-semibold text-cream shadow-[0_10px_30px_-12px_rgba(117,67,47,.65)] transition hover:bg-ink active:scale-[0.98]"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={String(added)} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="flex items-center gap-2">
                {added ? <Check className="size-4" aria-hidden /> : <ShoppingBag className="size-4" aria-hidden />}
                {added ? "Added to bag" : "Add to Bag"}
              </motion.span>
            </AnimatePresence>
          </button>
          <WishlistButton productId={product.id} name={product.name} withLabel />
        </div>
        {added && (
          <button type="button" onClick={openBag} className="text-sm font-semibold text-terracotta underline-offset-4 hover:underline">
            View your bag →
          </button>
        )}
        <a
          href={site.instagram.dm}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 items-center justify-center gap-2 rounded-full border border-brown/20 text-sm font-semibold text-brown transition hover:border-brown hover:bg-blush/30"
        >
          <InstagramIcon className="size-4" /> Customise this piece on Instagram
        </a>
      </div>

      {/* Sticky add bar */}
      <AnimatePresence>
        {showSticky && (
          <motion.div
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            exit={{ y: "110%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 z-30 border-t border-brown/10 bg-cream/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-12px_30px_-20px_rgba(74,43,31,.5)] backdrop-blur-xl"
          >
            <div className="mx-auto flex max-w-7xl items-center gap-4">
              <span className="relative hidden size-12 shrink-0 overflow-hidden rounded-xl bg-beige sm:block">
                <Image src={product.image.src} alt="" fill sizes="48px" className="object-cover" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-serif text-lg text-ink">{product.name}</span>
                <span className="text-sm text-ink-soft">{formatPrice(product.price)}</span>
              </span>
              <button type="button" onClick={add} className="flex h-11 shrink-0 items-center gap-2 rounded-full bg-brown px-6 text-sm font-semibold text-cream transition hover:bg-ink">
                {added ? <Check className="size-4" aria-hidden /> : <ShoppingBag className="size-4" aria-hidden />}
                {added ? "Added" : "Add to Bag"}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
