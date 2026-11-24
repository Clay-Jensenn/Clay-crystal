import Link from "next/link";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import Logo from "./Logo";
import { InstagramIcon, Sunburst } from "@/components/ui/icons";
import { collections } from "@/data/collections";
import { site } from "@/data/site";

const year = 2026;

export default function Footer() {
  const { email, whatsapp } = site.contact;

  return (
    <footer id="contact" className="grain relative overflow-hidden bg-ink text-cream/85" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">Footer</h2>
      <Sunburst className="pointer-events-none absolute -top-24 -right-24 size-[26rem] text-cream/[0.04]" petals={20} />

      <div className="relative mx-auto max-w-7xl px-5 pt-20 pb-10 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-4">
              <Logo size={64} />
              <div>
                <p className="font-serif text-2xl text-cream">Clay &amp; Crystal</p>
                <p className="mt-1 text-[0.65rem] font-bold tracking-[0.28em] text-peach uppercase">Homemade decor</p>
              </div>
            </div>
            <p className="mt-6 max-w-sm leading-relaxed text-cream/70">
              Concrete creations, aesthetic home decor and trinket trays, handmade in Pakistan, plus creative workshops
              where you make your own.
            </p>
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-cream/20 px-5 py-2.5 text-sm font-semibold text-cream transition hover:border-peach hover:text-peach"
            >
              <InstagramIcon className="size-4" /> {site.instagram.handle}
            </a>
          </div>

          <nav aria-label="Shop">
            <p className="eyebrow text-peach!">Shop</p>
            <ul className="mt-5 space-y-3">
              {collections.map((c) => (
                <li key={c.id}>
                  <Link href={`/shop?category=${c.id}`} className="transition hover:text-peach">{c.name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Explore">
            <p className="eyebrow text-peach!">Explore</p>
            <ul className="mt-5 space-y-3">
              <li><Link href="/shop" className="transition hover:text-peach">Shop all</Link></li>
              <li><Link href="/#workshops" className="transition hover:text-peach">Workshops</Link></li>
              <li><Link href="/#story" className="transition hover:text-peach">Our Story</Link></li>
              <li><Link href="/#gallery" className="transition hover:text-peach">Gallery</Link></li>
            </ul>
          </nav>

          <div>
            <p className="eyebrow text-peach!">Contact</p>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-3">
                <InstagramIcon className="mt-0.5 size-4 shrink-0 text-peach" />
                <a href={site.instagram.dm} target="_blank" rel="noopener noreferrer" className="transition hover:text-peach">
                  DM us on Instagram for orders &amp; custom pieces
                </a>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-peach" aria-hidden />
                {site.location}
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-peach" aria-hidden />
                {email ? <a href={`mailto:${email}`} className="hover:text-peach">{email}</a> : <span className="text-cream/50">Email: coming soon</span>}
              </li>
              <li className="flex gap-3">
                <MessageCircle className="mt-0.5 size-4 shrink-0 text-peach" aria-hidden />
                {whatsapp ? <span>{whatsapp}</span> : <span className="text-cream/50">WhatsApp: coming soon</span>}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-cream/10 pt-8 text-xs text-cream/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Clay &amp; Crystal. All rights reserved.</p>
          <p>Handmade with creativity, made to bring joy to your space.</p>
        </div>
      </div>
    </footer>
  );
}
