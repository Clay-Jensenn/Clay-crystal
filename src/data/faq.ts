/**
 * FAQ answers use only what the brand has said publicly (Instagram captions and bio).
 * Anything not yet confirmed points people to a DM instead of guessing.
 */
export interface Faq {
  q: string;
  a: string;
}

export const faqGroups: { id: string; title: string; items: Faq[] }[] = [
  {
    id: "orders",
    title: "Orders & pricing",
    items: [
      {
        q: "How do I place an order?",
        a: "Add the pieces you love to your bag and go to checkout. We prepare your order request as a message that you send to us on Instagram (@clayand_crystal), and we confirm everything with you there. You can also simply DM us.",
      },
      {
        q: "Why do some pieces say “Price on request”?",
        a: "Most pieces are handmade to order in the colours you choose, so the price depends on the finish. Send us a DM and we'll share the price for exactly what you want.",
      },
      {
        q: "How do I pay?",
        a: "No payment is taken on this website. Payment details are shared with you over Instagram DM when your order is confirmed.",
      },
    ],
  },
  {
    id: "custom",
    title: "Customisation",
    items: [
      {
        q: "Can I choose my own colours?",
        a: "Yes, customisation is always a yes. Tell us the colours, finish or combination you have in mind, and we'll make it yours.",
      },
      {
        q: "Will my piece look exactly like the photo?",
        a: "Every piece is shaped, painted and finished by hand, so no two are ever quite the same. Small variations in marbling and gilding are part of the charm.",
      },
    ],
  },
  {
    id: "delivery",
    title: "Delivery",
    items: [
      {
        q: "Where are you based?",
        a: "Clay & Crystal is based in Hyderabad, Sindh, Pakistan.",
      },
      {
        q: "Do you deliver to my city, and how long does it take?",
        a: "Delivery areas, charges and timelines are confirmed with you over DM when you order. Message us with your city and we'll let you know.",
      },
    ],
  },
  {
    id: "workshops",
    title: "Workshops",
    items: [
      {
        q: "What happens at a Concrete Art Workshop?",
        a: "You paint ready-made concrete pieces (trays, coasters, candle holders, vases or keychains) with step-by-step guidance on painting techniques and colour mixing. All materials and tools are provided, and you take your creations home.",
      },
      {
        q: "Do I need any experience?",
        a: "Not at all. Sessions are guided step by step, so they're made for beginners and anyone who wants a creative break from screens.",
      },
      {
        q: "How do I book, and when is the next session?",
        a: "New dates are announced on Instagram. Send us a DM to book or to hear first when booking opens.",
      },
    ],
  },
];
