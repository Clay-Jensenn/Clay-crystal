import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Accordion from "@/components/ui/Accordion";
import { InstagramIcon } from "@/components/ui/icons";
import { getStoreSnapshot } from "@/services/storefront";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Ordering, customisation, delivery and workshop questions, answered by Clay & Crystal.",
  alternates: { canonical: "/faq" },
};

export default async function FaqPage() {
  const { faqGroups, site } = await getStoreSnapshot();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqGroups.flatMap((g) => g.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } }))),
  };

  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero
        tone="beige"
        crumbs={[{ label: "Home", href: "/" }, { label: "FAQ" }]}
        eyebrow="Help centre"
        title={
          <>
            Questions, <em className="text-terracotta">answered</em>
          </>
        }
        intro="Everything about ordering, customising and our workshops. Can't find what you need? Just send us a DM."
      >
        <nav aria-label="FAQ topics" className="mt-8 flex flex-wrap gap-2">
          {faqGroups.map((g) => (
            <a key={g.id} href={`#${g.id}`} className="rounded-full bg-cream/80 px-4 py-2 text-sm font-semibold text-brown backdrop-blur transition hover:bg-cream">
              {g.title}
            </a>
          ))}
        </nav>
      </PageHero>

      <div className="bg-cream py-20 sm:py-24">
        <div className="mx-auto max-w-4xl space-y-16 px-5 sm:px-6">
          {faqGroups.map((g) => (
            <section key={g.id} id={g.id} aria-labelledby={`${g.id}-h`} className="scroll-mt-28">
              <h2 id={`${g.id}-h`} className="font-serif text-3xl font-light text-ink sm:text-4xl">{g.title}</h2>
              <Accordion className="mt-6" items={g.items.map((f) => ({ title: f.q, content: f.a }))} />
            </section>
          ))}

          <div className="grain relative overflow-hidden rounded-[2rem] bg-brown p-8 text-center text-cream sm:p-12">
            <p className="font-serif text-3xl font-light">Still have a question?</p>
            <p className="mt-3 text-cream/75">We reply to every message on Instagram.</p>
            <a href={site.instagram.dm} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-cream px-7 font-semibold text-brown transition hover:bg-white">
              <InstagramIcon className="size-4" /> Message {site.instagram.handle}
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
