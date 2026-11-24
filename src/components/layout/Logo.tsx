import Image from "next/image";
import { cn } from "@/lib/utils";

/** The official logo, shown unaltered inside a circular frame (as on Instagram). */
export default function Logo({ size = 52, className, priority }: { size?: number; className?: string; priority?: boolean }) {
  return (
    <span
      className={cn("relative block shrink-0 overflow-hidden rounded-full ring-1 ring-brown/15", className)}
      style={{ width: size, height: size }}
    >
      <Image
        src="/images/brand/logo.jpg"
        alt="Clay & Crystal: Homemade decor"
        fill
        sizes={`${size * 2}px`}
        preload={priority}
        className="scale-[1.18] object-cover"
      />
    </span>
  );
}
