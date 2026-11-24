import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { Sunburst } from "@/components/ui/icons";
import { LinkButton } from "@/components/ui/Button";

const pillars = [
  { title: "Concrete creations", text: "Trays, dishes and holders cast in concrete, then painted and gilded by hand." },
  { title: "Aesthetic home decor", text: "Statement clocks and candles made to sit beautifully in everyday spaces." },
  { title: "Trinket trays", text: "Little resting places for rings, keys and the small things you love." },
];

export default function BrandStory() {
  return (
    <section id="story" aria-labelledby="story-heading" className="relative overflow-hidden bg-cream py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        {/* Image composition */}
        <Reveal className="relative order-2 mx-auto w-full max-w-xl lg:order-1">
          <div className="relative ml-auto aspect-[3/4] w-[78%] overflow-hidden rounded-[2rem] bg-beige">
            <Image src="/images/workshops/paint-station.jpg" alt="A painting station with paints, palette, pink scissors, roses and thank-you cards" fill sizes="(min-width: 1024px) 28rem, 70vw" className="object-cover" />
          </div>
          <div className="absolute bottom-[-2.5rem] left-0 aspect-square w-[46%] overflow-hidden rounded-full border-[6px] border-cream bg-beige shadow-[0_30px_60px_-30px_rgba(74,43,31,.6)]">
            <Image src="/images/workshops/finished-pieces.jpg" alt="Finished hand-painted concrete trays and dishes with gold-leaf edges" fill sizes="(min-width: 1024px) 16rem, 42vw" className="object-cover object-[50%_35%]" />
          </div>
          <Sunburst className="absolute top-6 left-[8%] size-24 text-peach" petals={16} />
        </Reveal>

        {/* Copy */}
        <div className="order-1 lg:order-2">
          <Reveal>
            <p className="eyebrow flex items-center gap-2.5">
              <Sunburst className="size-4" petals={12} />
              Our handmade philosophy
            </p>
            <h2 id="story-heading" className="mt-5 font-serif text-[2.5rem] leading-[1.04] font-light tracking-[-0.02em] text-balance text-ink sm:text-5xl lg:text-6xl">
              Not Just Decor. <em className="text-terracotta">A Little Piece of Creativity.</em>
            </h2>
            <p className="mt-7 max-w-lg text-lg leading-relaxed text-ink-soft">
              Every creation brings its own character, color, and charm. At Clay &amp; Crystal, creativity turns everyday spaces into something personal.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <blockquote className="mt-10 border-l-2 border-peach pl-6">
              <p className="font-serif text-2xl leading-snug text-brown italic">&ldquo;Because handmade is always special!&rdquo;</p>
              <footer className="mt-2 text-sm text-ink-soft">With love, Clay &amp; Crystal</footer>
            </blockquote>
          </Reveal>

          <ul className="mt-10 grid gap-6 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {pillars.map((p, i) => (
              <li key={p.title}>
                <Reveal delay={0.15 + i * 0.08}>
                  <p className="font-serif text-sm text-terracotta italic">0{i + 1}</p>
                  <h3 className="mt-1 font-serif text-xl text-ink">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{p.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal delay={0.3}>
            <LinkButton href="/#gallery" tone="ghost" className="mt-10">
              See the making <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </LinkButton>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
