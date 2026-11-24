"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { ImageAsset } from "@/types";

/** Main image with thumbnails and a hover zoom that follows the pointer (desktop). */
export default function ProductGallery({ images, badge }: { images: ImageAsset[]; badge?: string }) {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const current = images[active];

  return (
    <div className="flex flex-col-reverse gap-4 sm:flex-row">
      {images.length > 1 && (
        <div className="no-scrollbar flex gap-3 overflow-x-auto sm:flex-col" role="tablist" aria-label="Product images">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Show image ${i + 1}`}
              onClick={() => setActive(i)}
              className={cn(
                "relative aspect-[4/5] w-20 shrink-0 overflow-hidden rounded-xl bg-beige ring-2 ring-offset-2 ring-offset-cream transition sm:w-24",
                i === active ? "ring-brown" : "ring-transparent opacity-70 hover:opacity-100",
              )}
            >
              <Image src={img.src} alt="" fill sizes="96px" className="object-cover" />
            </button>
          ))}
        </div>
      )}

      <div
        className="relative aspect-[4/5] flex-1 cursor-zoom-in overflow-hidden rounded-[1.75rem] bg-beige"
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
        }}
        onPointerLeave={() => setZoom(null)}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={current.src} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className="absolute inset-0">
            <Image
              src={current.src}
              alt={current.alt}
              fill
              loading="eager"
              fetchPriority={active === 0 ? "high" : "auto"}
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover transition-transform duration-300 ease-out"
              style={zoom ? { transform: "scale(1.6)", transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
            />
          </motion.div>
        </AnimatePresence>
        {badge && (
          <span className="pointer-events-none absolute top-4 left-4 rounded-full bg-cream/90 px-3.5 py-1.5 text-[0.7rem] font-bold tracking-[0.14em] text-brown uppercase backdrop-blur">
            {badge}
          </span>
        )}
      </div>
    </div>
  );
}
