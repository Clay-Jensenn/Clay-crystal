"use client";

import { useSyncExternalStore } from "react";

/** Saved pieces ("wishlist"), persisted to localStorage like the bag. */
const STORAGE_KEY = "cc-wishlist-v1";
const EMPTY: string[] = [];

let ids: string[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]");
    ids = Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === "string") : EMPTY;
  } catch {
    ids = EMPTY;
  }
}

function commit(next: string[]) {
  ids = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable: keep in memory */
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
  return ids;
}

export const wishlist = {
  toggle(id: string) {
    commit(ids.includes(id) ? ids.filter((v) => v !== id) : [...ids, id]);
  },
  remove(id: string) {
    commit(ids.filter((v) => v !== id));
  },
  clear() {
    commit(EMPTY);
  },
};

export function useWishlist() {
  return useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
}
