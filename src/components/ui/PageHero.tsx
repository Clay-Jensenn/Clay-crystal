import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import Reveal from "./Reveal";
import { BrushBlob, Sunburst } from "./icons";
import { cn } from "@/lib/utils";

export interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items, className }: { items: Crumb[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-ink-soft">
        {items.map((c, i) => (
          <li key={c.label} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="size-3.5 shrink-0" aria-hidden />}
            {c.href ? (
              <Link href={c.href} className="transition hover:text-brown">{c.label}</Link>
            ) : (
              <span aria-current="page" className="font-semibold text-brown">{c.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

interface PageHeroProps {
  crumbs: Crumb[];
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  image?: { src: string; alt: string };
  children?: ReactNode;
  tone?: "blush" | "cream" | "beige";
  titleId?: string;
}

const toneClass = { blush: "bg-blush/45", cream: "bg-cream-deep/70", beige: "bg-beige/70" };

/** Shared banner for inner pages: breadcrumb, heading and an optional arched photo. */
export default function PageHero({ crumbs, eyebrow, title, intro, image, children, tone = "blush", titleId = "page-title" }: PageHeroProps) {
  return (
    <section aria-labelledby={titleId} className={cn("grain relative overflow-hidden", toneClass[tone])}>
      <BrushBlob className="pointer-events-none absolute -right-48 -bottom-56 size-[36rem] text-peach/30" />
      <div
        className={cn(
          "relative mx-auto grid max-w-7xl items-center gap-10 px-5 pt-8 pb-14 sm:px-6 lg:px-8 lg:pt-10 lg:pb-20",
          image && "lg:grid-cols-12 lg:gap-8",
        )}
      >
        <div className={cn(image ? "lg:col-span-7" : "max-w-3xl")}>
          <Breadcrumbs items={crumbs} />
          <Reveal>
            <p className="eyebrow mt-8 flex items-center gap-2.5">
              <Sunburst className="size-4" petals={12} /> {eyebrow}
            </p>
            <h1 id={titleId} className="mt-5 font-serif text-[2.6rem] leading-[1.02] font-light tracking-[-0.03em] text-balance text-ink sm:text-6xl xl:text-[4.25rem]">
              {title}
            </h1>
            {intro && <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">{intro}</p>}
          </Reveal>
          {children && <Reveal delay={0.1}>{children}</Reveal>}
        </div>

        {image && (
          <Reveal delay={0.15} className="relative lg:col-span-5">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-t-[999px] rounded-b-[2rem] bg-beige shadow-[0_40px_80px_-40px_rgba(74,43,31,.6)] lg:ml-auto">
              <Image src={image.src} alt={image.alt} fill loading="eager" fetchPriority="high" sizes="(min-width: 1024px) 24rem, 80vw" className="object-cover" />
            </div>
            <Sunburst className="absolute -bottom-6 left-[6%] size-20 text-peach lg:left-[10%]" petals={16} />
          </Reveal>
        )}
      </div>
    </section>
  );
}
