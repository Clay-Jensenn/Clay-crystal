import type { PolicyDoc } from "@/types/store";

/** Plain-text copies of the approved policy pages. {{instagram}} becomes the live DM link. */
export const policies: PolicyDoc[] = [
  {
    slug: "privacy",
    title: "Privacy Policy",
    description: "What information the Clay & Crystal website uses and how.",
    updated: "December 2026",
    intro: "We keep things simple: this website doesn't have customer accounts and doesn't take payments.",
    sections: [
      {
        id: "device",
        title: "What stays on your device",
        body: "Your shopping bag and saved pieces are stored in your own browser (local storage) so they're still there when you come back.\n\nThat bag and wishlist are not sent to us until you place an order request. You can clear them at any time in the browser.",
      },
      {
        id: "orders",
        title: "Order requests & messages",
        body: "When you submit checkout or the contact form, we save the details you typed (name, phone, address, notes, or your message) so the studio can reply. Nothing is charged on this website.\n\nWe use those details only to confirm, make and deliver your order, or to answer you. Payment is still agreed with you directly.",
      },
      {
        id: "newsletter",
        title: "Newsletter",
        body: "If you subscribe to our newsletter, we save your email so we can send Clay & Crystal news. You can ask us to remove it at any time.",
      },
      {
        id: "instagram",
        title: "Instagram",
        body: "Links to Instagram take you to a service run by Meta, which has its own privacy policy. Messages you send there are handled under Instagram's terms.",
      },
      {
        id: "contact",
        title: "Questions",
        body: "For any privacy question, message us on {{instagram}}.",
      },
    ],
  },
  {
    slug: "terms",
    title: "Terms of Service",
    description: "Terms for using the Clay & Crystal website and placing order requests.",
    updated: "November 2026",
    intro: "By using this website or sending us an order request, you agree to these terms.",
    sections: [
      {
        id: "requests",
        title: "Order requests",
        body: "Submitting the checkout form creates an order request, not a binding purchase. An order is confirmed only once we agree the pieces, price and payment with you over Instagram DM.",
      },
      {
        id: "prices",
        title: "Prices & availability",
        body: "Listings on this site are based on our Instagram posts. Prices shown as “Price on request” are shared with you directly. Availability, colours and prices are confirmed when we accept your order.",
      },
      {
        id: "handmade",
        title: "Handmade products",
        body: "Every piece is handmade, so small differences from photos in colour, marbling and gilding are expected.",
      },
      {
        id: "workshops",
        title: "Workshops",
        body: "Workshop dates, prices and booking terms are announced on Instagram and confirmed when you book.",
      },
      {
        id: "content",
        title: "Photos & content",
        body: "All photos, designs and text on this site belong to Clay & Crystal. Please don't reuse them without permission.",
      },
      {
        id: "contact",
        title: "Contact",
        body: "Questions about these terms? Message us on {{instagram}}.",
      },
    ],
  },
  {
    slug: "shipping-returns",
    title: "Shipping & Returns",
    description: "How Clay & Crystal orders are confirmed, delivered and handled if something isn't right.",
    updated: "November 2026",
    intro: "Every Clay & Crystal piece is handmade, often to order. Here's how delivery and after-sales care work.",
    sections: [
      {
        id: "orders",
        title: "Confirming your order",
        body: "When you send an order request from our checkout or message us on {{instagram}}, we confirm the pieces, colours, final price and payment with you directly before anything is made or sent.",
      },
      {
        id: "making",
        title: "Making time",
        body: "Many pieces are made to order in your chosen colours. We'll give you an estimated ready date when we confirm your order.",
      },
      {
        id: "delivery",
        title: "Delivery",
        body: "We're based in Hyderabad, Sindh · Pakistan. Delivery areas, charges and timelines depend on your city and are shared with you over DM before you pay.",
      },
      {
        id: "handmade",
        title: "Handmade variations",
        body: "Each piece is shaped, painted and gilded by hand, so marbling, colour and gold-leaf details will vary slightly from the photos. These variations are part of what makes your piece one of a kind and aren't considered defects.",
      },
      {
        id: "issues",
        title: "If something isn't right",
        body: "If your order arrives damaged or isn't what you agreed, message us on Instagram as soon as possible with photos of the piece and packaging, and we'll work out the best way to make it right.",
      },
      {
        id: "custom",
        title: "Custom pieces",
        body: "Because custom pieces are made especially for you, please check colours and details carefully when we confirm your order.",
      },
    ],
  },
];
