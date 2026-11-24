import type { Metadata } from "next";
import PolicyPage from "@/components/ui/PolicyPage";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Shipping & Returns",
  description: "How Clay & Crystal orders are confirmed, delivered and handled if something isn't right.",
  alternates: { canonical: "/shipping-returns" },
};

export default function ShippingPage() {
  return (
    <PolicyPage
      path="/shipping-returns"
      title="Shipping & Returns"
      updated="November 2026"
      intro="Every Clay & Crystal piece is handmade, often to order. Here's how delivery and after-sales care work."
      sections={[
        {
          id: "orders",
          title: "Confirming your order",
          body: (
            <p>
              When you send an order request from our checkout or message us on{" "}
              <a href={site.instagram.dm} target="_blank" rel="noopener noreferrer">Instagram</a>, we confirm the pieces, colours, final price and
              payment with you directly before anything is made or sent.
            </p>
          ),
        },
        {
          id: "making",
          title: "Making time",
          body: <p>Many pieces are made to order in your chosen colours. We&rsquo;ll give you an estimated ready date when we confirm your order.</p>,
        },
        {
          id: "delivery",
          title: "Delivery",
          body: (
            <p>
              We&rsquo;re based in {site.location}. Delivery areas, charges and timelines depend on your city and are shared with you over DM before
              you pay.
            </p>
          ),
        },
        {
          id: "handmade",
          title: "Handmade variations",
          body: (
            <p>
              Each piece is shaped, painted and gilded by hand, so marbling, colour and gold-leaf details will vary slightly from the photos. These
              variations are part of what makes your piece one of a kind and aren&rsquo;t considered defects.
            </p>
          ),
        },
        {
          id: "issues",
          title: "If something isn't right",
          body: (
            <p>
              If your order arrives damaged or isn&rsquo;t what you agreed, message us on Instagram as soon as possible with photos of the piece and
              packaging, and we&rsquo;ll work out the best way to make it right.
            </p>
          ),
        },
        {
          id: "custom",
          title: "Custom pieces",
          body: <p>Because custom pieces are made especially for you, please check colours and details carefully when we confirm your order.</p>,
        },
      ]}
    />
  );
}
