import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Sunburst } from "./icons";
import Reveal from "./Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  id?: string;
  className?: string;
}

export default function SectionHeading({ eyebrow, title, intro, align = "left", tone = "dark", id, className }: SectionHeadingProps) {
  const center = align === "center";
  return (
    <Reveal className={cn("max-w-2xl", center && "mx-auto text-center", className)}>
      <p className={cn("eyebrow flex items-center gap-2.5", center && "justify-center", tone === "light" && "text-peach!")}>
        <Sunburst className="size-4" petals={12} />
        {eyebrow}
      </p>
      <h2
        id={id}
        className={cn(
          "mt-4 font-serif text-[2.35rem] leading-[1.05] font-light tracking-[-0.02em] text-balance sm:text-5xl lg:text-[3.6rem]",
          tone === "light" ? "text-cream" : "text-ink",
        )}
      >
        {title}
      </h2>
      {intro && (
        <p className={cn("mt-5 text-base leading-relaxed sm:text-lg", tone === "light" ? "text-cream/80" : "text-ink-soft")}>
          {intro}
        </p>
      )}
    </Reveal>
  );
}
