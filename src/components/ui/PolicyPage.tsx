import Link from "next/link";
import type { ReactNode } from "react";
import { Info } from "lucide-react";
import { Breadcrumbs } from "./PageHero";

export interface PolicySection {
  id: string;
  title: string;
  body: ReactNode;
}

const policies = [
  { href: "/shipping-returns", label: "Shipping & Returns" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
];

/** Long-form policy layout with a sticky table of contents. */
export default function PolicyPage({ title, updated, intro, sections, path }: { title: string; updated: string; intro: ReactNode; sections: PolicySection[]; path: string }) {
  return (
    <main id="main" className="bg-cream">
      <div className="mx-auto max-w-7xl px-5 pt-8 pb-24 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: title }]} />
        <header className="mt-10 max-w-3xl">
          <p className="eyebrow">Last updated {updated}</p>
          <h1 className="mt-4 font-serif text-5xl font-light tracking-[-0.02em] text-ink sm:text-6xl">{title}</h1>
          <div className="mt-6 text-lg leading-relaxed text-ink-soft">{intro}</div>
          <p className="mt-6 flex gap-3 rounded-2xl bg-blush/40 p-4 text-sm text-ink-soft">
            <Info className="mt-0.5 size-4 shrink-0 text-terracotta" aria-hidden />
            This page is a working draft. Clay &amp; Crystal will confirm the final wording before launch.
          </p>
        </header>

        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <nav aria-label="On this page" className="lg:sticky lg:top-28">
              <p className="text-[0.7rem] font-bold tracking-[0.16em] text-terracotta uppercase">On this page</p>
              <ol className="mt-4 space-y-2 border-l border-brown/15 text-sm">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="-ml-px block border-l border-transparent py-1 pl-4 text-ink-soft transition hover:border-brown hover:text-brown">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
              <p className="mt-10 text-[0.7rem] font-bold tracking-[0.16em] text-terracotta uppercase">Policies</p>
              <ul className="mt-4 space-y-2 text-sm">
                {policies.map((p) => (
                  <li key={p.href}>
                    <Link href={p.href} aria-current={p.href === path ? "page" : undefined} className="text-ink-soft transition hover:text-brown aria-[current=page]:font-semibold aria-[current=page]:text-brown">
                      {p.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <div className="max-w-3xl space-y-12 lg:col-span-9">
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-28">
                <h2 id={`${s.id}-h`} className="font-serif text-2xl text-ink sm:text-3xl">
                  <span className="mr-3 text-base text-terracotta italic">{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </h2>
                <div className="mt-4 space-y-4 leading-relaxed text-ink-soft [&_a]:font-semibold [&_a]:text-brown [&_a]:underline [&_a]:underline-offset-4 [&_li]:ml-5 [&_ul]:list-disc [&_ul]:space-y-2">
                  {s.body}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
