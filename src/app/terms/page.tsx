import type { Metadata } from "next";
import PolicyPage from "@/components/ui/PolicyPage";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms for using the Clay & Crystal website and placing order requests.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <PolicyPage
      path="/terms"
      title="Terms of Service"
      updated="November 2026"
      intro="By using this website or sending us an order request, you agree to these terms."
      sections={[
        {
          id: "requests",
          title: "Order requests",
          body: (
            <p>
              Submitting the checkout form creates an order request, not a binding purchase. An order is confirmed only once we agree the pieces,
              price and payment with you over Instagram DM.
            </p>
          ),
        },
        {
          id: "prices",
          title: "Prices & availability",
          body: (
            <p>
              Listings on this site are based on our Instagram posts. Prices shown as &ldquo;Price on request&rdquo; are shared with you directly.
              Availability, colours and prices are confirmed when we accept your order.
            </p>
          ),
        },
        {
          id: "handmade",
          title: "Handmade products",
          body: <p>Every piece is handmade, so small differences from photos in colour, marbling and gilding are expected.</p>,
        },
        {
          id: "workshops",
          title: "Workshops",
          body: <p>Workshop dates, prices and booking terms are announced on Instagram and confirmed when you book.</p>,
        },
        {
          id: "content",
          title: "Photos & content",
          body: <p>All photos, designs and text on this site belong to Clay &amp; Crystal. Please don&rsquo;t reuse them without permission.</p>,
        },
        {
          id: "contact",
          title: "Contact",
          body: (
            <p>
              Questions about these terms? Message us on <a href={site.instagram.dm} target="_blank" rel="noopener noreferrer">Instagram</a>.
            </p>
          ),
        },
      ]}
    />
  );
}
