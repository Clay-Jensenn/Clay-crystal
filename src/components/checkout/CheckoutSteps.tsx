import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = ["Bag", "Details", "Send order"];

export default function CheckoutSteps({ current }: { current: 0 | 1 | 2 }) {
  return (
    <ol className="flex items-center gap-2 text-xs font-semibold sm:gap-3 sm:text-sm" aria-label="Checkout progress">
      {steps.map((s, i) => (
        <li key={s} className="flex items-center gap-2 sm:gap-3" aria-current={i === current ? "step" : undefined}>
          <span
            className={cn(
              "grid size-7 place-items-center rounded-full text-xs transition-colors",
              i < current ? "bg-sage text-cream" : i === current ? "bg-brown text-cream" : "border border-brown/25 text-ink-soft",
            )}
          >
            {i < current ? <Check className="size-3.5" aria-hidden /> : i + 1}
          </span>
          <span className={cn(i === current ? "text-ink" : "text-ink-soft")}>{s}</span>
          {i < steps.length - 1 && <span className="h-px w-5 bg-brown/20 sm:w-10" aria-hidden />}
        </li>
      ))}
    </ol>
  );
}
