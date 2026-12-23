"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import Logo from "./Logo";
import Overlay from "@/components/ui/Overlay";
import { InstagramIcon, Sunburst } from "@/components/ui/icons";
import { useBagCount, useShop } from "@/components/providers/ShopProvider";
import { useStoreData } from "@/components/providers/StoreData";
import { useWishlist } from "@/lib/wishlist-store";
import { cn } from "@/lib/utils";

function useScrolled(threshold = 24) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

/**
 * Highlights the nav item for the last section whose top has passed 40% of the viewport.
 * Sections between nav targets keep the previous item active.
 */
function useActiveSection(ids: string[], enabled: boolean) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    if (!enabled) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      // Nav order differs from page order, so pick the section nearest above the line.
      let current = ids[0];
      let best = -Infinity;
      for (const id of ids) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= line && top > best) {
          best = top;
          current = id;
        }
      }
      // At the very bottom, the footer (contact) is in view.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = ids[ids.length - 1];
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ids, enabled]);
  return active;
}

export default function Header() {
  const { site } = useStoreData();
  const scrolled = useScrolled();
  const pathname = usePathname();
  const onHome = pathname === "/";
  const sectionIds = site.nav.map((item) => item.section);
  const scrollActive = useActiveSection(sectionIds, onHome);
  // Off the homepage, highlight the item whose route matches (e.g. /shop).
  // Product, bag and checkout pages belong to the shop.
  const routePath = /^\/(products|cart|checkout|wishlist)(\/|$)/.test(pathname) ? "/shop" : pathname;
  const activeHref = onHome
    ? site.nav.find((n) => n.section === scrollActive)?.href
    : site.nav.find((n) => n.href !== "/" && routePath.startsWith(n.href))?.href;
  const savedCount = useWishlist().length;
  const [menuOpen, setMenuOpen] = useState(false);
  const { openBag, openSearch } = useShop();
  const count = useBagCount();

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 transition-[background-color,box-shadow,backdrop-filter] duration-500",
          scrolled ? "bg-cream/85 shadow-[0_1px_0_rgba(117,67,47,.12),0_12px_30px_-20px_rgba(74,43,31,.35)] backdrop-blur-xl" : "bg-cream",
        )}
      >
        <div className={cn("mx-auto flex max-w-7xl items-center gap-4 px-4 transition-[height] duration-500 sm:px-6 lg:px-8", scrolled ? "h-[4.25rem]" : "h-20")}>
          <Link href="/" className="group flex items-center gap-3" aria-label="Clay & Crystal, home">
            <Logo size={scrolled ? 44 : 52} priority className="transition-all duration-500 max-sm:size-11!" />
            <span className="hidden leading-none whitespace-nowrap min-[350px]:block">
              <span className="block font-serif text-[1.15rem] tracking-[-0.01em] text-brown sm:text-[1.35rem]">Clay &amp; Crystal</span>
              <span className="mt-1 block text-[0.56rem] font-bold tracking-[0.2em] text-terracotta/80 uppercase sm:text-[0.62rem] sm:tracking-[0.28em]">Homemade decor</span>
            </span>
          </Link>

          <nav aria-label="Main" className="mx-auto hidden lg:block">
            <ul className="flex items-center gap-1">
              {site.nav.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? (onHome ? "true" : "page") : undefined}
                      className={cn(
                        "relative rounded-full px-4 py-2 text-[0.92rem] font-medium transition-colors",
                        isActive ? "text-brown" : "text-ink-soft hover:text-brown",
                      )}
                    >
                      {isActive && (
                        <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-blush/60" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                      )}
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-1 lg:ml-0">
            <button
              type="button"
              onClick={openSearch}
              className="grid size-11 place-items-center rounded-full text-brown transition hover:bg-blush/50"
              aria-label="Search (Ctrl + K)"
            >
              <Search className="size-[1.2rem]" aria-hidden />
            </button>
            <Link
              href="/wishlist"
              className="relative hidden size-11 place-items-center rounded-full text-brown transition hover:bg-blush/50 min-[400px]:grid"
              aria-label={`Saved pieces, ${savedCount} ${savedCount === 1 ? "item" : "items"}`}
            >
              <Heart className="size-[1.2rem]" aria-hidden />
              {savedCount > 0 && <span className="absolute top-2.5 right-2.5 size-2 rounded-full bg-terracotta ring-2 ring-cream" aria-hidden />}
            </Link>
            <button
              type="button"
              onClick={openBag}
              className="relative grid size-11 place-items-center rounded-full text-brown transition hover:bg-blush/50"
              aria-label={`Shopping bag, ${count} ${count === 1 ? "item" : "items"}`}
            >
              <ShoppingBag className="size-[1.2rem]" aria-hidden />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.4, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 22 }}
                    className="absolute top-1 right-0.5 grid h-[1.15rem] min-w-[1.15rem] place-items-center rounded-full bg-terracotta px-1 text-[0.65rem] font-bold text-cream tabular-nums"
                    aria-hidden
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="grid size-11 place-items-center rounded-full text-brown transition hover:bg-blush/50 lg:hidden"
              aria-label="Open menu"
              aria-expanded={menuOpen}
            >
              <Menu className="size-[1.35rem]" aria-hidden />
            </button>
          </div>
        </div>
      </header>

      <Overlay open={menuOpen} onClose={() => setMenuOpen(false)} label="Menu" variant="full">
        <div className="grain flex h-full flex-col overflow-y-auto bg-cream px-6 pt-5 pb-[max(2rem,env(safe-area-inset-bottom))]">
          <div className="flex items-center justify-between">
            <Logo size={48} />
            <button type="button" onClick={() => setMenuOpen(false)} className="grid size-11 place-items-center rounded-full bg-blush/50 text-brown" aria-label="Close menu" data-autofocus>
              <X className="size-5" aria-hidden />
            </button>
          </div>
          <nav aria-label="Mobile" className="mt-10">
            <ul className="space-y-1">
              {site.nav.map((item, i) => (
                <motion.li key={item.href} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 + i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={activeHref === item.href ? "page" : undefined}
                    className="flex items-baseline justify-between border-b border-brown/10 py-4 font-serif text-[2.1rem] font-light text-ink transition-colors hover:text-terracotta aria-[current=page]:text-terracotta"
                  >
                    {item.label}
                    <span className="font-sans text-xs tracking-[0.2em] text-terracotta/70">0{i + 1}</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </nav>
          <ul className="mt-8 flex flex-wrap gap-2 text-sm font-semibold text-brown">
            {[
              { href: "/wishlist", label: `Saved (${savedCount})` },
              { href: "/cart", label: `Bag (${count})` },
              { href: "/faq", label: "FAQ" },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setMenuOpen(false)} className="inline-flex rounded-full border border-brown/20 px-4 py-2 transition hover:border-brown">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-10">
            <Sunburst className="size-8 text-peach" />
            <p className="mt-4 font-serif text-xl text-brown italic">Little pieces of art, made with love.</p>
            <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brown">
              <InstagramIcon className="size-5" /> {site.instagram.handle}
            </a>
          </div>
        </div>
      </Overlay>
    </>
  );
}
