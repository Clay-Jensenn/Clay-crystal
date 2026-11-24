"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import { BrushBlob, Sunburst } from "@/components/ui/icons";
import Logo from "@/components/layout/Logo";

const ease = [0.22, 1, 0.36, 1] as const;

function RotatingBadge() {
  return (
    <div className="relative grid size-28 place-items-center sm:size-32">
      <svg viewBox="0 0 120 120" className="absolute inset-0 animate-spin-slow text-brown" aria-hidden>
        <defs>
          <path id="badge-circle" d="M60,60 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0" />
        </defs>
        <text className="fill-current text-[9.5px] font-bold uppercase">
          {/* textLength = circumference (2πr ≈ 295) so the phrase wraps the circle exactly once. */}
          <textPath href="#badge-circle" textLength={293} lengthAdjust="spacing">
            Homemade decor ✦ Clay &amp; Crystal ✦
          </textPath>
        </text>
      </svg>
      <Logo size={64} />
    </div>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const archY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const cardY = useTransform(scrollYProgress, [0, 1], ["0%", "-22%"]);

  return (
    <section ref={ref} id="top" aria-labelledby="hero-heading" className="grain relative overflow-hidden bg-cream">
      <BrushBlob className="pointer-events-none absolute -top-40 -left-40 size-[34rem] text-blush/45" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pt-10 pb-16 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:pt-14 lg:pb-24">
        {/* Copy */}
        <div className="lg:col-span-6 lg:pr-6">
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }} className="eyebrow flex items-center gap-2.5">
            <Sunburst className="size-4" petals={12} />
            Handmade in Hyderabad
          </motion.p>

          <h1 id="hero-heading" className="mt-6 font-serif text-[2.9rem] leading-[0.98] font-light tracking-[-0.03em] text-ink min-[400px]:text-[3.3rem] sm:text-7xl xl:text-[5.4rem]">
            <motion.span className="block" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.1, ease }}>
              Little Pieces
            </motion.span>
            <motion.span className="block" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.2, ease }}>
              of Art,
            </motion.span>
            <motion.span className="block text-terracotta italic" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.3, ease }}>
              Made with Love.
            </motion.span>
          </h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.45, ease }} className="mt-7 max-w-md text-lg leading-relaxed text-ink-soft">
            Discover thoughtfully handmade decor and creative pieces that bring warmth, personality, and artistry into your everyday spaces.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.55, ease }} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <LinkButton href="/shop">
              Explore Collection
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </LinkButton>
            <LinkButton href="#workshops" tone="outline">
              Discover Our Workshops
            </LinkButton>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-soft"
          >
            {["Customisation always yes", "Concrete · Candles · Crochet", "Workshops in Hyderabad"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-peach" aria-hidden />
                {t}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Editorial image composition */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto w-full max-w-[34rem] pb-10 pl-8 sm:pl-16 lg:ml-auto">
            <Sunburst className="pointer-events-none absolute -top-8 right-[-1.5rem] size-36 text-peach/70 sm:size-44" petals={18} />

            <motion.div
              style={{ y: archY }}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease }}
              className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2.25rem] bg-beige shadow-[0_40px_80px_-40px_rgba(74,43,31,.55)]"
            >
              <Image
                src="/images/brand/candle-display.jpg"
                alt="Clay & Crystal Iced Coffee and rose jar candles on a gold tray, with ribboned gift boxes behind"
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 1024px) 30rem, 85vw"
                className="object-cover object-[50%_70%]"
              />
            </motion.div>

            <motion.figure
              style={{ y: cardY }}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5, ease }}
              className="absolute bottom-0 left-0 w-[42%] rotate-[-4deg] rounded-[1.5rem] bg-cream p-2 shadow-[0_30px_60px_-25px_rgba(74,43,31,.6)]"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.1rem]">
                <Image src="/images/products/leaf-tray-black-gold.jpg" alt="Charcoal leaf tray with a gold-leaf vein" fill sizes="(min-width: 1024px) 14rem, 38vw" className="object-cover" />
              </div>
              <figcaption className="px-1.5 pt-2 pb-0.5 font-serif text-sm text-brown italic">Gilded leaf tray</figcaption>
            </motion.figure>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.7, ease }}
              className="absolute top-[8%] -left-2 rounded-full bg-cream/90 p-1 shadow-lg backdrop-blur sm:left-2"
            >
              <RotatingBadge />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.85, ease }}
              className="absolute right-3 bottom-16 max-w-[11rem] rounded-2xl bg-cream/95 px-4 py-3 text-sm leading-snug text-ink shadow-lg backdrop-blur sm:right-[-1rem]"
            >
              <span className="font-serif text-base text-brown italic">Customisation</span>
              <br /> always yes. Tell us your colours.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}
