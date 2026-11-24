export type CategoryId = "trays" | "candles" | "clocks" | "accessories" | "kits";

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Collection {
  id: CategoryId;
  name: string;
  tagline: string;
  image: ImageAsset;
  /** Future collection page route. */
  href: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategoryId;
  /** Price in PKR. `null` means the brand has not published a price: shown as "Price on request". */
  price: number | null;
  /** Where the price comes from, so it can be checked before launch. */
  priceSource?: string;
  description: string;
  details: string[];
  image: ImageAsset;
  /** Only set when verified from the brand's own posts. */
  badge?: "New" | "Customisable";
  /**
   * True when the listing is assembled from Instagram photos rather than a confirmed
   * catalogue entry (name, price, stock still to be confirmed by the brand).
   */
  isDemoListing: boolean;
  tags: string[];
  /** Colour families visible in the product photo. */
  colors: ColorId[];
  /** Omitted when the brand hasn't said what it's made of. */
  material?: MaterialId;
  /** Gilded / gold-leaf finish visible in the photo. */
  goldDetail: boolean;
  /** Date of the Instagram post the listing comes from (ISO), used for "Newest". */
  listedAt: string;
}

export type ColorId = "pink" | "red" | "purple" | "teal" | "green" | "charcoal" | "ivory" | "gold";
export type MaterialId = "concrete" | "wax" | "yarn";
export type SortKey = "featured" | "newest" | "price-asc" | "price-desc" | "name";

export interface CartLine {
  productId: string;
  quantity: number;
}

export interface WorkshopSession {
  /** ISO date, local time. */
  date: string;
  label: string;
  note?: string;
  sourcePost: string;
}

export interface Workshop {
  id: string;
  name: string;
  motto: string;
  summary: string;
  includes: string[];
  makes: string[];
  durationLabel: string;
  timeLabel: string;
  location: string;
  pricing: { label: string; amount: number }[];
  sessions: WorkshopSession[];
}

export interface GalleryItem {
  image: ImageAsset;
  href: string;
  kind: "post" | "reel";
}
