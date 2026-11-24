import type { CategoryId, Collection } from "@/types";

/** Categories confirmed by the brand's own posts and bio. */
export const collections: Collection[] = [
  {
    id: "trays",
    name: "Trays & Trinket Dishes",
    tagline: "Concrete, hand-painted, gilded edges",
    image: {
      src: "/images/workshops/finished-pieces.jpg",
      alt: "Hand-painted concrete trays, a shell dish and a bow candle holder laid out with roses",
      width: 1200,
      height: 1600,
    },
    href: "/collections/trays",
  },
  {
    id: "candles",
    name: "Candles & Holders",
    tagline: "Gel & soy wax, poured by hand",
    image: {
      src: "/images/brand/candle-display.jpg",
      alt: "Iced Coffee candles and rose jar candles on a gold tray",
      width: 1200,
      height: 1600,
    },
    href: "/collections/candles",
  },
  {
    id: "clocks",
    name: "Statement Clocks",
    tagline: "Ivory, gold & calligraphy",
    image: {
      src: "/images/products/statement-clock.jpg",
      alt: "Ivory and gold statement clock with calligraphy panels",
      width: 300,
      height: 375,
    },
    href: "/collections/clocks",
  },
  {
    id: "accessories",
    name: "Crochet Accessories",
    tagline: "Ruffle scrunchies in your colours",
    image: {
      src: "/images/gallery/scrunchies-styled.jpg",
      alt: "Crochet ruffle scrunchies in raspberry, plum and sage",
      width: 1200,
      height: 1600,
    },
    href: "/collections/accessories",
  },
  {
    id: "kits",
    name: "Paint-Your-Own Kits",
    tagline: "Gift boxes ready to colour",
    image: {
      src: "/images/brand/gift-kits.jpg",
      alt: "Ribbon-tied gift boxes with unpainted concrete pieces and paints",
      width: 1200,
      height: 1600,
    },
    href: "/collections/kits",
  },
];

export const categoryLabel: Record<CategoryId, string> = {
  trays: "Trays & Dishes",
  candles: "Candles",
  clocks: "Clocks",
  accessories: "Accessories",
  kits: "DIY Kits",
};

export const getCollection = (id: string) => collections.find((c) => c.id === id);

/** Longer introductions for the collection pages, written from the brand's own captions. */
export const collectionIntro: Record<CategoryId, string> = {
  trays:
    "Concrete trays and trinket dishes, cast by hand, painted in soft marbling or deep colour and finished with gilded edges. Little resting places for rings, keys and the small things you love.",
  candles:
    "Hand-poured candles that look good enough to sip, plus concrete candle holders painted and tied with golden bows.",
  clocks:
    "Not just a clock, a timeless piece of art. Ivory marbling, gold numerals and calligraphy panels, made to order.",
  accessories:
    "Hand-crocheted ruffle scrunchies in limited pieces. Pick the colour combination you like.",
  kits:
    "Paint-your-own gift boxes with unpainted concrete pieces, mini paint pots and a ribbon on top. A creative gift for any age.",
};
