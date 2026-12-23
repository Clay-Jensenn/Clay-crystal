"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpDown, Grid2x2, Grid3x3, RotateCcw, Search, SearchX, SlidersHorizontal, X } from "lucide-react";
import ProductCard from "@/components/shop/ProductCard";
import Overlay from "@/components/ui/Overlay";
import { InstagramIcon, Sunburst } from "@/components/ui/icons";
import FilterPanel from "./FilterPanel";
import { useStoreData } from "@/components/providers/StoreData";
import {
  activeFilterCount,
  colorOptions,
  emptyFilters,
  filterProducts,
  highlightLabel,
  materialLabel,
  parseFilters,
  pricingLabel,
  serializeFilters,
  sortOptions,
  sortProducts,
  type FacetKey,
  type FilterState,
} from "@/lib/catalog";
import { cn } from "@/lib/utils";
import type { SortKey } from "@/types";

type Density = "comfortable" | "compact";

function chipLabel(key: FacetKey, value: string, labels: Record<string, string>) {
  switch (key) {
    case "categories":
      return labels[value] ?? value;
    case "colors":
      return colorOptions.find((c) => c.id === value)?.label ?? value;
    case "materials":
      return materialLabel[value as keyof typeof materialLabel];
    case "pricing":
      return pricingLabel[value as keyof typeof pricingLabel];
    case "highlights":
      return highlightLabel[value as keyof typeof highlightLabel];
  }
}

/** Instagram-highlight style shortcuts to each collection. */
function CategoryBubbles({ active, onSelect }: { active: string[]; onSelect: (id: string | null) => void }) {
  const { collections } = useStoreData();
  const allActive = active.length === 0;
  const items = [{ id: null, name: "All pieces", image: "/images/brand/logo.jpg" }, ...collections.map((c) => ({ id: c.id, name: c.name, image: c.image.src }))];
  return (
    <nav aria-label="Collections" className="no-scrollbar -mx-5 overflow-x-auto px-5 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0">
      <ul className="flex gap-5 sm:gap-7">
        {items.map((item) => {
          const selected = item.id === null ? allActive : active.length === 1 && active[0] === item.id;
          return (
            <li key={item.name} className="shrink-0">
              <button type="button" onClick={() => onSelect(item.id)} aria-pressed={selected} className="group flex w-[5.5rem] flex-col items-center gap-2.5 sm:w-24">
                <span className={cn("rounded-full p-[3px] transition-all duration-300", selected ? "bg-gradient-to-tr from-terracotta via-peach to-gold" : "bg-brown/10 group-hover:bg-peach")}>
                  <span className="relative block size-[4.6rem] overflow-hidden rounded-full border-[3px] border-cream bg-beige sm:size-20">
                    <Image src={item.image} alt="" fill sizes="80px" className={cn("object-cover transition-transform duration-500 group-hover:scale-110", item.id === null && "scale-[1.2] group-hover:scale-[1.3]")} />
                  </span>
                </span>
                <span className={cn("text-center text-xs leading-tight", selected ? "font-bold text-brown" : "text-ink-soft group-hover:text-ink")}>{item.name}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function PromoTile() {
  const { site } = useStoreData();
  return (
    <motion.a
      href={site.instagram.dm}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="grain group relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-[1.35rem] bg-brown p-6 text-cream"
    >
      <Sunburst className="absolute -right-10 -bottom-10 size-48 text-cream/10 transition-transform duration-[1.5s] group-hover:rotate-45" petals={20} />
      <span className="eyebrow text-peach!">Custom orders</span>
      <span>
        <span className="block font-serif text-3xl leading-tight font-light">
          Your colours, <em className="text-peach">your piece.</em>
        </span>
        <span className="mt-3 block text-sm text-cream/80">Customisation is always yes. Tell us what you have in mind.</span>
        <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-cream px-4 py-2.5 text-sm font-semibold text-brown transition group-hover:bg-white">
          <InstagramIcon className="size-4" /> DM to customise
        </span>
      </span>
    </motion.a>
  );
}

export default function ShopCatalog() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const filters = useMemo(() => parseFilters(new URLSearchParams(searchParams.toString())), [searchParams]);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [density, setDensity] = useState<Density>("comfortable");

  // Search box keeps its own text and syncs to the URL after a short pause.
  const [qInput, setQInput] = useState(filters.q);
  const [syncedQ, setSyncedQ] = useState(filters.q);
  if (filters.q !== syncedQ) {
    setSyncedQ(filters.q);
    setQInput(filters.q);
  }

  const update = useCallback(
    (next: FilterState) => router.replace(`${pathname}${serializeFilters(next)}`, { scroll: false }),
    [router, pathname],
  );

  useEffect(() => {
    if (qInput === filters.q) return;
    const t = window.setTimeout(() => update({ ...filters, q: qInput }), 280);
    return () => window.clearTimeout(t);
  }, [qInput, filters, update]);

  const toggle = (key: FacetKey, value: string) => {
    const list = filters[key] as string[];
    update({ ...filters, [key]: list.includes(value) ? list.filter((v) => v !== value) : [...list, value] });
  };

  const { products, categoryLabel, collections, site } = useStoreData();
  const results = useMemo(() => sortProducts(filterProducts(products, filters, categoryLabel), filters.sort), [products, filters, categoryLabel]);
  const activeCount = activeFilterCount(filters);
  const facetCount = activeCount - (filters.q.trim() ? 1 : 0);
  const showPromo = activeCount === 0 && filters.sort === "featured" && results.length > 4;

  const chips = (Object.keys(emptyFilters) as (keyof FilterState)[])
    .filter((k): k is FacetKey => Array.isArray(emptyFilters[k]))
    .flatMap((key) => (filters[key] as string[]).map((value) => ({ key, value })));

  const clearAll = () => {
    setQInput("");
    update({ ...emptyFilters, sort: filters.sort });
  };

  return (
    <section aria-label="Products" className="mx-auto max-w-7xl px-5 pt-12 pb-24 sm:px-6 lg:px-8">
      <CategoryBubbles
        active={filters.categories}
        onSelect={(id) => update({ ...filters, categories: id ? [id as FilterState["categories"][number]] : [] })}
      />

      <div className="mt-12 lg:grid lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12">
        {/* Desktop sidebar */}
        <aside aria-label="Filters" className="hidden lg:block">
          <div className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto pr-2 pb-6 [scrollbar-width:thin]">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-serif text-2xl text-ink">Filters</h2>
              {facetCount > 0 && (
                <button type="button" onClick={clearAll} className="inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta hover:text-brown">
                  <RotateCcw className="size-3.5" aria-hidden /> Clear all
                </button>
              )}
            </div>
            <FilterPanel filters={filters} onToggle={toggle} idPrefix="side" />
          </div>
        </aside>

        <div className="min-w-0">
          {/* Toolbar */}
          <div className="flex flex-col gap-4 border-b border-brown/10 pb-5 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-terracotta" aria-hidden />
              <label htmlFor="shop-search" className="sr-only">Search the shop</label>
              <input
                id="shop-search"
                type="search"
                value={qInput}
                onChange={(e) => setQInput(e.target.value)}
                placeholder="Search pieces, colours, materials…"
                autoComplete="off"
                className="h-12 w-full rounded-full border border-brown/15 bg-cream pr-10 pl-11 text-[0.95rem] text-ink placeholder:text-ink-soft/60 focus:border-brown/40 focus:outline-none focus-visible:outline-none [&::-webkit-search-cancel-button]:appearance-none"
              />
              {qInput && (
                <button type="button" onClick={() => setQInput("")} className="absolute top-1/2 right-2 grid size-8 -translate-y-1/2 place-items-center rounded-full text-ink-soft hover:bg-blush/50" aria-label="Clear search">
                  <X className="size-4" aria-hidden />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full border border-brown/15 px-5 text-sm font-semibold text-brown transition hover:border-brown/40 sm:flex-none lg:hidden"
              >
                <SlidersHorizontal className="size-4" aria-hidden /> Filters
                {facetCount > 0 && <span className="grid size-5 place-items-center rounded-full bg-terracotta text-[0.65rem] text-cream">{facetCount}</span>}
              </button>

              <div className="relative flex-1 sm:flex-none">
                <ArrowUpDown className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-terracotta" aria-hidden />
                <label htmlFor="shop-sort" className="sr-only">Sort by</label>
                <select
                  id="shop-sort"
                  value={filters.sort}
                  onChange={(e) => update({ ...filters, sort: e.target.value as SortKey })}
                  className="h-12 w-full cursor-pointer appearance-none rounded-full border border-brown/15 bg-cream pr-6 pl-10 text-sm font-semibold text-brown transition hover:border-brown/40 focus:outline-none sm:w-auto"
                >
                  {sortOptions.map((s) => (
                    <option key={s.id} value={s.id}>{s.label}</option>
                  ))}
                </select>
              </div>

              <div className="hidden h-12 items-center rounded-full border border-brown/15 p-1 xl:flex" role="group" aria-label="Grid size">
                {([
                  { id: "comfortable", icon: Grid2x2, label: "Larger images" },
                  { id: "compact", icon: Grid3x3, label: "More per row" },
                ] as const).map(({ id, icon: Icon, label }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setDensity(id)}
                    aria-pressed={density === id}
                    aria-label={label}
                    title={label}
                    className={cn("grid size-10 place-items-center rounded-full transition", density === id ? "bg-brown text-cream" : "text-brown hover:bg-blush/50")}
                  >
                    <Icon className="size-4" aria-hidden />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Result count + active chips */}
          <div className="flex flex-wrap items-center gap-2 py-5">
            <p className="mr-2 text-sm text-ink-soft" aria-live="polite">
              Showing <strong className="font-semibold text-ink">{results.length}</strong> of {products.length} pieces
              {filters.q.trim() && (
                <>
                  {" "}for &ldquo;<span className="text-ink">{filters.q.trim()}</span>&rdquo;
                </>
              )}
            </p>
            <AnimatePresence initial={false}>
              {chips.map(({ key, value }) => (
                <motion.button
                  key={`${key}-${value}`}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  type="button"
                  onClick={() => toggle(key, value)}
                  className="inline-flex h-8 items-center gap-1.5 rounded-full bg-blush/70 pr-2 pl-3.5 text-xs font-semibold text-brown transition hover:bg-blush"
                  aria-label={`Remove filter: ${chipLabel(key, value, categoryLabel)}`}
                >
                  {chipLabel(key, value, categoryLabel)} <X className="size-3.5" aria-hidden />
                </motion.button>
              ))}
            </AnimatePresence>
            {chips.length > 1 && (
              <button type="button" onClick={clearAll} className="h-8 px-2 text-xs font-semibold text-terracotta underline-offset-4 hover:underline">
                Clear all
              </button>
            )}
          </div>

          {/* Grid */}
          {results.length > 0 ? (
            <div
              className={cn(
                "grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6",
                density === "comfortable" ? "md:grid-cols-3" : "md:grid-cols-3 xl:grid-cols-4",
              )}
            >
              {results.map((p, i) => (
                <ProductCardSlot key={p.id} index={i} showPromo={showPromo}>
                  <ProductCard product={p} index={i} />
                </ProductCardSlot>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center rounded-[2rem] border border-dashed border-brown/25 px-6 py-20 text-center">
              <span className="grid size-16 place-items-center rounded-full bg-blush/60 text-brown">
                <SearchX className="size-7" aria-hidden />
              </span>
              <h2 className="mt-6 font-serif text-3xl text-ink">No pieces match</h2>
              <p className="mt-2 max-w-sm text-ink-soft">Try removing a filter, or ask us for a custom piece in exactly the colours you want.</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <button type="button" onClick={clearAll} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brown px-7 font-semibold text-cream transition hover:bg-ink">
                  <RotateCcw className="size-4" aria-hidden /> Clear filters
                </button>
                <a href={site.instagram.dm} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-brown/30 px-7 font-semibold text-brown transition hover:bg-brown hover:text-cream">
                  <InstagramIcon className="size-4" /> Request a custom piece
                </a>
              </div>
            </div>
          )}

          {results.length > 0 && (
            <p className="mt-16 flex items-center justify-center gap-3 text-sm text-ink-soft">
              <span className="h-px w-10 bg-brown/20" aria-hidden />
              You&rsquo;ve seen all {results.length} {results.length === 1 ? "piece" : "pieces"}
              <span className="h-px w-10 bg-brown/20" aria-hidden />
            </p>
          )}
        </div>
      </div>

      {/* Mobile / tablet filter drawer */}
      <Overlay open={drawerOpen} onClose={() => setDrawerOpen(false)} label="Filters" variant="right">
        <div className="flex h-full flex-col bg-cream shadow-2xl">
          <header className="flex items-center justify-between border-b border-brown/15 px-6 py-5">
            <h2 className="font-serif text-2xl text-ink">
              Filters {facetCount > 0 && <span className="text-base text-ink-soft">({facetCount})</span>}
            </h2>
            <button type="button" onClick={() => setDrawerOpen(false)} className="grid size-11 place-items-center rounded-full text-brown hover:bg-beige" aria-label="Close filters" data-autofocus>
              <X className="size-5" aria-hidden />
            </button>
          </header>
          <div className="flex-1 overflow-y-auto px-6 py-6">
            <FilterPanel filters={filters} onToggle={toggle} idPrefix="drawer" />
          </div>
          <footer className="flex gap-3 border-t border-brown/15 px-6 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
            <button type="button" onClick={clearAll} disabled={facetCount === 0} className="h-12 flex-1 rounded-full border border-brown/30 font-semibold text-brown transition disabled:opacity-40">
              Clear all
            </button>
            <button type="button" onClick={() => setDrawerOpen(false)} className="h-12 flex-[1.4] rounded-full bg-brown font-semibold text-cream transition hover:bg-ink">
              Show {results.length} {results.length === 1 ? "piece" : "pieces"}
            </button>
          </footer>
        </div>
      </Overlay>
    </section>
  );
}

/** Renders a product, inserting the custom-order promo tile after the 5th card when browsing unfiltered. */
function ProductCardSlot({ index, showPromo, children }: { index: number; showPromo: boolean; children: ReactNode }) {
  return (
    <>
      {children}
      {showPromo && index === 4 && <PromoTile />}
    </>
  );
}

/** Lightweight placeholder shown while the catalogue reads the URL. */
export function ShopCatalogFallback() {
  return (
    <div className="mx-auto max-w-7xl px-5 pt-12 pb-24 sm:px-6 lg:px-8" aria-hidden>
      <div className="flex gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="size-20 shrink-0 animate-pulse rounded-full bg-beige" />
        ))}
      </div>
      <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-3 lg:ml-[19rem]">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="aspect-[4/5] animate-pulse rounded-[1.35rem] bg-beige" />
        ))}
      </div>
    </div>
  );
}
