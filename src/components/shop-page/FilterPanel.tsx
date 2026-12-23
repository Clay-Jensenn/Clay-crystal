"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import { useStoreData } from "@/components/providers/StoreData";
import {
  colorOptions,
  facetCounts,
  highlightLabel,
  materialLabel,
  pricingLabel,
  type FacetKey,
  type FilterState,
} from "@/lib/catalog";
import { cn } from "@/lib/utils";

interface FilterPanelProps {
  filters: FilterState;
  onToggle: (key: FacetKey, value: string) => void;
  /** Prefix keeps ids unique when the panel renders twice (sidebar + mobile drawer). */
  idPrefix: string;
}

function Section({ title, count, children, defaultOpen = true, id }: { title: string; count: number; children: ReactNode; defaultOpen?: boolean; id: string }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-brown/10 py-5 first:pt-0">
      <h3>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={id}
          className="flex w-full items-center justify-between gap-3 text-left"
        >
          <span className="flex items-center gap-2 text-[0.72rem] font-bold tracking-[0.18em] text-ink uppercase">
            {title}
            {count > 0 && <span className="grid size-5 place-items-center rounded-full bg-terracotta text-[0.62rem] tracking-normal text-cream">{count}</span>}
          </span>
          <ChevronDown className={cn("size-4 text-brown transition-transform duration-300", open && "rotate-180")} aria-hidden />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pt-4">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function CheckRow({ checked, label, count, onChange }: { checked: boolean; label: string; count: number; onChange: () => void }) {
  const disabled = count === 0 && !checked;
  return (
    <li>
      <label className={cn("group flex cursor-pointer items-center gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-blush/40", disabled && "cursor-not-allowed opacity-45 hover:bg-transparent")}>
        <input type="checkbox" className="peer sr-only" checked={checked} onChange={onChange} disabled={disabled} />
        <span
          className={cn(
            "grid size-5 shrink-0 place-items-center rounded-md border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-terracotta peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-cream",
            checked ? "border-brown bg-brown text-cream" : "border-brown/35 bg-cream",
          )}
          aria-hidden
        >
          {checked && <Check className="size-3.5" strokeWidth={3} />}
        </span>
        <span className={cn("flex-1 text-[0.95rem]", checked ? "font-semibold text-ink" : "text-ink-soft group-hover:text-ink")}>{label}</span>
        <span className="text-xs text-ink-soft tabular-nums">{count}</span>
      </label>
    </li>
  );
}

export default function FilterPanel({ filters, onToggle, idPrefix }: FilterPanelProps) {
  const { products, categoryLabel } = useStoreData();
  const count = (key: FacetKey, value: string) => facetCounts(products, filters, key, value, categoryLabel);

  return (
    <div>
      <Section title="Category" count={filters.categories.length} id={`${idPrefix}-cat`}>
        <ul className="space-y-0.5">
          {(Object.keys(categoryLabel) as (keyof typeof categoryLabel)[]).map((id) => (
            <CheckRow key={id} label={categoryLabel[id]} checked={filters.categories.includes(id)} count={count("categories", id)} onChange={() => onToggle("categories", id)} />
          ))}
        </ul>
      </Section>

      <Section title="Colour" count={filters.colors.length} id={`${idPrefix}-color`}>
        <ul className="grid grid-cols-4 gap-x-2 gap-y-4">
          {colorOptions.map((c) => {
            const checked = filters.colors.includes(c.id);
            const n = count("colors", c.id);
            const disabled = n === 0 && !checked;
            return (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => onToggle("colors", c.id)}
                  disabled={disabled}
                  aria-pressed={checked}
                  aria-label={`${c.label} (${n})`}
                  title={`${c.label} (${n})`}
                  className="group flex w-full flex-col items-center gap-1.5 disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <span
                    className={cn(
                      "grid size-9 place-items-center rounded-full ring-offset-2 ring-offset-cream transition-all",
                      checked ? "ring-2 ring-brown" : "ring-1 ring-brown/20 group-hover:ring-brown/50",
                    )}
                    style={{ background: c.swatch }}
                  >
                    {checked && <Check className={cn("size-4", c.id === "ivory" || c.id === "gold" ? "text-ink" : "text-white")} strokeWidth={3} aria-hidden />}
                  </span>
                  <span className={cn("text-center text-[0.7rem] leading-tight", checked ? "font-semibold text-ink" : "text-ink-soft")}>{c.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section title="Material" count={filters.materials.length} id={`${idPrefix}-mat`}>
        <ul className="space-y-0.5">
          {(Object.keys(materialLabel) as (keyof typeof materialLabel)[]).map((id) => (
            <CheckRow key={id} label={materialLabel[id]} checked={filters.materials.includes(id)} count={count("materials", id)} onChange={() => onToggle("materials", id)} />
          ))}
        </ul>
      </Section>

      <Section title="Price" count={filters.pricing.length} id={`${idPrefix}-price`}>
        <ul className="space-y-0.5">
          {(Object.keys(pricingLabel) as (keyof typeof pricingLabel)[]).map((id) => (
            <CheckRow key={id} label={pricingLabel[id]} checked={filters.pricing.includes(id)} count={count("pricing", id)} onChange={() => onToggle("pricing", id)} />
          ))}
        </ul>
        <p className="mt-3 px-2 text-xs leading-relaxed text-ink-soft">Most pieces are handmade in small batches, so prices are shared over DM.</p>
      </Section>

      <Section title="Highlights" count={filters.highlights.length} id={`${idPrefix}-hl`}>
        <ul className="space-y-0.5">
          {(Object.keys(highlightLabel) as (keyof typeof highlightLabel)[]).map((id) => (
            <CheckRow key={id} label={highlightLabel[id]} checked={filters.highlights.includes(id)} count={count("highlights", id)} onChange={() => onToggle("highlights", id)} />
          ))}
        </ul>
      </Section>
    </div>
  );
}
