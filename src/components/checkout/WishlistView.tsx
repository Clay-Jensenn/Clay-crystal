"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, ShoppingBag } from "lucide-react";
import ProductCard from "@/components/shop/ProductCard";
import { useShop } from "@/components/providers/ShopProvider";
import { useWishlist, wishlist } from "@/lib/wishlist-store";
import { useStoreData } from "@/components/providers/StoreData";

export default function WishlistView() {
  const ids = useWishlist();
  const { products } = useStoreData();
  const { addToBag } = useShop();
  const items = ids.flatMap((id) => products.find((product) => product.id === id) ?? []);

  return (
    <div className="mx-auto max-w-7xl px-5 pt-10 pb-24 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 border-b border-brown/10 pb-8 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-serif text-5xl font-light tracking-[-0.02em] text-ink sm:text-6xl">
            Saved <em className="text-terracotta">pieces</em>
          </h1>
          <p className="mt-3 text-ink-soft" aria-live="polite">
            {items.length === 0 ? "Tap the heart on any piece to save it here." : `${items.length} ${items.length === 1 ? "piece" : "pieces"} you love.`}
          </p>
        </div>
        {items.length > 0 && (
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => items.forEach((p) => addToBag(p.id))}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brown px-6 font-semibold text-cream transition hover:bg-ink"
            >
              <ShoppingBag className="size-4" aria-hidden /> Add all to bag
            </button>
            <button type="button" onClick={() => wishlist.clear()} className="inline-flex min-h-12 items-center rounded-full border border-brown/25 px-6 font-semibold text-brown transition hover:border-brown">
              Clear
            </button>
          </div>
        )}
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center py-24 text-center">
          <motion.span
            initial={{ scale: 0.8 }}
            animate={{ scale: [0.8, 1.08, 1] }}
            transition={{ duration: 0.8 }}
            className="grid size-24 place-items-center rounded-full bg-blush/60 text-terracotta"
          >
            <Heart className="size-10" aria-hidden />
          </motion.span>
          <p className="mt-6 font-serif text-3xl text-ink">Nothing saved yet</p>
          <p className="mt-2 max-w-sm text-ink-soft">Keep a little list of the pieces you love, then add them to your bag whenever you&rsquo;re ready.</p>
          <Link href="/shop" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-brown px-7 font-semibold text-cream transition hover:bg-ink">
            Find something you love
          </Link>
        </div>
      ) : (
        <motion.div layout className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence>
            {items.map((p, i) => (
              <motion.div key={p.id} layout exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.3 }}>
                <ProductCard product={p} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
