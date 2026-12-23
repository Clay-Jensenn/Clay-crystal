"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { ShopProvider } from "@/components/providers/ShopProvider";
import { useStoreData } from "@/components/providers/StoreData";

export default function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { site } = useStoreData();
  if (pathname.startsWith("/admin")) return children;
  return (
    <ShopProvider>
      <AnnouncementBar messages={site.announcements} />
      <Header />
      {children}
      <Footer />
    </ShopProvider>
  );
}
