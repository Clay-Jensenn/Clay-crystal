"use client";

import { useCartLines } from "@/lib/cart-store";
import { useStoreData } from "@/components/providers/StoreData";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types";

export interface BagItem {
  product: Product;
  quantity: number;
}

/** Bag lines joined with their products, plus totals. Prices on request count as 0 in the subtotal. */
export function useBag() {
  const lines = useCartLines();
  const { products } = useStoreData();
  const items: BagItem[] = lines.flatMap((l) => {
    const product = products.find((item) => item.id === l.productId);
    return product ? [{ product, quantity: l.quantity }] : [];
  });
  return {
    items,
    count: items.reduce((n, i) => n + i.quantity, 0),
    subtotal: items.reduce((sum, i) => sum + (i.product.price ?? 0) * i.quantity, 0),
    onRequest: items.filter((i) => i.product.price === null).length,
  };
}

export interface OrderDetails {
  name: string;
  phone: string;
  email: string;
  city: string;
  address: string;
  notes: string;
}

/** Plain-text order summary the customer pastes into an Instagram DM. */
export function orderMessage(reference: string, items: BagItem[], subtotal: number, d: OrderDetails) {
  const lines = items.map(
    (i) => `• ${i.product.name} × ${i.quantity}: ${i.product.price === null ? "price on request" : formatPrice(i.product.price * i.quantity)}`,
  );
  return [
    `Hi Clay & Crystal! I'd like to place an order (ref ${reference}).`,
    "",
    ...lines,
    "",
    ...(subtotal > 0 ? [`Subtotal of listed prices: ${formatPrice(subtotal)}`, ""] : []),
    `Name: ${d.name}`,
    `Phone: ${d.phone}`,
    d.email ? `Email: ${d.email}` : null,
    `City: ${d.city}`,
    `Address: ${d.address}`,
    d.notes ? `Notes / customisation: ${d.notes}` : null,
  ]
    .filter((l): l is string => l !== null)
    .join("\n");
}
