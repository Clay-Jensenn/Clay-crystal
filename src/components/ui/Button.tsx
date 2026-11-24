import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "solid" | "outline" | "light" | "ghost";

const tones: Record<Tone, string> = {
  solid: "bg-brown text-cream hover:bg-ink shadow-[0_10px_30px_-12px_rgba(117,67,47,.65)]",
  outline: "border border-brown/35 text-brown hover:border-brown hover:bg-brown hover:text-cream",
  light: "bg-cream text-brown hover:bg-white",
  ghost: "text-brown underline-offset-[6px] hover:underline px-0!",
};

const base =
  "group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-7 text-[0.95rem] font-semibold tracking-wide transition-all duration-300 ease-soft active:scale-[0.98]";

export function buttonClass(tone: Tone = "solid", className?: string) {
  return cn(base, tones[tone], className);
}

interface LinkButtonProps extends Omit<ComponentProps<typeof Link>, "className"> {
  tone?: Tone;
  className?: string;
  children: ReactNode;
}

export function LinkButton({ tone = "solid", className, children, ...rest }: LinkButtonProps) {
  return (
    <Link className={buttonClass(tone, className)} {...rest}>
      {children}
    </Link>
  );
}
