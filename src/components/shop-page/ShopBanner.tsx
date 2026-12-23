import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Gift, Hand, Palette } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { BrushBlob, InstagramIcon, Sunburst } from "@/components/ui/icons";
import { getStoreSnapshot } from "@/services/storefront";

const perks = [
  { icon: Hand, title: "Handmade in Hyderabad", text: "Shaped, painted & finished by hand" },
  { icon: Palette, title: "Customisation always yes", text: "Your colours, your combination" },
  { icon: InstagramIcon, title: "Order via Instagram DM", text: "Message us to order or customise" },
  { icon: Gift, title: "Gift-ready kits", text: "Paint-your-own boxes with ribbon" },
];

export default async function ShopBanner() {
  const { products, collections } = await getStoreSnapshot();
  return (
    <>
      <section aria-labelledby="shop-title" className="grain relative overflow-hidden bg-blush/45">
        <BrushBlob className="pointer-events-none absolute -right-48 -bottom-56 size-[38rem] text-peach/35" />
        <Sunburst className="pointer-events-none absolute top-10 left-[46%] hidden size-28 text-peach/60 lg:block" petals={18} />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pt-8 pb-14 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:pt-10 lg:pb-20">
          <div className="lg:col-span-6">
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-1.5 text-sm text-ink-soft">
                <li>
                  <Link href="/" className="transition hover:text-brown">Home</Link>
                </li>
                <li aria-hidden><ChevronRight className="size-3.5" /></li>
                <li aria-current="page" className="font-semibold text-brown">Shop</li>
              </ol>
            </nav>

            <Reveal>
              <p className="eyebrow mt-8 flex items-center gap-2.5">
                <Sunburst className="size-4" petals={12} /> The Clay &amp; Crystal shop
              </p>
              <h1 id="shop-title" className="mt-5 font-serif text-[2.8rem] leading-[1] font-light tracking-[-0.03em] text-ink sm:text-6xl xl:text-7xl">
                Handmade pieces, <em className="text-terracotta">made to be yours.</em>
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-soft">
                Gilded trinket trays, hand-poured candles, statement clocks and crochet accessories. Every piece is made by
                hand, and every colour can be customised.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <dl className="mt-9 grid max-w-md grid-cols-3 gap-4 sm:gap-8">
                {[
                  { value: products.length, label: "Handmade pieces" },
                  { value: collections.length, label: "Collections" },
                  { value: "Any", label: "Colour you like" },
                ].map((s) => (
                  <div key={s.label}>
                    <dt className="sr-only">{s.label}</dt>
                    <dd>
                      <span className="block font-serif text-3xl text-brown sm:text-4xl">{s.value}</span>
                      <span className="mt-1 block text-[0.62rem] leading-snug font-bold tracking-[0.14em] text-ink-soft uppercase sm:text-xs">{s.label}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          {/* Collage of real product photos */}
          <Reveal delay={0.15} className="relative lg:col-span-6">
            <div className="relative mx-auto h-[23rem] w-full max-w-[32rem] sm:h-[27rem] lg:ml-auto">
              <div className="absolute top-0 right-[6%] h-[88%] w-[54%] overflow-hidden rounded-t-[999px] rounded-b-[2rem] bg-beige shadow-[0_40px_80px_-40px_rgba(74,43,31,.6)]">
                <Image
                  src="/images/products/iced-coffee-candle.jpg"
                  alt="Iced Coffee candles with the clayandcrystal label"
                  fill
                  loading="eager"
                  fetchPriority="high"
                  sizes="(min-width: 1024px) 18rem, 52vw"
                  className="object-cover"
                />
              </div>
              <figure className="absolute bottom-0 left-0 w-[44%] rotate-[-5deg] rounded-[1.5rem] bg-cream p-2 shadow-[0_30px_60px_-25px_rgba(74,43,31,.6)]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.1rem]">
                  <Image src="/images/products/crochet-scrunchies.jpg" alt="Crochet ruffle scrunchies" fill sizes="(min-width: 1024px) 14rem, 42vw" className="object-cover" />
                </div>
                <figcaption className="px-1.5 pt-2 font-serif text-sm text-brown italic">New: crochet scrunchies</figcaption>
              </figure>
              <div className="absolute top-[6%] left-[8%] size-[30%] overflow-hidden rounded-full border-[5px] border-cream bg-beige shadow-lg">
                <Image src="/images/products/marble-tray-pink.jpg" alt="Rose marble trinket tray" fill sizes="10rem" className="object-cover" />
              </div>
              <span className="absolute right-0 bottom-[14%] rounded-full bg-brown px-4 py-2 text-xs font-bold tracking-[0.14em] text-cream uppercase shadow-lg">
                Customisation always yes
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Perks ribbon */}
      <section aria-label="Why shop with us" className="border-y border-brown/10 bg-cream">
        <ul className="no-scrollbar mx-auto flex max-w-7xl snap-x gap-8 overflow-x-auto px-5 py-6 sm:px-6 lg:grid lg:grid-cols-4 lg:gap-6 lg:px-8">
          {perks.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex min-w-[15rem] snap-start items-center gap-3.5">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-blush/60 text-brown">
                <Icon className="size-5" aria-hidden />
              </span>
              <span>
                <span className="block text-sm font-semibold text-ink">{title}</span>
                <span className="block text-xs text-ink-soft">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
