import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import ContactForm from "@/components/contact/ContactForm";
import { InstagramIcon } from "@/components/ui/icons";
import { getStoreSnapshot } from "@/services/storefront";

export const metadata: Metadata = {
  title: "Contact",
  description: "Questions, custom orders or workshop bookings: get in touch with Clay & Crystal on Instagram.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const { site } = await getStoreSnapshot();
  const { email, whatsapp } = site.contact;
  const channels = [
    { icon: InstagramIcon, title: "Instagram DM", value: site.instagram.handle, href: site.instagram.dm, note: "Fastest way to reach us, for orders, custom pieces & workshops" },
    { icon: MapPin, title: "Studio", value: site.location, note: "Handmade in Hyderabad" },
    { icon: Mail, title: "Email", value: email || "Coming soon", href: email ? `mailto:${email}` : undefined },
    { icon: MessageCircle, title: "WhatsApp", value: whatsapp || "Coming soon" },
  ];

  return (
    <main id="main">
      <PageHero
        tone="cream"
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        eyebrow="Say hello"
        title={
          <>
            We&rsquo;d love to <em className="text-terracotta">hear from you</em>
          </>
        }
        intro="Questions about an order, a custom colour you have in mind or a workshop booking? Send us a message."
      />

      <section aria-label="Contact options" className="bg-cream pt-6 pb-24 sm:pb-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <ul className="grid content-start gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {channels.map(({ icon: Icon, title, value, href, note }, i) => {
              const body = (
                <>
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-blush/60 text-brown">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[0.7rem] font-bold tracking-[0.16em] text-terracotta uppercase">{title}</span>
                    <span className="mt-1 block font-serif text-xl text-ink">{value}</span>
                    {note && <span className="mt-1 block text-sm text-ink-soft">{note}</span>}
                  </span>
                </>
              );
              return (
                <li key={title}>
                  <Reveal delay={i * 0.06}>
                    {href ? (
                      <a href={href} target="_blank" rel="noopener noreferrer" className="flex gap-4 rounded-[1.5rem] bg-cream-deep/70 p-5 ring-1 ring-brown/10 transition hover:-translate-y-0.5 hover:ring-brown/30">
                        {body}
                      </a>
                    ) : (
                      <div className="flex gap-4 rounded-[1.5rem] bg-cream-deep/70 p-5 ring-1 ring-brown/10">{body}</div>
                    )}
                  </Reveal>
                </li>
              );
            })}
            <li className="pt-2 text-sm text-ink-soft sm:col-span-2 lg:col-span-1">
              Looking for quick answers? Visit our <Link href="/faq" className="font-semibold text-brown underline underline-offset-4">FAQ</Link>.
            </li>
          </ul>

          <Reveal delay={0.1} className="rounded-[2rem] bg-white/60 p-6 shadow-[0_30px_70px_-40px_rgba(74,43,31,.45)] ring-1 ring-brown/10 sm:p-10 lg:col-span-7">
            <h2 className="font-serif text-3xl font-light text-ink">Send a message</h2>
            <p className="mt-2 mb-8 text-sm text-ink-soft">We&rsquo;ll prepare your message so you can send it to us on Instagram in one tap.</p>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
