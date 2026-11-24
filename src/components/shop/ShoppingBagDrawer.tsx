"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import Overlay from "@/components/ui/Overlay";
import { InstagramIcon } from "@/components/ui/icons";
import { useShop } from "@/components/providers/ShopProvider";
import { cart, useCartLines } from "@/lib/cart-store";
import { getProduct } from "@/data/products";
import { site } from "@/data/site";
import { formatPrice } from "@/lib/utils";

export default function ShoppingBagDrawer() {
  const { bagOpen, closeBag } = useShop();
  const lines = useCartLines();

  const items = lines.flatMap((l) => {
    const product = getProduct(l.productId);
    return product ? [{ ...l, product }] : [];
  });
  const count = items.reduce((n, i) => n + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + (i.product.price ?? 0) * i.quantity, 0);
  const onRequest = items.filter((i) => i.product.price === null).length;

  return (
    <Overlay open={bagOpen} onClose={closeBag} label="Shopping bag" variant="right">
      <div className="flex h-full flex-col bg-cream shadow-2xl">
        <header className="flex items-center justify-between border-b border-brown/15 px-6 py-5">
          <h2 className="font-serif text-2xl text-ink">
            Your bag <span className="text-base text-ink-soft">({count})</span>
          </h2>
          <button type="button" onClick={closeBag} className="grid size-11 place-items-center rounded-full text-brown transition hover:bg-beige" aria-label="Close bag" data-autofocus>
            <X className="size-5" aria-hidden />
          </button>
        </header>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div className="grid size-20 place-items-center rounded-full bg-beige text-brown">
              <ShoppingBag className="size-8" aria-hidden />
            </div>
            <p className="mt-6 font-serif text-2xl text-ink">Your bag is empty</p>
            <p className="mt-2 text-sm text-ink-soft">Little pieces of art are waiting for you.</p>
            <Link href="/shop" onClick={closeBag} className="mt-7 rounded-full bg-brown px-7 py-3 text-sm font-semibold text-cream transition hover:bg-ink">
              Browse creations
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-brown/10 overflow-y-auto px-6">
              <AnimatePresence initial={false}>
                {items.map(({ product, quantity }) => (
                  <motion.li
                    key={product.id}
                    layout
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 24, height: 0, paddingTop: 0, paddingBottom: 0 }}
                    transition={{ duration: 0.35 }}
                    className="flex gap-4 overflow-hidden py-5"
                  >
                    <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-beige">
                      <Image src={product.image.src} alt="" fill sizes="80px" className="object-cover" />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-serif text-lg leading-snug text-ink">{product.name}</p>
                        <button
                          type="button"
                          onClick={() => cart.remove(product.id)}
                          className="-mt-1 -mr-2 grid size-9 shrink-0 place-items-center rounded-full text-ink-soft transition hover:bg-beige hover:text-brown"
                          aria-label={`Remove ${product.name}`}
                        >
                          <X className="size-4" aria-hidden />
                        </button>
                      </div>
                      <p className="text-sm text-ink-soft">{formatPrice(product.price)}</p>
                      <div className="mt-auto flex items-center justify-between pt-3">
                        <div className="flex h-9 items-center rounded-full border border-brown/20" role="group" aria-label={`Quantity of ${product.name}`}>
                          <button type="button" onClick={() => cart.setQuantity(product.id, quantity - 1)} className="grid size-9 place-items-center text-brown" aria-label="Decrease quantity">
                            <Minus className="size-3.5" aria-hidden />
                          </button>
                          <span className="w-5 text-center text-sm font-semibold tabular-nums">{quantity}</span>
                          <button type="button" onClick={() => cart.setQuantity(product.id, quantity + 1)} className="grid size-9 place-items-center text-brown" aria-label="Increase quantity">
                            <Plus className="size-3.5" aria-hidden />
                          </button>
                        </div>
                        {product.price !== null && (
                          <p className="text-sm font-semibold text-ink tabular-nums">{formatPrice(product.price * quantity)}</p>
                        )}
                      </div>
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>

            <footer className="border-t border-brown/15 bg-cream-deep/60 px-6 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-semibold tracking-wide text-ink-soft uppercase">Subtotal</span>
                <span className="font-serif text-2xl text-ink tabular-nums">{formatPrice(subtotal)}</span>
              </div>
              {onRequest > 0 && (
                <p className="mt-1.5 text-xs text-ink-soft">
                  + {onRequest} {onRequest === 1 ? "piece" : "pieces"} priced on request
                </p>
              )}
              <button
                type="button"
                disabled
                className="mt-5 h-12 w-full cursor-not-allowed rounded-full bg-brown/50 font-semibold text-cream"
                aria-describedby="checkout-note"
              >
                Checkout coming soon
              </button>
              <a
                href={site.instagram.dm}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-full border border-brown/30 font-semibold text-brown transition hover:bg-brown hover:text-cream"
              >
                <InstagramIcon className="size-4" /> Order via Instagram DM
              </a>
              <p id="checkout-note" className="mt-3 text-center text-xs text-ink-soft">
                Online checkout is on its way. For now, orders are taken over DM.
              </p>
            </footer>
          </>
        )}
      </div>
    </Overlay>
  );
}
