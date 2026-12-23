"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { cart, useCartLines } from "@/lib/cart-store";
import { useStoreData } from "@/components/providers/StoreData";
import type { Product } from "@/types";
import ShoppingBagDrawer from "@/components/shop/ShoppingBagDrawer";
import SearchDialog from "@/components/shop/SearchDialog";
import ProductQuickView from "@/components/shop/ProductQuickView";
import AddedToast from "@/components/shop/AddedToast";

interface ShopUI {
  bagOpen: boolean;
  searchOpen: boolean;
  quickView: Product | null;
  openBag: () => void;
  closeBag: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  openQuickView: (id: string) => void;
  closeQuickView: () => void;
  addToBag: (id: string, qty?: number) => void;
  /** Last product added, for the little confirmation toast. */
  lastAdded: { id: string; at: number } | null;
}

const ShopContext = createContext<ShopUI | null>(null);

export function ShopProvider({ children }: { children: ReactNode }) {
  const { products } = useStoreData();
  const [bagOpen, setBagOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickViewId, setQuickViewId] = useState<string | null>(null);
  const [lastAdded, setLastAdded] = useState<ShopUI["lastAdded"]>(null);

  const addToBag = useCallback((id: string, qty = 1) => {
    cart.add(id, qty);
    setLastAdded({ id, at: Date.now() });
  }, []);

  const value = useMemo<ShopUI>(
    () => ({
      bagOpen,
      searchOpen,
      quickView: quickViewId ? (products.find((product) => product.id === quickViewId) ?? null) : null,
      openBag: () => setBagOpen(true),
      closeBag: () => setBagOpen(false),
      openSearch: () => setSearchOpen(true),
      closeSearch: () => setSearchOpen(false),
      openQuickView: (id) => setQuickViewId(id),
      closeQuickView: () => setQuickViewId(null),
      addToBag,
      lastAdded,
    }),
    [bagOpen, searchOpen, quickViewId, addToBag, lastAdded, products],
  );

  return (
    <ShopContext.Provider value={value}>
      <MotionConfig reducedMotion="user">
        {children}
        <ShoppingBagDrawer />
        <SearchDialog />
        <ProductQuickView />
        <AddedToast />
      </MotionConfig>
    </ShopContext.Provider>
  );
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used inside <ShopProvider>");
  return ctx;
}

export function useBagCount() {
  return useCartLines().reduce((n, l) => n + l.quantity, 0);
}
