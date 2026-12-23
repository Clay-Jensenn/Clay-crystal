"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useShop } from "@/components/providers/ShopProvider";
import { useStoreData } from "@/components/providers/StoreData";

export default function AddedToast() {
  const { lastAdded, openBag, bagOpen, quickView } = useShop();
  const { products } = useStoreData();
  const [visibleAt, setVisibleAt] = useState<number | null>(null);

  // Show for each new add (the quick view has its own inline confirmation).
  const [seen, setSeen] = useState<number | null>(null);
  if (lastAdded && lastAdded.at !== seen) {
    setSeen(lastAdded.at);
    if (!quickView && !bagOpen) setVisibleAt(lastAdded.at);
  }

  useEffect(() => {
    if (visibleAt === null) return;
    const t = window.setTimeout(() => setVisibleAt(null), 3200);
    return () => window.clearTimeout(t);
  }, [visibleAt]);

  const product = lastAdded ? products.find((item) => item.id === lastAdded.id) : undefined;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-[70] flex justify-center px-4" role="status" aria-live="polite">
      <AnimatePresence>
        {visibleAt !== null && product && (
          <motion.div
            key={visibleAt}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-full bg-ink py-2 pr-2 pl-2 text-cream shadow-2xl"
          >
            <span className="relative size-10 shrink-0 overflow-hidden rounded-full bg-beige">
              <Image src={product.image.src} alt="" fill sizes="40px" className="object-cover" />
            </span>
            <span className="min-w-0 flex-1 truncate text-sm">
              <strong className="font-semibold">{product.name}</strong> added
            </span>
            <button
              type="button"
              onClick={() => {
                setVisibleAt(null);
                openBag();
              }}
              className="rounded-full bg-cream px-4 py-2 text-sm font-semibold text-brown transition hover:bg-white"
            >
              View bag
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
