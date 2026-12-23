"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, LoaderCircle } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { Sunburst } from "@/components/ui/icons";
import { isValidEmail } from "@/lib/utils";

type Status = "idle" | "error" | "loading" | "success";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim()) {
      setStatus("error");
      setMessage("Please enter your email address.");
      return;
    }
    if (!isValidEmail(email)) {
      setStatus("error");
      setMessage("That email doesn’t look quite right. Please check it.");
      return;
    }
    setStatus("loading");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      const json = (await response.json()) as { success?: boolean; error?: { message?: string } };
      if (!response.ok || !json.success) {
        setStatus("error");
        setMessage(json.error?.message || "We couldn't save that email. Please try again.");
        return;
      }
      setStatus("success");
      setMessage("");
    } catch {
      setStatus("error");
      setMessage("We couldn't save that email. Please try again.");
    }
  }

  return (
    <section aria-labelledby="newsletter-heading" className="bg-cream px-5 py-24 sm:px-6 sm:py-32 lg:px-8">
      <Reveal className="relative mx-auto grid max-w-6xl overflow-hidden rounded-[2.25rem] bg-peach/45 md:grid-cols-[1.1fr_1fr]">
        <div className="relative z-10 p-8 sm:p-12 lg:p-16">
          <Sunburst className="size-10 text-terracotta" petals={16} />
          <h2 id="newsletter-heading" className="mt-6 font-serif text-5xl font-light tracking-[-0.02em] text-ink sm:text-6xl">
            Stay <em className="text-terracotta">Inspired.</em>
          </h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-ink-soft">
            Discover new creations, creative ideas, and updates from Clay &amp; Crystal.
          </p>

          <AnimatePresence mode="wait" initial={false}>
            {status === "success" ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-9 flex items-center gap-4 rounded-2xl bg-cream/80 p-5"
                role="status"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brown text-cream">
                  <Check className="size-5" aria-hidden />
                </span>
                <p className="text-ink">
                  <strong className="font-semibold">You&rsquo;re on the list!</strong> We&rsquo;ll be in touch with new pieces and workshop dates.
                </p>
              </motion.div>
            ) : (
              <motion.form key="form" exit={{ opacity: 0 }} onSubmit={onSubmit} noValidate className="mt-9">
                <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                <div className="flex flex-col gap-3 sm:flex-row sm:rounded-full sm:bg-cream sm:p-1.5 sm:shadow-[0_10px_30px_-18px_rgba(74,43,31,.6)]">
                  <input
                    id="newsletter-email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === "error") setStatus("idle");
                    }}
                    aria-invalid={status === "error"}
                    aria-describedby={status === "error" ? "newsletter-error" : undefined}
                    className="h-12 min-w-0 flex-1 rounded-full bg-cream px-5 text-ink placeholder:text-ink-soft/60 focus:outline-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta sm:bg-transparent sm:focus-visible:ring-0"
                  />
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brown px-7 font-semibold text-cream transition hover:bg-ink disabled:opacity-70"
                  >
                    {status === "loading" ? <LoaderCircle className="size-4 animate-spin" aria-label="Subscribing" /> : <>Subscribe <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden /></>}
                  </button>
                </div>
                <p id="newsletter-error" className="mt-3 min-h-5 pl-5 text-sm font-medium text-[#9b2c2c]" role="alert">
                  {status === "error" ? message : ""}
                </p>
                <p className="pl-5 text-xs text-ink-soft">No spam, just little bits of creativity. Unsubscribe anytime.</p>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        <div className="relative hidden min-h-[22rem] md:block">
          <Image src="/images/products/crochet-scrunchies.jpg" alt="" fill sizes="(min-width: 768px) 45vw, 0px" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-peach/40 to-transparent" />
        </div>
      </Reveal>
    </section>
  );
}
