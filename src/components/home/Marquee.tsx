import { Sunburst } from "@/components/ui/icons";

const words = ["Concrete Creations", "Aesthetic Home Decor", "Trinket Trays", "Hand-poured Candles", "Crochet Accessories", "Creative Workshops"];

export default function Marquee() {
  const row = [...words, ...words];
  return (
    <div className="overflow-hidden border-y border-brown/10 bg-blush/45 py-5" aria-label={words.join(", ")} role="note">
      <div className="flex w-max animate-marquee items-center gap-10 hover:[animation-play-state:paused]" aria-hidden>
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-10 font-serif text-2xl whitespace-nowrap text-brown italic sm:text-3xl">
            {w}
            <Sunburst className="size-6 text-terracotta/60" petals={12} />
          </span>
        ))}
      </div>
    </div>
  );
}
