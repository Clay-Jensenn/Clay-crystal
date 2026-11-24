export const site = {
  name: "Clay & Crystal",
  tagline: "Homemade decor",
  description:
    "Handmade concrete decor, trinket trays, candles and creative concrete-art workshops from Hyderabad, Pakistan.",
  instagram: {
    handle: "@clayand_crystal",
    url: "https://www.instagram.com/clayand_crystal/",
    dm: "https://ig.me/m/clayand_crystal",
  },
  location: "Hyderabad, Sindh · Pakistan",

  /** Rotating messages in the announcement bar. */
  announcements: [
    "Handmade with creativity, made to bring joy to your space.",
    "Customisation always yes. DM us your colours.",
    "Concrete art workshops in Hyderabad. New dates on Instagram.",
  ],

  /** `section` = the element id on the homepage used to highlight the item while scrolling. */
  nav: [
    { label: "Home", href: "/", section: "top" },
    { label: "Shop", href: "/shop", section: "shop" },
    { label: "Collections", href: "/#collections", section: "collections" },
    { label: "Workshops", href: "/#workshops", section: "workshops" },
    { label: "Our Story", href: "/#story", section: "story" },
    { label: "Contact", href: "#contact", section: "contact" },
  ],

  /**
   * Contact placeholders. Only Instagram is confirmed today.
   * Fill these in before launch; empty values render as "Coming soon".
   */
  contact: {
    email: "",
    whatsapp: "",
  },
} as const;
