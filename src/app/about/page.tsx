import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { LinkButton } from "@/components/ui/Button";
import { InstagramIcon, Sunburst } from "@/components/ui/icons";
import BrandValues from "@/components/home/BrandValues";
import InstagramGallery from "@/components/home/InstagramGallery";
import { getStoreSnapshot } from "@/services/storefront";

export const metadata: Metadata = {
  title: "Our Story",
  description: "Clay & Crystal makes handmade concrete decor, trinket trays, candles and creative workshops in Hyderabad, Pakistan.",
  alternates: { canonical: "/about" },
};

const process = [
  { title: "Gather", text: "Supplies, paints and little details come together in the studio.", image: "/images/gallery/packing.jpg", alt: "Behind the scenes: unpacking supplies" },
  { title: "Cast", text: "Trays, dishes and holders are cast in concrete and left to set.", image: "/images/brand/gift-kits.jpg", alt: "Unpainted concrete pieces in gift boxes" },
  { title: "Paint", text: "Each piece is painted by hand: soft marbling, deep colour or your own combination.", image: "/images/workshops/paint-table.jpg", alt: "Paints and brushes on a table" },
  { title: "Gild", text: "Gold-leaf edges and sculpted bows add the finishing details.", image: "/images/products/leaf-tray-black-gold.jpg", alt: "Charcoal leaf tray with a gold-leaf vein" },];

export default async function AboutPage() {
  const { site } = await getStoreSnapshot();
  return (
    <main id="main">
      <PageHero
        tone="beige"
        crumbs={[{ label: "Home", href: "/" }, { label: "Our Story" }]}
        eyebrow="Our handmade philosophy"
        title={
          <>
            Not just decor. <em className="text-terracotta">A little piece of creativity.</em>
          </>
        }
        intro="Every creation brings its own character, colour and charm. At Clay & Crystal, creativity turns everyday spaces into something personal."
        image={{ src: "/images/workshops/finished-pieces.jpg", alt: "Finished hand-painted concrete trays and dishes with gold-leaf edges" }}
      />

      <section aria-labelledby="story-heading" className="bg-cream py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <Reveal className="relative mx-auto w-full max-w-lg">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-beige">
              <Image src="/images/workshops/paint-station.jpg" alt="A painting station with paints, palette, pink scissors, roses and thank-you cards" fill sizes="(min-width: 1024px) 32rem, 90vw" className="object-cover" />
            </div>
            <div className="absolute -right-4 -bottom-8 max-w-[15rem] rounded-[1.5rem] bg-brown p-6 text-cream shadow-2xl sm:-right-10">
              <Sunburst className="size-7 text-peach" />
              <p className="mt-3 font-serif text-xl leading-snug italic">&ldquo;Because handmade is always special!&rdquo;</p>
            </div>
          </Reveal>
          <div>
            <SectionHeading id="story-heading" eyebrow="Who we are" title={<>Handmade in <em className="text-terracotta">Hyderabad</em></>} />
            <Reveal delay={0.1} className="mt-6 space-y-5 text-lg leading-relaxed text-ink-soft">
              <p>
                Clay &amp; Crystal is a small studio making concrete creations, aesthetic home decor and trinket trays, each one shaped, painted and
                finished by hand.
              </p>
              <p>
                Alongside the shop, we host creative workshops where you can step away from screens, explore your artistic side and take home
                something you made yourself.
              </p>
              <p>And customisation is always a yes: your colours, your combination, made just for you.</p>
            </Reveal>
            <Reveal delay={0.2} className="mt-8 flex flex-wrap gap-3">
              <LinkButton href="/shop">
                Shop the collection <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </LinkButton>
              <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-brown/30 px-7 font-semibold text-brown transition hover:border-brown">
                <InstagramIcon className="size-4" /> Follow along
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-labelledby="process-heading" className="grain bg-ink py-20 text-cream sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading id="process-heading" tone="light" eyebrow="How a piece is made" title={<>From concrete <em className="text-peach">to keepsake</em></>} />
          <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((s, i) => (
              <li key={s.title}>
                <Reveal delay={i * 0.08}>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-cream/10">
                    <Image src={s.image} alt={s.alt} fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw" className="object-cover" />
                    <span className="absolute top-4 left-4 grid size-10 place-items-center rounded-full bg-cream font-serif text-brown italic">{i + 1}</span>
                  </div>
                  <h3 className="mt-5 font-serif text-2xl">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream/70">{s.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <BrandValues />
      <InstagramGallery />
    </main>
  );
}
