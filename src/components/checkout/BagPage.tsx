"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Heart, Lock, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import CheckoutSteps from "./CheckoutSteps";
import OrderSummary from "./OrderSummary";
import ProductCard from "@/components/shop/ProductCard";
import { InstagramIcon } from "@/components/ui/icons";
import { cart, MAX_QTY } from "@/lib/cart-store";
import { useBag } from "@/lib/order";
import { wishlist, useWishlist } from "@/lib/wishlist-store";
import { useStoreData } from "@/components/providers/StoreData";
import { productHref } from "@/data/products";
import { formatPrice } from "@/lib/utils";

export default function BagPage() {
  const { items, count, subtotal, onRequest } = useBag();
  const { products, categoryLabel, site } = useStoreData();
  const saved = useWishlist();
  const suggestions = products.filter((p) => !items.some((i) => i.product.id === p.id)).slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-5 pt-10 pb-24 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 border-b border-brown/10 pb-8 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-serif text-5xl font-light tracking-[-0.02em] text-ink sm:text-6xl">
            Your <em className="text-terracotta">bag</em>
          </h1>
          <p className="mt-3 text-ink-soft" aria-live="polite">
            {count === 0 ? "Nothing here yet." : `${count} ${count === 1 ? "piece" : "pieces"}, handmade and waiting for you.`}
          </p>
        </div>
        <CheckoutSteps current={0} />
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center py-20 text-center">
          <div className="grid size-24 place-items-center rounded-full bg-blush/60 text-brown">
            <ShoppingBag className="size-10" aria-hidden />
          </div>
          <p className="mt-6 font-serif text-3xl text-ink">Your bag is empty</p>
          <p className="mt-2 max-w-sm text-ink-soft">Little pieces of art are waiting. Start with a tray, a candle or a gift kit.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/shop" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brown px-7 font-semibold text-cream transition hover:bg-ink">
              Browse the shop <ArrowRight className="size-4" aria-hidden />
            </Link>
            {saved.length > 0 && (
              <Link href="/wishlist" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-brown/30 px-7 font-semibold text-brown transition hover:border-brown">
                <Heart className="size-4" aria-hidden /> Your saved pieces ({saved.length})
              </Link>
            )}
          </div>
        </div>
      ) : (
        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <section aria-label="Bag items" className="lg:col-span-7 xl:col-span-8">
            <ul className="divide-y divide-brown/10 border-b border-brown/10">
              <AnimatePresence initial={false}>
                {items.map(({ product, quantity }) => (
                  <motion.li
                    key={product.id}
                    layout
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex gap-4 overflow-hidden py-6 sm:gap-6"
                  >
                    <Link href={productHref(product)} className="relative aspect-[4/5] w-24 shrink-0 overflow-hidden rounded-2xl bg-beige sm:w-32">
                      <Image src={product.image.src} alt={product.image.alt} fill sizes="128px" className="object-cover transition-transform duration-700 hover:scale-105" />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <p className="text-[0.7rem] font-bold tracking-[0.16em] text-terracotta uppercase">{categoryLabel[product.category]}</p>
                          <Link href={productHref(product)} className="mt-1 block font-serif text-xl leading-snug text-ink hover:text-terracotta sm:text-2xl">
                            {product.name}
                          </Link>
                          <p className="mt-1 text-sm text-ink-soft">{formatPrice(product.price)}{product.price !== null && " each"}</p>
                        </div>
                        <p className="hidden font-semibold text-ink tabular-nums sm:block">
                          {product.price === null ? <span className="font-normal text-ink-soft italic">On request</span> : formatPrice(product.price * quantity)}
                        </p>
                      </div>

                      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
                        <div className="flex h-10 items-center rounded-full border border-brown/20" role="group" aria-label={`Quantity of ${product.name}`}>
                          <button type="button" onClick={() => cart.setQuantity(product.id, quantity - 1)} className="grid size-10 place-items-center text-brown" aria-label="Decrease quantity">
                            <Minus className="size-3.5" aria-hidden />
                          </button>
                          <span className="w-6 text-center text-sm font-semibold tabular-nums">{quantity}</span>
                          <button type="button" onClick={() => cart.setQuantity(product.id, quantity + 1)} disabled={quantity >= MAX_QTY} className="grid size-10 place-items-center text-brown disabled:opacity-40" aria-label="Increase quantity">
                            <Plus className="size-3.5" aria-hidden />
                          </button>
                        </div>
                        <div className="flex items-center gap-1 text-sm">
                          <button
                            type="button"
                            onClick={() => {
                              if (!saved.includes(product.id)) wishlist.toggle(product.id);
                              cart.remove(product.id);
                            }}
                            className="inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-ink-soft transition hover:bg-beige hover:text-brown"
                          >
                            <Heart className="size-4" aria-hidden /> <span className="hidden sm:inline">Save for later</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => cart.remove(product.id)}
                            className="inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-ink-soft transition hover:bg-beige hover:text-brown"
                            aria-label={`Remove ${product.name}`}
                          >
                            <Trash2 className="size-4" aria-hidden /> <span className="hidden sm:inline">Remove</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <Link href="/shop" className="text-sm font-semibold text-brown underline-offset-4 hover:underline">← Continue shopping</Link>
              <button type="button" onClick={() => cart.clear()} className="text-sm text-ink-soft underline-offset-4 hover:text-brown hover:underline">
                Clear bag
              </button>
            </div>
          </section>

          <div className="lg:col-span-5 xl:col-span-4">
            <div className="lg:sticky lg:top-28">
              <OrderSummary items={items} subtotal={subtotal} onRequest={onRequest}>
                <Link href="/checkout" className="mt-7 flex h-13 min-h-12 w-full items-center justify-center gap-2 rounded-full bg-brown font-semibold text-cream shadow-[0_10px_30px_-12px_rgba(117,67,47,.65)] transition hover:bg-ink">
                  <Lock className="size-4" aria-hidden /> Continue to checkout
                </Link>
                <a
                  href={site.instagram.dm}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-brown/30 font-semibold text-brown transition hover:bg-brown hover:text-cream"
                >
                  <InstagramIcon className="size-4" /> Ask a question first
                </a>
                <p className="mt-5 text-center text-xs leading-relaxed text-ink-soft">
                  No payment is taken on this site. Your order request is confirmed with you over Instagram DM.
                </p>
              </OrderSummary>
            </div>
          </div>
        </div>
      )}

      {suggestions.length > 0 && (
        <section aria-labelledby="suggest-heading" className="mt-24">
          <h2 id="suggest-heading" className="font-serif text-3xl font-light text-ink sm:text-4xl">
            Add a little <em className="text-terracotta">something</em>
          </h2>
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {suggestions.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
