import type { Product } from "@/types";

/**
 * Product listings built from Clay & Crystal's public Instagram (Oct–Nov 2026).
 *
 * - Every image is the brand's own photo (see /public/images/products).
 * - Names are descriptive working titles unless noted as taken from a label/caption.
 * - Prices are `null` ("Price on request") unless the brand published one.
 * - `isDemoListing: true` = confirm name, price and availability with the brand before launch.
 */
export const products: Product[] = [
  {
    id: "p-iced-coffee-candle",
    slug: "iced-coffee-candle",
    name: "Iced Coffee Candle",
    category: "candles",
    price: null,
    description:
      "A layered glass candle that looks just like an iced coffee, finished with the Clay & Crystal label.",
    details: ["Gel & soy wax (as printed on the label)", "Glass tumbler", "Handmade"],
    image: {
      src: "/images/products/iced-coffee-candle.jpg",
      alt: "Two Iced Coffee candles in glass tumblers with a clayandcrystal label, on a gold-rimmed tray",
      width: 1280,
      height: 1600,
    },
    isDemoListing: true,
    tags: ["candle", "gift", "coffee", "soy wax"],
    colors: ["pink", "ivory"],
    material: "wax",
    goldDetail: false,
    listedAt: "2026-11-05",
  },
  {
    id: "p-crochet-scrunchies",
    slug: "crochet-ruffle-scrunchies",
    name: "Crochet Ruffle Scrunchie",
    category: "accessories",
    price: null,
    description:
      "Hand-crocheted ruffle scrunchies with a cream trim. Pick your colour combination. Limited pieces.",
    details: ["Handmade crochet", "Customisable colours", "Shown in raspberry, plum & sage"],
    image: {
      src: "/images/products/crochet-scrunchies.jpg",
      alt: "Three crochet ruffle scrunchies in raspberry, plum and sage with cream edges, on a white concrete dish",
      width: 1280,
      height: 1600,
    },
    badge: "New",
    isDemoListing: true,
    tags: ["scrunchie", "crochet", "hair", "accessory"],
    colors: ["pink", "purple", "green"],
    material: "yarn",
    goldDetail: false,
    listedAt: "2026-11-11",
  },
  {
    id: "p-statement-clock",
    slug: "gilded-statement-clock",
    name: "Gilded Statement Clock",
    category: "clocks",
    price: null,
    description:
      "“Not just a clock, a timeless piece of art.” Ivory marbling, gold Roman numerals and sculpted gilded edges.",
    details: ["Wall clock", "Shown with matching calligraphy panels", "Made to order: DM to customise"],
    image: {
      src: "/images/products/statement-clock.jpg",
      alt: "Ivory and gold wall clock with Roman numerals between gilded leaf-shaped calligraphy panels",
      width: 300,
      height: 375,
    },
    badge: "Customisable",
    isDemoListing: true,
    tags: ["clock", "wall art", "calligraphy", "gold"],
    colors: ["ivory", "gold"],
    goldDetail: true,
    listedAt: "2026-11-10",
  },
  {
    id: "p-diy-paint-kit",
    slug: "diy-paint-kit",
    name: "Paint-Your-Own Gift Box",
    category: "kits",
    price: 500,
    priceSource: "Rs. 500/- tag on the gift boxes in the 5 Nov 2026 workshop post. Confirm before launch.",
    description:
      "A ready-to-paint concrete set in a ribboned window box, with mini paint pots and a few sweet treats.",
    details: ["Unpainted concrete pieces", "Mini paint pots & brush", "Gift-ready box with ribbon"],
    image: {
      src: "/images/products/diy-paint-kit.jpg",
      alt: "White window gift boxes tied with lilac ribbon holding unpainted concrete pieces, paint pots and chocolates",
      width: 1280,
      height: 1600,
    },
    isDemoListing: true,
    tags: ["diy", "kit", "kids", "gift", "paint"],
    colors: ["ivory"],
    material: "concrete",
    goldDetail: false,
    listedAt: "2026-11-05",
  },
  {
    id: "p-leaf-tray",
    slug: "gilded-leaf-tray",
    name: "Gilded Leaf Tray",
    category: "trays",
    price: null,
    description: "A sculpted leaf tray in charcoal with a ribbon of gold leaf running down the centre.",
    details: ["Concrete", "Hand-painted with gold-leaf detail", "Trinket & jewellery tray"],
    image: {
      src: "/images/products/leaf-tray-black-gold.jpg",
      alt: "Charcoal leaf-shaped concrete tray with a gold-leaf vein",
      width: 560,
      height: 700,
    },
    isDemoListing: true,
    tags: ["tray", "leaf", "gold", "concrete"],
    colors: ["charcoal", "gold"],
    material: "concrete",
    goldDetail: true,
    listedAt: "2026-11-05",
  },
  {
    id: "p-marble-tray",
    slug: "marble-trinket-tray",
    name: "Rose Marble Trinket Tray",
    category: "trays",
    price: null,
    description: "A soft rectangle tray marbled in rose, lilac and blush with a gilded rim.",
    details: ["Concrete", "Hand-painted marbling", "Gold-leaf edge"],
    image: {
      src: "/images/products/marble-tray-pink.jpg",
      alt: "Rectangular concrete trinket tray marbled in pink and lilac with a gold-leaf rim",
      width: 440,
      height: 550,
    },
    isDemoListing: true,
    tags: ["tray", "marble", "pink", "trinket"],
    colors: ["pink", "purple", "gold"],
    material: "concrete",
    goldDetail: true,
    listedAt: "2026-11-05",
  },
  {
    id: "p-shell-dish",
    slug: "seashell-trinket-dish",
    name: "Seashell Trinket Dish",
    category: "trays",
    price: null,
    description: "A scalloped shell dish in deep teal, touched with gold. Made for rings and earrings.",
    details: ["Concrete", "Hand-painted", "Gold-leaf accents"],
    image: {
      src: "/images/products/shell-dish-teal.jpg",
      alt: "Teal seashell-shaped concrete trinket dish with gold-leaf edges",
      width: 440,
      height: 550,
    },
    isDemoListing: true,
    tags: ["dish", "shell", "teal", "trinket"],
    colors: ["teal", "gold"],
    material: "concrete",
    goldDetail: true,
    listedAt: "2026-11-05",
  },
  {
    id: "p-bow-holder",
    slug: "bow-candle-holder",
    name: "Bow Candle Holder",
    category: "candles",
    price: null,
    description: "A petal-edged candle holder in ruby red, tied with a sculpted golden bow.",
    details: ["Concrete", "Hand-painted", "Fits a tealight"],
    image: {
      src: "/images/products/bow-candle-holder.jpg",
      alt: "Red concrete candle holder with gold petal rim and a gold bow",
      width: 360,
      height: 450,
    },
    isDemoListing: true,
    tags: ["candle holder", "bow", "red", "gold"],
    colors: ["red", "gold"],
    material: "concrete",
    goldDetail: true,
    listedAt: "2026-11-05",
  },
  {
    id: "p-rose-jar-candles",
    slug: "rose-jar-candles",
    name: "Rose Petal Jar Candle",
    category: "candles",
    price: null,
    description: "A petite glass candle with pink wax petals on a creamy top, sealed with the Clay & Crystal sticker.",
    details: ["Glass jar", "Wax petal topping", "Handmade"],
    image: {
      src: "/images/products/rose-jar-candles.jpg",
      alt: "Small glass jar candles topped with pink wax petals and Clayand crystal stickers",
      width: 1200,
      height: 1500,
    },
    isDemoListing: true,
    tags: ["candle", "rose", "pink", "gift"],
    colors: ["pink", "ivory"],
    material: "wax",
    goldDetail: false,
    listedAt: "2026-11-05",
  },
  {
    id: "p-wave-tray",
    slug: "wave-tray",
    name: "Ripple Wave Tray",
    category: "trays",
    price: null,
    description: "A rippled, wave-textured tray in smoky charcoal with a fine gilded edge.",
    details: ["Concrete", "Hand-painted", "Gold-leaf edge"],
    image: {
      src: "/images/products/wave-tray-grey.jpg",
      alt: "Charcoal wave-textured concrete tray with a gold edge",
      width: 360,
      height: 450,
    },
    isDemoListing: true,
    tags: ["tray", "wave", "charcoal"],
    colors: ["charcoal", "gold"],
    material: "concrete",
    goldDetail: true,
    listedAt: "2026-11-05",
  },
];

export const getProduct = (id: string) => products.find((p) => p.id === id);
export const getProductBySlug = (slug: string) => products.find((p) => p.slug === slug);
export const productHref = (p: { slug: string }) => `/products/${p.slug}`;

/** Same category first, then pieces sharing a colour or material. */
export function relatedProducts(product: (typeof products)[number], list: readonly (typeof products)[number][] = products, limit = 4) {
  const score = (p: (typeof products)[number]) =>
    (p.category === product.category ? 3 : 0) +
    p.colors.filter((c) => product.colors.includes(c)).length +
    (p.material && p.material === product.material ? 1 : 0);
  return list
    .filter((p) => p.id !== product.id)
    .map((p) => ({ p, s: score(p) }))
    .sort((a, b) => b.s - a.s)
    .slice(0, limit)
    .map(({ p }) => p);
}
