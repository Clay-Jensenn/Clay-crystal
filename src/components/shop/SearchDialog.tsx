"use client";

import Image from "next/image";
import Link from "next/link";
import { useDeferredValue, useEffect, useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import Overlay from "@/components/ui/Overlay";
import { useShop } from "@/components/providers/ShopProvider";
import { useStoreData } from "@/components/providers/StoreData";
import { formatPrice } from "@/lib/utils";

export default function SearchDialog() {
  const { searchOpen, closeSearch, openSearch, openQuickView } = useShop();
  const { products, categoryLabel, collections } = useStoreData();
  const [query, setQuery] = useState("");
  const deferred = useDeferredValue(query);
  const terms = deferred.toLowerCase().split(/\s+/).filter(Boolean);
  const results = terms.length
    ? products.filter((product) => {
        const hay = [product.name, product.description, categoryLabel[product.category], ...product.tags].join(" ").toLowerCase();
        return terms.every((term) => hay.includes(term));
      })
    : [];

  // Cmd/Ctrl + K and "/" open search.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement)?.closest("input, textarea, [contenteditable]");
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        openSearch();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openSearch]);

  const close = () => {
    closeSearch();
    setQuery("");
  };

  return (
    <Overlay open={searchOpen} onClose={close} label="Search products" variant="top" className="h-auto!">
      <div className="overflow-hidden rounded-[1.5rem] bg-cream shadow-2xl">
        <div className="flex items-center gap-3 border-b border-brown/15 px-5">
          <Search className="size-5 shrink-0 text-terracotta" aria-hidden />
          <label htmlFor="site-search" className="sr-only">Search Clay &amp; Crystal</label>
          <input
            id="site-search"
            data-autofocus
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search trays, candles, scrunchies…"
            autoComplete="off"
            className="h-16 min-w-0 flex-1 bg-transparent font-serif text-xl text-ink placeholder:text-ink-soft/60 focus:outline-none focus-visible:outline-none [&::-webkit-search-cancel-button]:appearance-none"
          />
          <button type="button" onClick={close} className="grid size-10 place-items-center rounded-full text-brown hover:bg-beige" aria-label="Close search">
            <X className="size-5" aria-hidden />
          </button>
        </div>

        <div className="max-h-[60dvh] overflow-y-auto p-3" aria-live="polite">
          {!deferred.trim() ? (
            <div className="p-3">
              <p className="eyebrow mb-3">Browse</p>
              <div className="flex flex-wrap gap-2">
                {collections.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setQuery(categoryLabel[c.id].split(" ")[0])}
                    className="rounded-full border border-brown/20 px-4 py-2 text-sm text-brown transition hover:border-brown hover:bg-beige"
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <p className="p-6 text-center text-ink-soft">
              Nothing found for &ldquo;{deferred}&rdquo;. Try &ldquo;tray&rdquo; or &ldquo;candle&rdquo;.
            </p>
          ) : (
            <ul>
              {results.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => {
                      close();
                      openQuickView(p.id);
                    }}
                    className="group flex w-full items-center gap-4 rounded-2xl p-3 text-left transition hover:bg-beige/70 focus-visible:bg-beige/70"
                  >
                    <span className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-beige">
                      <Image src={p.image.src} alt="" fill sizes="64px" className="object-cover" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-serif text-lg text-ink">{p.name}</span>
                      <span className="text-sm text-ink-soft">
                        {categoryLabel[p.category]} · {formatPrice(p.price)}
                      </span>
                    </span>
                    <ArrowRight className="size-4 text-terracotta opacity-0 transition group-hover:opacity-100" aria-hidden />
                  </button>
                </li>
              ))}
              <li className="mt-1 border-t border-brown/10 pt-2">
                <Link
                  href={`/shop?q=${encodeURIComponent(deferred.trim())}`}
                  onClick={close}
                  className="flex items-center justify-between rounded-2xl px-3 py-3 text-sm font-semibold text-brown transition hover:bg-beige/70"
                >
                  See all results in the shop
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </li>
            </ul>
          )}
        </div>
      </div>
    </Overlay>
  );
}
