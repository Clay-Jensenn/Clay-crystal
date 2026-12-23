"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Check, Minus, Plus, X } from "lucide-react";
import Overlay from "@/components/ui/Overlay";
import { InstagramIcon } from "@/components/ui/icons";
import { useShop } from "@/components/providers/ShopProvider";
import { useStoreData } from "@/components/providers/StoreData";
import { productHref } from "@/data/products";
import { formatPrice } from "@/lib/utils";

export default function ProductQuickView() {
  const { quickView: product, closeQuickView, addToBag } = useShop();
  const { categoryLabel, site } = useStoreData();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  // Reset local state whenever a different product opens.
  const productId = product?.id;
  const [shownFor, setShownFor] = useState(productId);
  if (shownFor !== productId) {
    setShownFor(productId);
    setQty(1);
    setAdded(false);
  }

  useEffect(() => {
    if (!added) return;
    const t = window.setTimeout(() => setAdded(false), 2200);
    return () => window.clearTimeout(t);
  }, [added]);

  return (
    <Overlay open={!!product} onClose={closeQuickView} label={product ? `${product.name}: quick view` : "Quick view"}>
      {product && (
        <div className="relative grid max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-[1.75rem] bg-cream shadow-2xl md:grid-cols-2 md:overflow-hidden">
          <button
            type="button"
            onClick={closeQuickView}
            className="absolute top-3 right-3 z-10 grid size-11 place-items-center rounded-full bg-cream/90 text-brown backdrop-blur transition hover:bg-white"
            aria-label="Close quick view"
          >
            <X className="size-5" aria-hidden />
          </button>

          <div className="relative aspect-[4/5] bg-beige md:aspect-auto md:min-h-[34rem]">
            <Image src={product.image.src} alt={product.image.alt} fill sizes="(min-width: 768px) 448px, 100vw" className="object-cover" />
          </div>

          <div className="flex flex-col p-6 sm:p-9 md:max-h-[calc(100dvh-2rem)] md:overflow-y-auto">
            <p className="eyebrow">{categoryLabel[product.category]}</p>
            <h2 className="mt-3 font-serif text-3xl leading-tight font-light text-ink sm:text-4xl">{product.name}</h2>
            <p className="mt-3 text-xl font-semibold text-brown">{formatPrice(product.price)}</p>
            <p className="mt-5 leading-relaxed text-ink-soft">{product.description}</p>

            <ul className="mt-6 space-y-2.5 border-t border-brown/15 pt-6 text-sm text-ink-soft">
              {product.details.map((d) => (
                <li key={d} className="flex items-start gap-2.5">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-peach" aria-hidden />
                  {d}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex items-center gap-3">
              <div className="flex h-12 items-center rounded-full border border-brown/25" role="group" aria-label="Quantity">
                <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid size-12 place-items-center text-brown disabled:opacity-40" disabled={qty <= 1} aria-label="Decrease quantity">
                  <Minus className="size-4" aria-hidden />
                </button>
                <output className="w-6 text-center font-semibold tabular-nums" aria-live="polite">{qty}</output>
                <button type="button" onClick={() => setQty((q) => Math.min(20, q + 1))} className="grid size-12 place-items-center text-brown" aria-label="Increase quantity">
                  <Plus className="size-4" aria-hidden />
                </button>
              </div>
              <button
                type="button"
                data-autofocus
                onClick={() => {
                  addToBag(product.id, qty);
                  setAdded(true);
                }}
                className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-brown font-semibold text-cream transition hover:bg-ink"
              >
                {added ? (
                  <>
                    <Check className="size-4" aria-hidden /> Added to bag
                  </>
                ) : (
                  "Add to Bag"
                )}
              </button>
            </div>

            <a
              href={site.instagram.dm}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-full border border-brown/20 py-3 text-sm font-semibold text-brown transition hover:border-brown"
            >
              <InstagramIcon className="size-4" /> Ask about colours & customisation
            </a>

            <Link
              href={productHref(product)}
              onClick={closeQuickView}
              className="group mt-5 inline-flex items-center gap-2 self-start text-sm font-semibold text-brown underline-offset-[6px] hover:underline"
            >
              View full details <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>

            {product.isDemoListing && (
              <p className="mt-6 rounded-2xl bg-beige/70 p-4 text-xs leading-relaxed text-ink-soft">
                Preview listing based on Clay &amp; Crystal&rsquo;s Instagram. Pricing and availability are confirmed over DM.
              </p>
            )}
          </div>
        </div>
      )}
    </Overlay>
  );
}
