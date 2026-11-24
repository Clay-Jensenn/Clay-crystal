"use client";

import { Heart } from "lucide-react";
import { motion } from "framer-motion";
import { useWishlist, wishlist } from "@/lib/wishlist-store";
import { cn } from "@/lib/utils";

export default function WishlistButton({ productId, name, className, withLabel }: { productId: string; name: string; className?: string; withLabel?: boolean }) {
  const saved = useWishlist().includes(productId);
  return (
    <button
      type="button"
      onClick={() => wishlist.toggle(productId)}
      aria-pressed={saved}
      aria-label={withLabel ? undefined : saved ? `Remove ${name} from wishlist` : `Save ${name} to wishlist`}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full transition-colors",
        withLabel ? "h-12 border border-brown/25 px-5 text-sm font-semibold text-brown hover:border-brown" : "size-10 bg-cream/90 text-brown backdrop-blur hover:bg-white",
        className,
      )}
    >
      <motion.span key={String(saved)} initial={{ scale: 0.6 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 18 }} className="grid">
        <Heart className={cn("size-[1.1rem]", saved && "fill-terracotta text-terracotta")} aria-hidden />
      </motion.span>
      {withLabel && (saved ? "Saved" : "Save")}
    </button>
  );
}
