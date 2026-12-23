import type { CategoryId, Collection, Product, Workshop } from "@/types";

export interface SiteContent {
  name: string;
  tagline: string;
  description: string;
  instagram: { handle: string; url: string; dm: string };
  location: string;
  announcements: string[];
  nav: { label: string; href: string; section: string }[];
  contact: { email: string; whatsapp: string };
  checkoutRequestsEnabled: boolean;
}

export interface StoreCollection extends Collection {
  shortLabel: string;
  intro: string;
  sortOrder: number;
}

export interface FaqGroup {
  id: string;
  title: string;
  items: { q: string; a: string }[];
}

export interface PolicyDoc {
  slug: string;
  title: string;
  description: string;
  updated: string;
  intro: string;
  sections: { id: string; title: string; body: string }[];
}

export interface StoreSnapshot {
  products: Product[];
  collections: StoreCollection[];
  categoryLabel: Record<CategoryId, string>;
  site: SiteContent;
  workshop: Workshop;
  faqGroups: FaqGroup[];
  policies: PolicyDoc[];
}

export type OrderStatus = "new" | "contacted" | "confirmed" | "closed" | "cancelled";

export interface OrderLineSnapshot {
  productId: string;
  slug: string;
  name: string;
  quantity: number;
  /** PKR, or null when the piece was priced on request. */
  unitPrice: number | null;
  imageSrc: string;
}

export const ORDER_STATUSES: OrderStatus[] = ["new", "contacted", "confirmed", "closed", "cancelled"];

export const PERMISSIONS = [
  "dashboard:view",
  "orders:view",
  "orders:edit",
  "products:view",
  "products:edit",
  "categories:view",
  "categories:edit",
  "content:view",
  "content:edit",
  "enquiries:view",
  "marketing:view",
  "settings:view",
  "settings:edit",
] as const;
