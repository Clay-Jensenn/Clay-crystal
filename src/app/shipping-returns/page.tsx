import type { Metadata } from "next";
import PolicyRoute from "@/components/content/PolicyRoute";

export const metadata: Metadata = {
  title: "Shipping & Returns",
  description: "How Clay & Crystal orders are confirmed, delivered and handled if something isn't right.",
  alternates: { canonical: "/shipping-returns" },
};

export default function ShippingPage() {
  return <PolicyRoute slug="shipping-returns" />;
}
