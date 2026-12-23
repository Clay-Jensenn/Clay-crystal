"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { CategoryId, Product, Workshop } from "@/types";
import type { SiteContent, StoreCollection } from "@/types/store";

export interface ClientStore {
  products: Product[];
  collections: StoreCollection[];
  categoryLabel: Record<CategoryId, string>;
  site: SiteContent;
  workshop: Workshop;
}

const StoreDataContext = createContext<ClientStore | null>(null);

export function StoreDataProvider({ value, children }: { value: ClientStore; children: ReactNode }) {
  return <StoreDataContext.Provider value={value}>{children}</StoreDataContext.Provider>;
}

export function useStoreData() {
  const value = useContext(StoreDataContext);
  if (!value) throw new Error("useStoreData must be used inside StoreDataProvider");
  return value;
}

export function useProduct(id: string) {
  return useStoreData().products.find((product) => product.id === id);
}
