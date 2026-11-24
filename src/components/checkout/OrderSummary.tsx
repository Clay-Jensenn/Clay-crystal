"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import type { BagItem } from "@/lib/order";
import { formatPrice } from "@/lib/utils";

/** Right-hand summary card shared by the bag and checkout pages. */
export default function OrderSummary({
  items,
  subtotal,
  onRequest,
  showItems,
  children,
}: {
  items: BagItem[];
  subtotal: number;
  onRequest: number;
  showItems?: boolean;
  children?: ReactNode;
}) {
  // Everything priced on request: show that instead of a misleading "Rs. 0".
  const total = subtotal === 0 && onRequest > 0 ? "On request" : formatPrice(subtotal);
  return (
    <aside aria-labelledby="summary-heading" className="rounded-[1.75rem] bg-cream-deep/80 p-6 ring-1 ring-brown/10 sm:p-8">
      <h2 id="summary-heading" className="font-serif text-2xl text-ink">Order summary</h2>

      {showItems && (
        <ul className="mt-6 space-y-4 border-b border-brown/10 pb-6">
          {items.map(({ product, quantity }) => (
            <li key={product.id} className="flex items-center gap-3">
              <span className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-beige">
                <Image src={product.image.src} alt="" fill sizes="56px" className="object-cover" />
                <span className="absolute -top-0 -right-0 grid size-5 place-items-center rounded-bl-lg bg-brown text-[0.65rem] font-bold text-cream">{quantity}</span>
              </span>
              <span className="min-w-0 flex-1 truncate text-sm text-ink">{product.name}</span>
              <span className="text-sm text-ink-soft tabular-nums">{product.price === null ? "On request" : formatPrice(product.price * quantity)}</span>
            </li>
          ))}
        </ul>
      )}

      <dl className="mt-6 space-y-3 text-sm">
        <div className="flex justify-between">
          <dt className="text-ink-soft">Subtotal (listed prices)</dt>
          <dd className="font-semibold text-ink tabular-nums">{total}</dd>
        </div>
        {onRequest > 0 && (
          <div className="flex justify-between">
            <dt className="text-ink-soft">Priced on request</dt>
            <dd className="text-ink">
              {onRequest} {onRequest === 1 ? "piece" : "pieces"}
            </dd>
          </div>
        )}
        <div className="flex justify-between">
          <dt className="text-ink-soft">Delivery</dt>
          <dd className="text-ink">Confirmed over DM</dd>
        </div>
      </dl>
      <div className="mt-5 flex items-baseline justify-between border-t border-brown/15 pt-5">
        <span className="text-sm font-bold tracking-[0.14em] text-ink-soft uppercase">Estimated total</span>
        <span className="font-serif text-3xl text-ink tabular-nums">{total}</span>
      </div>
      {onRequest > 0 && <p className="mt-2 text-xs text-ink-soft">{subtotal > 0 && "Plus pieces priced on request. "} We&rsquo;ll send your final total over DM.</p>}
      {children}
    </aside>
  );
}
