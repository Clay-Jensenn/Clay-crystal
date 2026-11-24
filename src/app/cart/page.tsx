import type { Metadata } from "next";
import BagPage from "@/components/checkout/BagPage";

export const metadata: Metadata = {
  title: "Your Bag",
  robots: { index: false },
  alternates: { canonical: "/cart" },
};

export default function CartPage() {
  return (
    <main id="main" className="bg-cream">
      <BagPage />
    </main>
  );
}
