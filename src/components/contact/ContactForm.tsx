"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ClipboardCopy } from "lucide-react";
import { InstagramIcon } from "@/components/ui/icons";
import { useStoreData } from "@/components/providers/StoreData";
import { cn } from "@/lib/utils";

const topics = ["Order question", "Custom piece", "Workshop booking", "Something else"];

/**
 * There is no backend yet, so the form composes a message the visitor copies into
 * an Instagram DM. Swap `onSubmit` for an API call once an inbox/email exists.
 */
export default function ContactForm() {
  const { site } = useStoreData();
  const [topic, setTopic] = useState(topics[0]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<{ name?: string; message?: string }>({});
  const [ready, setReady] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const next = {
      name: name.trim().length < 2 ? "Please tell us your name." : undefined,
      message: message.trim().length < 10 ? "Add a little more detail (at least 10 characters)." : undefined,
    };
    setError(next);
    if (next.name || next.message) return;
    const text = `Hi Clay & Crystal! ${topic}\n\n${message.trim()}\n\n${name.trim()}`;
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name: name.trim(), topic, message: message.trim() }),
      });
      if (!response.ok) setError({ message: "We saved a copy for Instagram, but the studio inbox didn't receive it. Please try again." });
    } catch {
      setError({ message: "We couldn't reach the studio inbox. You can still send this on Instagram." });
    }
    setReady(text);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const input = (bad?: string) =>
    cn(
      "mt-2 w-full rounded-2xl border bg-cream px-4 py-3.5 text-ink placeholder:text-ink-soft/55 transition focus:border-brown focus:outline-none focus-visible:outline-none focus:ring-4 focus:ring-blush/60",
      bad ? "border-terracotta" : "border-brown/20",
    );

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-6" aria-label="Contact form">
      <fieldset>
        <legend className="text-sm font-semibold text-ink">What&rsquo;s it about?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {topics.map((t) => (
            <label key={t} className={cn("cursor-pointer rounded-full border px-4 py-2 text-sm transition has-focus-visible:ring-4 has-focus-visible:ring-blush", topic === t ? "border-brown bg-brown text-cream" : "border-brown/20 text-brown hover:border-brown")}>
              <input type="radio" name="topic" value={t} checked={topic === t} onChange={() => setTopic(t)} className="sr-only" />
              {t}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="c-name" className="text-sm font-semibold text-ink">Your name</label>
        <input id="c-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!error.name} aria-describedby={error.name ? "c-name-err" : undefined} className={input(error.name)} />
        {error.name && <p id="c-name-err" className="mt-1.5 text-sm text-terracotta">{error.name}</p>}
      </div>

      <div>
        <label htmlFor="c-msg" className="text-sm font-semibold text-ink">Message</label>
        <textarea
          id="c-msg"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={!!error.message}
          aria-describedby={error.message ? "c-msg-err" : undefined}
          placeholder="Tell us the piece, colours or date you have in mind…"
          className={input(error.message)}
        />
        {error.message && <p id="c-msg-err" className="mt-1.5 text-sm text-terracotta">{error.message}</p>}
      </div>

      <button type="submit" className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-brown font-semibold text-cream transition hover:bg-ink">
        Prepare my message
      </button>

      <AnimatePresence>
        {ready && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-[1.5rem] bg-blush/45 p-5" role="status">
            <p className="flex items-center gap-2 font-semibold text-ink">
              {copied ? <Check className="size-4 text-sage" aria-hidden /> : <ClipboardCopy className="size-4" aria-hidden />}
              {copied ? "Message copied! Paste it into our Instagram chat." : "Your message is ready. Copy it, then send it on Instagram."}
            </p>
            <pre className="mt-3 font-sans text-sm whitespace-pre-wrap text-ink-soft">{ready}</pre>
            <a href={site.instagram.dm} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-6 text-sm font-semibold text-cream transition hover:bg-brown">
              <InstagramIcon className="size-4" /> Open Instagram chat
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}
