"use client";

import Image from "next/image";
import { useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CalendarDays, Clock, MapPin, Play, Sparkles } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { InstagramIcon, Sunburst } from "@/components/ui/icons";
import { workshopReels } from "@/data/workshops";
import { useStoreData } from "@/components/providers/StoreData";
import { formatPrice } from "@/lib/utils";

// "Now" is read once on the client so past sessions are never shown as upcoming,
// without a server/client hydration mismatch.
const clientNow = typeof window === "undefined" ? null : Date.now();
const useNow = () => useSyncExternalStore(() => () => {}, () => clientNow, () => null);

export default function WorkshopSection() {
  const { workshop: ws, site } = useStoreData();
  const now = useNow();
  const upcoming = now === null ? [] : ws.sessions.filter((s) => new Date(s.date).getTime() > now);
  const past = now === null ? ws.sessions : ws.sessions.filter((s) => new Date(s.date).getTime() <= now);

  return (
    <section id="workshops" aria-labelledby="workshops-heading" className="grain relative overflow-hidden bg-brown py-24 text-cream sm:py-32">
      <Sunburst className="pointer-events-none absolute -bottom-40 -left-32 size-[30rem] text-cream/[0.05]" petals={22} />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="workshops-heading"
            tone="light"
            eyebrow="Workshops & creative experiences"
            title={
              <>
                Less Screen Time. <em className="text-peach">More Hobby Time.</em>
              </>
            }
            intro="Step into a creative space, explore your artistic side, and enjoy the experience of making something with your own hands."
          />
          <Reveal delay={0.1} className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <a href="#workshop-details" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-cream px-7 font-semibold text-brown transition hover:bg-white">
              Explore Workshops
            </a>
            <a
              href={site.instagram.dm}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-cream/35 px-7 font-semibold text-cream transition hover:border-cream hover:bg-cream/10"
            >
              <InstagramIcon className="size-4" /> Enquire on Instagram
            </a>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Reel frames */}
          <div className="min-w-0 lg:col-span-7">
            <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0">
              {workshopReels.map((r, i) => (
                <motion.a
                  key={r.href}
                  href={r.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className={`group relative block aspect-[9/16] w-[62vw] max-w-[16rem] shrink-0 snap-center overflow-hidden rounded-[1.75rem] bg-ink/40 ring-1 ring-cream/15 sm:w-auto sm:max-w-none ${i === 1 ? "sm:translate-y-10" : ""}`}
                  aria-label={`Watch reel on Instagram: ${r.caption}`}
                >
                  <Image src={r.image.src} alt={r.image.alt} fill sizes="(min-width: 640px) 18vw, 62vw" className="object-cover transition-transform duration-[1.2s] ease-soft group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-ink/10" />
                  <span className="absolute top-4 right-4 grid size-10 place-items-center rounded-full bg-cream/25 text-cream backdrop-blur-md transition group-hover:bg-cream group-hover:text-brown">
                    <Play className="ml-0.5 size-4 fill-current" aria-hidden />
                  </span>
                  <p className="absolute inset-x-4 bottom-4 font-serif text-lg leading-tight text-cream italic">{r.caption}</p>
                </motion.a>
              ))}
            </div>

            <Reveal className="mt-16 grid grid-cols-2 gap-4 sm:mt-20 sm:grid-cols-4">
              {[
                { icon: Sparkles, label: "Materials", value: "All provided" },
                { icon: Clock, label: "Session", value: ws.durationLabel },
                { icon: MapPin, label: "Venue", value: "Pop Up Hyd" },
                { icon: CalendarDays, label: "Next date", value: upcoming[0] ? upcoming[0].label.split(",")[1] : "On Instagram" },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="rounded-2xl border border-cream/15 p-4">
                  <Icon className="size-5 text-peach" aria-hidden />
                  <p className="mt-3 text-[0.68rem] font-bold tracking-[0.18em] text-cream/60 uppercase">{label}</p>
                  <p className="mt-1 font-serif text-lg text-cream">{value}</p>
                </div>
              ))}
            </Reveal>
          </div>

          {/* Details card */}
          <Reveal delay={0.1} className="min-w-0 lg:col-span-5">
            <article id="workshop-details" className="rounded-[2rem] bg-cream p-7 text-ink shadow-[0_40px_80px_-40px_rgba(0,0,0,.6)] sm:p-9">
              <p className="eyebrow">{ws.motto}</p>
              <h3 className="mt-3 font-serif text-3xl font-light sm:text-4xl">{ws.name}</h3>
              <p className="mt-4 leading-relaxed text-ink-soft">{ws.summary}</p>

              <p className="mt-7 text-xs font-bold tracking-[0.18em] text-terracotta uppercase">What you&rsquo;ll paint</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {ws.makes.map((m) => (
                  <li key={m} className="rounded-full bg-blush/60 px-3.5 py-1.5 text-sm text-brown">{m}</li>
                ))}
              </ul>

              <p className="mt-7 text-xs font-bold tracking-[0.18em] text-terracotta uppercase">What&rsquo;s included</p>
              <ul className="mt-3 space-y-2 text-sm text-ink-soft">
                {ws.includes.map((it) => (
                  <li key={it} className="flex gap-2.5">
                    <Sunburst className="mt-0.5 size-3.5 shrink-0 text-peach" petals={10} />
                    {it}
                  </li>
                ))}
              </ul>

              <div className="mt-8 grid grid-cols-2 gap-3 border-t border-brown/15 pt-6">
                {ws.pricing.map((p) => (
                  <div key={p.label} className="rounded-2xl bg-beige/70 p-4">
                    <p className="text-xs text-ink-soft">{p.label}</p>
                    <p className="mt-1 font-serif text-2xl text-brown">{formatPrice(p.amount)}</p>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-xs text-ink-soft">
                Pricing from the November 2026 sessions, {ws.timeLabel} at {ws.location}. New dates and prices are announced on Instagram.
              </p>

              {upcoming.length > 0 ? (
                <div className="mt-6 rounded-2xl border border-terracotta/30 p-4">
                  <p className="text-xs font-bold tracking-[0.18em] text-terracotta uppercase">Upcoming</p>
                  {upcoming.map((s) => (
                    <p key={s.date} className="mt-1 font-serif text-lg">{s.label}</p>
                  ))}
                </div>
              ) : (
                <div className="mt-6 rounded-2xl border border-dashed border-terracotta/40 p-4 text-sm">
                  <p className="font-semibold text-brown">Next session coming soon</p>
                  <p className="mt-1 text-ink-soft">Follow along or send a DM to hear first when booking opens.</p>
                </div>
              )}

              {past.length > 0 && (
                <div className="mt-5">
                  <p className="text-xs font-bold tracking-[0.18em] text-ink-soft/70 uppercase">Past sessions</p>
                  <ul className="mt-2 space-y-1.5 text-sm text-ink-soft">
                    {past.map((s) => (
                      <li key={s.date}>
                        <a href={s.sourcePost} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 hover:text-brown">
                          {s.label}
                          {s.note && <span className="text-ink-soft/70">· {s.note}</span>}
                          <ArrowUpRight className="size-3.5 opacity-0 transition group-hover:opacity-100" aria-hidden />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <a
                href={site.instagram.dm}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 flex min-h-12 items-center justify-center gap-2 rounded-full bg-brown font-semibold text-cream transition hover:bg-ink"
              >
                <InstagramIcon className="size-4" /> DM to book or enquire
              </a>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
