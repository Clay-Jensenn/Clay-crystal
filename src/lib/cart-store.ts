"use client";

import { useSyncExternalStore } from "react";
import type { CartLine } from "@/types";

/**
 * Tiny external store for the demo shopping bag, persisted to localStorage.
 * Kept framework-agnostic so a real cart API can replace it later.
 */
const STORAGE_KEY = "cc-bag-v1";
const EMPTY: CartLine[] = [];

let lines: CartLine[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) {
      lines = parsed.filter(
        (l): l is CartLine =>
          typeof l?.productId === "string" && Number.isInteger(l?.quantity) && l.quantity > 0,
      );
    }
  } catch {
    lines = EMPTY;
  }
}

function commit(next: CartLine[]) {
  lines = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable (private mode): keep in memory */
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  load();
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== STORAGE_KEY) return;
    loaded = false;
    load();
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot() {
  load();
  return lines;
}

export const MAX_QTY = 20;

export const cart = {
  add(productId: string, quantity = 1) {
    const existing = lines.find((l) => l.productId === productId);
    commit(
      existing
        ? lines.map((l) =>
            l.productId === productId ? { ...l, quantity: Math.min(MAX_QTY, l.quantity + quantity) } : l,
          )
        : [...lines, { productId, quantity: Math.min(MAX_QTY, quantity) }],
    );
  },
  setQuantity(productId: string, quantity: number) {
    if (quantity <= 0) return cart.remove(productId);
    commit(lines.map((l) => (l.productId === productId ? { ...l, quantity: Math.min(MAX_QTY, quantity) } : l)));
  },
  remove(productId: string) {
    commit(lines.filter((l) => l.productId !== productId));
  },
  clear() {
    commit(EMPTY);
  },
};

export function useCartLines() {
  return useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
}
