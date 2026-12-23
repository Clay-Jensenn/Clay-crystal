import Image from "next/image";
import { Play } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { InstagramIcon } from "@/components/ui/icons";
import { gallery } from "@/data/gallery";
import { getStoreSnapshot } from "@/services/storefront";

export default async function InstagramGallery() {
  const { site } = await getStoreSnapshot();
  return (
    <section id="gallery" aria-labelledby="gallery-heading" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            id="gallery-heading"
            eyebrow={site.instagram.handle}
            title={
              <>
                Behind the <em className="text-terracotta">paint</em> &amp; the petals
              </>
            }
            intro="Close-ups, workshop tables, packing days and the little details, straight from our Instagram."
          />
          <Reveal delay={0.1}>
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-brown px-7 font-semibold text-cream transition hover:bg-ink"
            >
              <InstagramIcon className="size-4" /> Follow Our Creative Journey
            </a>
          </Reveal>
        </div>

        <div className="mt-14 columns-2 gap-3 sm:gap-4 md:columns-3 lg:columns-4">
          {gallery.map((item, i) => (
            <Reveal key={item.image.src} delay={(i % 4) * 0.06} className="mb-3 break-inside-avoid sm:mb-4">
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block overflow-hidden rounded-[1.25rem] bg-beige"
                aria-label={`View on Instagram: ${item.image.alt}`}
              >
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  width={item.image.width}
                  height={item.image.height}
                  sizes="(min-width: 1024px) 24vw, (min-width: 768px) 32vw, 48vw"
                  className="h-auto w-full transition-transform duration-[1.2s] ease-soft group-hover:scale-105"
                />
                <span className="absolute inset-0 grid place-items-center bg-ink/0 transition-colors duration-500 group-hover:bg-ink/35">
                  <span className="grid size-12 scale-75 place-items-center rounded-full bg-cream text-brown opacity-0 transition-all duration-500 ease-soft group-hover:scale-100 group-hover:opacity-100">
                    <InstagramIcon className="size-5" />
                  </span>
                </span>
                {item.kind === "reel" && (
                  <span className="absolute top-3 right-3 grid size-8 place-items-center rounded-full bg-ink/35 text-cream backdrop-blur" aria-hidden>
                    <Play className="ml-0.5 size-3.5 fill-current" />
                  </span>
                )}
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
