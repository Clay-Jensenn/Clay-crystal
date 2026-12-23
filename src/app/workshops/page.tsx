import type { Metadata } from "next";
import Image from "next/image";
import { CalendarDays, Clock, MapPin, Paintbrush, Palette, Package } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import Accordion from "@/components/ui/Accordion";
import SectionHeading from "@/components/ui/SectionHeading";
import { InstagramIcon } from "@/components/ui/icons";
import WorkshopSection from "@/components/home/WorkshopSection";
import { getStoreSnapshot } from "@/services/storefront";

export async function generateMetadata(): Promise<Metadata> {
  const { workshop: ws } = await getStoreSnapshot();
  return {
    title: "Concrete Art Workshops",
    description: `${ws.summary} ${ws.durationLabel}, all materials provided. In Hyderabad, Pakistan.`,
    alternates: { canonical: "/workshops" },
  };
}

const steps = [
  { icon: Package, title: "Pick your pieces", text: "Choose from ready-made concrete trays, coasters, candle holders, vases and keychains." },
  { icon: Palette, title: "Learn the techniques", text: "Step-by-step guidance on painting techniques and colour mixing." },
  { icon: Paintbrush, title: "Create & take home", text: "Paint at your own pace, then take everything you made home with you." },
];

const moments = [
  { src: "/images/workshops/table-setup.jpg", alt: "Workshop table set with paint trays, brushes and concrete pieces" },
  { src: "/images/workshops/paint-table.jpg", alt: "Paints and brushes laid out on the workshop table" },
  { src: "/images/workshops/finished-pieces.jpg", alt: "Finished hand-painted concrete pieces from a workshop" },
  { src: "/images/workshops/paint-station.jpg", alt: "A painting station with palette, roses and thank-you cards" },
];

export default async function WorkshopsPage() {
  const { workshop: ws, faqGroups, site } = await getStoreSnapshot();
  const faqs = faqGroups.find((g) => g.id === "workshops")?.items ?? [];

  return (
    <main id="main">
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Workshops" }]}
        eyebrow={ws.motto}
        title={
          <>
            Less screen time. <em className="text-terracotta">More hobby time.</em>
          </>
        }
        intro="Step into a creative space, explore your artistic side and enjoy making something with your own hands."
        image={{ src: "/images/workshops/evening-venue.jpg", alt: "Workshop tables set with paint trays and roses under warm lights" }}
      >
        <ul className="mt-8 flex flex-wrap gap-2.5 text-sm text-brown">
          {[
            { icon: Clock, label: ws.durationLabel },
            { icon: CalendarDays, label: ws.timeLabel },
            { icon: MapPin, label: ws.location },
          ].map(({ icon: Icon, label }) => (
            <li key={label} className="inline-flex items-center gap-2 rounded-full bg-cream/80 px-4 py-2 backdrop-blur">
              <Icon className="size-4 text-terracotta" aria-hidden /> {label}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#workshop-details" className="inline-flex min-h-12 items-center rounded-full bg-brown px-7 font-semibold text-cream transition hover:bg-ink">
            See dates & pricing
          </a>
          <a href={site.instagram.dm} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-brown/30 px-7 font-semibold text-brown transition hover:border-brown">
            <InstagramIcon className="size-4" /> DM to book
          </a>
        </div>
      </PageHero>

      <section aria-labelledby="how-heading" className="bg-cream py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading id="how-heading" align="center" eyebrow="How it works" title={<>Three steps to <em className="text-terracotta">your own piece</em></>} />
          <ol className="mt-14 grid gap-6 md:grid-cols-3">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <li key={title}>
                <Reveal delay={i * 0.1} className="relative h-full rounded-[2rem] bg-cream-deep/70 p-8 ring-1 ring-brown/10">
                  <span className="absolute top-6 right-7 font-serif text-5xl text-peach/60 italic">0{i + 1}</span>
                  <span className="grid size-14 place-items-center rounded-full bg-brown text-cream">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <h3 className="mt-6 font-serif text-2xl text-ink">{title}</h3>
                  <p className="mt-3 leading-relaxed text-ink-soft">{text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <WorkshopSection />

      <section aria-labelledby="moments-heading" className="bg-cream py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading id="moments-heading" eyebrow="From our sessions" title={<>A little mess, <em className="text-terracotta">a lot of art</em></>} />
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
            {moments.map((m, i) => (
              <Reveal key={m.src} delay={i * 0.08} className={i % 2 === 1 ? "md:translate-y-10" : ""}>
                <div className="relative aspect-[3/4] overflow-hidden rounded-[1.5rem] bg-beige">
                  <Image src={m.src} alt={m.alt} fill sizes="(min-width: 768px) 24vw, 48vw" className="object-cover transition-transform duration-[1.2s] ease-soft hover:scale-105" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="ws-faq-heading" className="bg-cream pt-10 pb-24 sm:pb-32">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-4">
            <SectionHeading id="ws-faq-heading" eyebrow="Good to know" title={<>Workshop <em className="text-terracotta">questions</em></>} />
            <p className="mt-5 text-ink-soft">Planning a private session for friends, family or a birthday? Send us a DM and we&rsquo;ll talk it through.</p>
          </div>
          <Accordion className="lg:col-span-8" items={faqs.map((f) => ({ title: f.q, content: f.a }))} defaultOpen={0} />
        </div>
      </section>
    </main>
  );
}
