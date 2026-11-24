import type { Metadata } from "next";
import WishlistView from "@/components/checkout/WishlistView";

export const metadata: Metadata = {
  title: "Saved Pieces",
  robots: { index: false },
  alternates: { canonical: "/wishlist" },
};

export default function WishlistPage() {
  return (
    <main id="main" className="bg-cream">
      <WishlistView />
    </main>
  );
}
