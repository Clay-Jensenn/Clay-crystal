import { categoryLabel } from "@/data/collections";
import type { CategoryId, ColorId, MaterialId, Product, SortKey } from "@/types";

/* ---------- Facet definitions ---------- */

export const colorOptions: { id: ColorId; label: string; swatch: string }[] = [
  { id: "pink", label: "Pink", swatch: "#e8a0b4" },
  { id: "red", label: "Red", swatch: "#b3263a" },
  { id: "purple", label: "Plum & lilac", swatch: "#8e5a9b" },
  { id: "teal", label: "Teal", swatch: "#1f8a8a" },
  { id: "green", label: "Sage", swatch: "#93ad8c" },
  { id: "charcoal", label: "Charcoal", swatch: "#3b3a3d" },
  { id: "ivory", label: "Ivory", swatch: "#f4ede0" },
  { id: "gold", label: "Gold", swatch: "linear-gradient(135deg,#f3d98b,#b8892f 55%,#f1d48a)" },
];

export const materialLabel: Record<MaterialId, string> = {
  concrete: "Concrete",
  wax: "Candle wax",
  yarn: "Crochet yarn",
};

export type PricingId = "listed" | "request";
export const pricingLabel: Record<PricingId, string> = {
  listed: "Price listed",
  request: "Price on request",
};

export type HighlightId = "new" | "gold";
export const highlightLabel: Record<HighlightId, string> = {
  new: "New arrivals",
  gold: "Gold-leaf details",
};

export const sortOptions: { id: SortKey; label: string }[] = [
  { id: "featured", label: "Featured" },
  { id: "newest", label: "Newest first" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
  { id: "name", label: "Name: A to Z" },
];

/* ---------- Filter state <-> URL ---------- */

export interface FilterState {
  categories: CategoryId[];
  colors: ColorId[];
  materials: MaterialId[];
  pricing: PricingId[];
  highlights: HighlightId[];
  q: string;
  sort: SortKey;
}

export type FacetKey = "categories" | "colors" | "materials" | "pricing" | "highlights";

/** URL parameter name for each facet: short and readable, e.g. /shop?category=trays&color=gold */
export const facetParam: Record<FacetKey, string> = {
  categories: "category",
  colors: "color",
  materials: "material",
  pricing: "price",
  highlights: "highlight",
};

const allowed: Record<FacetKey, readonly string[]> = {
  categories: Object.keys(categoryLabel),
  colors: colorOptions.map((c) => c.id),
  materials: Object.keys(materialLabel),
  pricing: Object.keys(pricingLabel),
  highlights: Object.keys(highlightLabel),
};

export const emptyFilters: FilterState = {
  categories: [],
  colors: [],
  materials: [],
  pricing: [],
  highlights: [],
  q: "",
  sort: "featured",
};

function readList<T extends string>(params: URLSearchParams, key: FacetKey): T[] {
  const values = params.getAll(facetParam[key]).flatMap((v) => v.split(","));
  return [...new Set(values)].filter((v) => allowed[key].includes(v)) as T[];
}

export function parseFilters(params: URLSearchParams): FilterState {
  const sort = params.get("sort") as SortKey | null;
  return {
    categories: readList(params, "categories"),
    colors: readList(params, "colors"),
    materials: readList(params, "materials"),
    pricing: readList(params, "pricing"),
    highlights: readList(params, "highlights"),
    q: (params.get("q") ?? "").slice(0, 80),
    sort: sort && sortOptions.some((s) => s.id === sort) ? sort : "featured",
  };
}

export function serializeFilters(f: FilterState): string {
  const p = new URLSearchParams();
  (Object.keys(facetParam) as FacetKey[]).forEach((key) => {
    if (f[key].length) p.set(facetParam[key], f[key].join(","));
  });
  if (f.q.trim()) p.set("q", f.q.trim());
  if (f.sort !== "featured") p.set("sort", f.sort);
  const qs = p.toString();
  return qs ? `?${qs.replaceAll("%2C", ",")}` : "";
}

export function activeFilterCount(f: FilterState) {
  return f.categories.length + f.colors.length + f.materials.length + f.pricing.length + f.highlights.length + (f.q.trim() ? 1 : 0);
}

/* ---------- Matching, faceted counts & sorting ---------- */

function matchesQuery(p: Product, q: string, labels: Record<string, string>) {
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return true;
  const hay = [p.name, p.description, labels[p.category] ?? "", ...p.tags, ...p.colors, p.material ?? ""].join(" ").toLowerCase();
  return terms.every((t) => hay.includes(t));
}

const facetMatch: Record<FacetKey, (p: Product, selected: string[]) => boolean> = {
  categories: (p, s) => s.includes(p.category),
  colors: (p, s) => p.colors.some((c) => s.includes(c)),
  materials: (p, s) => !!p.material && s.includes(p.material),
  pricing: (p, s) => s.includes(p.price === null ? "request" : "listed"),
  highlights: (p, s) => s.every((h) => (h === "new" ? p.badge === "New" : p.goldDetail)),
};

/** Values within a facet are OR-ed; facets are AND-ed (highlights are AND-ed within too). */
function matches(p: Product, f: FilterState, ignore: FacetKey | undefined, labels: Record<string, string>) {
  if (!matchesQuery(p, f.q, labels)) return false;
  return (Object.keys(facetMatch) as FacetKey[]).every((key) => {
    if (key === ignore) return true;
    const selected = f[key] as string[];
    return selected.length === 0 || facetMatch[key](p, selected);
  });
}

export function filterProducts(list: Product[], f: FilterState, labels: Record<string, string> = categoryLabel) {
  return list.filter((p) => matches(p, f, undefined, labels));
}

/**
 * How many products each option would show, given every *other* active filter.
 * That way an option's count never drops to zero just because a sibling option is selected.
 */
export function facetCounts(list: Product[], f: FilterState, key: FacetKey, value: string, labels: Record<string, string> = categoryLabel) {
  return list.filter((p) => matches(p, f, key, labels) && facetMatch[key](p, [value])).length;
}

export function sortProducts(list: Product[], sort: SortKey) {
  const indexed = list.map((p, i) => ({ p, i }));
  const priceOf = (p: Product, dir: 1 | -1) => (p.price === null ? Infinity : p.price * dir);
  indexed.sort((a, b) => {
    switch (sort) {
      case "newest":
        return b.p.listedAt.localeCompare(a.p.listedAt) || a.i - b.i;
      case "price-asc":
        return priceOf(a.p, 1) - priceOf(b.p, 1) || a.i - b.i;
      case "price-desc":
        return priceOf(a.p, -1) - priceOf(b.p, -1) || a.i - b.i;
      case "name":
        return a.p.name.localeCompare(b.p.name);
      default:
        return a.i - b.i;
    }
  });
  return indexed.map(({ p }) => p);
}
