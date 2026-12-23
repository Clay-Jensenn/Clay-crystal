import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { BrushBlob, Sunburst } from "@/components/ui/icons";
import { getStoreSnapshot } from "@/services/storefront";

export default async function NotFound() {
  const { collections } = await getStoreSnapshot();
  return (
    <main id="main" className="grain relative overflow-hidden bg-blush/40">
      <BrushBlob className="pointer-events-none absolute -bottom-56 -left-40 size-[34rem] text-peach/30" />
      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-5 py-24 text-center sm:py-32">
        <div className="relative">
          <Sunburst className="size-44 animate-spin-slow text-peach sm:size-56" petals={24} />
          <span className="absolute inset-0 grid place-items-center font-serif text-6xl font-light text-brown sm:text-7xl">404</span>
        </div>
        <h1 className="mt-8 font-serif text-4xl font-light text-ink sm:text-6xl">
          This piece <em className="text-terracotta">wasn&rsquo;t found</em>
        </h1>
        <p className="mt-5 max-w-md text-lg text-ink-soft">We couldn&rsquo;t find what you were looking for. Maybe one of these handmade collections?</p>

        <ul className="mt-10 flex flex-wrap justify-center gap-3">
          {collections.map((c) => (
            <li key={c.id}>
              <Link href={c.href} className="flex items-center gap-2.5 rounded-full bg-cream py-1.5 pr-4 pl-1.5 text-sm font-semibold text-brown shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <span className="relative size-8 overflow-hidden rounded-full bg-beige">
                  <Image src={c.image.src} alt="" fill sizes="32px" className="object-cover" />
                </span>
                {c.name}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/" className="inline-flex min-h-12 items-center rounded-full border border-brown/30 px-7 font-semibold text-brown transition hover:border-brown">
            Back home
          </Link>
          <Link href="/shop" className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-brown px-7 font-semibold text-cream transition hover:bg-ink">
            Visit the shop <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>
      </div>
    </main>
  );
}
