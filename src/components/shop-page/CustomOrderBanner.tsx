import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { InstagramIcon, Sunburst } from "@/components/ui/icons";
import { getStoreSnapshot } from "@/services/storefront";

const steps = [
  { n: "01", title: "Pick a piece", text: "A tray, candle holder, clock or scrunchie from the shop." },
  { n: "02", title: "Send us a DM", text: "Share the colours or the look you love." },
  { n: "03", title: "We make it yours", text: "Handmade and finished just the way you asked." },
];

/** "How custom orders work" band, plus a cross-link to the workshops. */
export default async function CustomOrderBanner() {
  const { site } = await getStoreSnapshot();
  return (
    <section aria-labelledby="custom-heading" className="px-5 pb-24 sm:px-6 lg:px-8">
      <Reveal className="grain relative mx-auto grid max-w-7xl overflow-hidden rounded-[2.25rem] bg-ink text-cream lg:grid-cols-[1.25fr_1fr]">
        <Sunburst className="pointer-events-none absolute -top-20 left-[38%] size-72 text-cream/[0.05]" petals={22} />
        <div className="relative p-8 sm:p-12 lg:p-14">
          <p className="eyebrow text-peach!">Customisation always yes</p>
          <h2 id="custom-heading" className="mt-4 font-serif text-4xl leading-tight font-light sm:text-5xl">
            Can&rsquo;t find your colour? <em className="text-peach">Let&rsquo;s make it.</em>
          </h2>
          <ol className="mt-10 grid gap-6 sm:grid-cols-3">
            {steps.map((s) => (
              <li key={s.n}>
                <span className="font-serif text-sm text-peach italic">{s.n}</span>
                <p className="mt-1 font-serif text-xl">{s.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-cream/70">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href={site.instagram.dm} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-cream px-7 font-semibold text-brown transition hover:bg-white">
              <InstagramIcon className="size-4" /> Start a custom order
            </a>
            <Link href="/workshops" className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-cream/30 px-7 font-semibold text-cream transition hover:border-cream">
              Or paint your own at a workshop <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
        </div>
        <div className="relative min-h-[18rem] lg:min-h-full">
          <Image src="/images/workshops/finished-pieces.jpg" alt="Hand-painted concrete trays and dishes with gold-leaf edges" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent lg:bg-gradient-to-r lg:from-ink/50" />
        </div>
      </Reveal>
    </section>
  );
}
