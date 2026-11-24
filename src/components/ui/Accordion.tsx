import type { ReactNode } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AccordionItem {
  title: string;
  content: ReactNode;
}

/** Native <details> disclosure list: keyboard and screen-reader friendly with no JS. */
export default function Accordion({ items, className, defaultOpen = -1 }: { items: AccordionItem[]; className?: string; defaultOpen?: number }) {
  return (
    <div className={cn("divide-y divide-brown/15 border-y border-brown/15", className)}>
      {items.map((item, i) => (
        <details key={item.title} open={i === defaultOpen} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-serif text-lg text-ink transition-colors hover:text-terracotta sm:text-xl [&::-webkit-details-marker]:hidden">
            {item.title}
            <span className="grid size-9 shrink-0 place-items-center rounded-full border border-brown/20 text-brown transition-transform duration-300 group-open:rotate-45 group-open:bg-brown group-open:text-cream">
              <Plus className="size-4" aria-hidden />
            </span>
          </summary>
          <div className="pb-6 pr-12 leading-relaxed text-ink-soft">{item.content}</div>
        </details>
      ))}
    </div>
  );
}
