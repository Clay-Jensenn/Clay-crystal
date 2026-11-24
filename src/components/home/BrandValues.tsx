import { Brush, Hand, Palette, Sparkles } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const values = [
  {
    icon: Hand,
    title: "Handmade creativity",
    text: "Shaped, painted and finished by hand, made with lots of love, patience and attention to detail.",
  },
  {
    icon: Sparkles,
    title: "Artistic details",
    text: "Gilded edges, marbled colour and sculpted bows. The little touches turn a tray into a keepsake.",
  },
  {
    icon: Palette,
    title: "Customisation always yes",
    text: "Your colours, your combination. Send us a DM and we’ll make it yours.",
  },
  {
    icon: Brush,
    title: "Creative experiences",
    text: "Workshops where you create, paint and take home something made with your own hands.",
  },
];

export default function BrandValues() {
  return (
    <section aria-labelledby="values-heading" className="grain bg-blush/40 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          id="values-heading"
          align="center"
          eyebrow="Why Clay & Crystal"
          title={
            <>
              Small studio, <em className="text-terracotta">big heart</em>
            </>
          }
        />
        <ul className="mt-16 grid gap-px overflow-hidden rounded-[2rem] bg-brown/10 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="bg-cream">
              <Reveal delay={i * 0.08} className="group flex h-full flex-col p-8 sm:p-9">
                <span className="relative grid size-14 place-items-center rounded-full bg-blush/70 text-brown transition-transform duration-500 ease-soft group-hover:-rotate-6 group-hover:scale-110">
                  <Icon className="size-6" strokeWidth={1.5} aria-hidden />
                </span>
                <h3 className="mt-7 font-serif text-2xl text-ink">{title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">{text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
