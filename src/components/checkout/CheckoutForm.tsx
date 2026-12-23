"use client";

import Link from "next/link";
import { useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Check, CheckCircle2, ClipboardCopy, ShieldCheck, ShoppingBag } from "lucide-react";
import CheckoutSteps from "./CheckoutSteps";
import OrderSummary from "./OrderSummary";
import { InstagramIcon, Sunburst } from "@/components/ui/icons";
import { cart } from "@/lib/cart-store";
import { orderMessage, useBag, type OrderDetails } from "@/lib/order";
import { useStoreData } from "@/components/providers/StoreData";
import { cn, isValidEmail } from "@/lib/utils";

type Errors = Partial<Record<keyof OrderDetails, string>>;

const empty: OrderDetails = { name: "", phone: "", email: "", city: "", address: "", notes: "" };

function validate(d: OrderDetails): Errors {
  const e: Errors = {};
  if (d.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!/^\+?[\d\s-]{10,15}$/.test(d.phone.trim())) e.phone = "Enter a valid phone number, e.g. 0300 1234567.";
  if (d.email.trim() && !isValidEmail(d.email)) e.email = "That email doesn't look right.";
  if (d.city.trim().length < 2) e.city = "Which city should we deliver to?";
  if (d.address.trim().length < 8) e.address = "Please add your full delivery address.";
  return e;
}

function Field({
  label,
  name,
  error,
  optional,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  optional?: boolean;
  children: (props: { id: string; "aria-invalid": boolean; "aria-describedby"?: string; className: string }) => ReactNode;
}) {
  const id = useId();
  const errId = `${id}-err`;
  return (
    <div>
      <label htmlFor={id} className="flex items-baseline justify-between text-sm font-semibold text-ink">
        {label}
        {optional && <span className="text-xs font-normal text-ink-soft">Optional</span>}
      </label>
      {children({
        id,
        "aria-invalid": !!error,
        "aria-describedby": error ? errId : undefined,
        className: cn(
          "mt-2 w-full rounded-2xl border bg-cream px-4 py-3.5 text-ink placeholder:text-ink-soft/55 transition focus:border-brown focus:outline-none focus-visible:outline-none focus:ring-4 focus:ring-blush/60",
          error ? "border-terracotta" : "border-brown/20",
        ),
      })}
      <AnimatePresence>
        {error && (
          <motion.p id={errId} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-1.5 text-sm text-terracotta" data-field={name}>
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function CheckoutForm() {
  const { site } = useStoreData();
  const { items, subtotal, onRequest } = useBag();
  // Made on first submit and reused on retries, so one order is never saved twice.
  const idempotencyKey = useRef("");
  const [details, setDetails] = useState<OrderDetails>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [placed, setPlaced] = useState<{ reference: string; message: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const [formError, setFormError] = useState("");
  const [pending, setPending] = useState(false);

  const set = (k: keyof OrderDetails) => (e: { target: { value: string } }) => {
    setDetails((d) => ({ ...d, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const found = validate(details);
    setErrors(found);
    setFormError("");
    if (Object.keys(found).length) {
      requestAnimationFrame(() => document.querySelector<HTMLElement>("[aria-invalid=true]")?.focus());
      return;
    }
    setPending(true);
    idempotencyKey.current ||= crypto.randomUUID();
    try {
      const response = await fetch("/api/order-requests", {
        method: "POST",
        headers: { "content-type": "application/json", "idempotency-key": idempotencyKey.current },
        body: JSON.stringify({ ...details, lines: items.map((item) => ({ productId: item.product.id, quantity: item.quantity })) }),
      });
      const json = (await response.json()) as { success?: boolean; data?: { reference: string }; error?: { message?: string } };
      if (!response.ok || !json.success || !json.data?.reference) {
        setFormError(json.error?.message || "We couldn't save your request. Please try again.");
        setPending(false);
        return;
      }
      const message = orderMessage(json.data.reference, items, subtotal, details);
      setPlaced({ reference: json.data.reference, message });
      void copy(message);
      cart.clear();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setFormError("We couldn't save your request. Please try again.");
      setPending(false);
    }
  };

  if (placed) {
    return (
      <div className="mx-auto max-w-3xl px-5 pt-12 pb-24 sm:px-6">
        <CheckoutSteps current={2} />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="grain relative mt-10 overflow-hidden rounded-[2rem] bg-blush/45 p-8 text-center sm:p-12">
          <Sunburst className="pointer-events-none absolute -top-16 -right-16 size-56 text-peach/40" petals={20} />
          <div className="relative">
            <span className="mx-auto grid size-16 place-items-center rounded-full bg-brown text-cream">
              <CheckCircle2 className="size-8" aria-hidden />
            </span>
            <h1 className="mt-6 font-serif text-4xl font-light text-ink sm:text-5xl">
              Almost done, <em className="text-terracotta">{details.name.split(" ")[0]}</em>!
            </h1>
            <p className="mx-auto mt-4 max-w-lg leading-relaxed text-ink-soft">
              Your order request <strong className="text-ink">{placed.reference}</strong> is ready. Send it to us on Instagram and we&rsquo;ll confirm
              pricing, payment and delivery with you there.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => copy(placed.message)}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-brown/30 bg-cream px-6 font-semibold text-brown transition hover:border-brown"
              >
                {copied ? <Check className="size-4" aria-hidden /> : <ClipboardCopy className="size-4" aria-hidden />}
                {copied ? "Order details copied" : "Copy order details"}
              </button>
              <a
                href={site.instagram.dm}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brown px-7 font-semibold text-cream transition hover:bg-ink"
              >
                <InstagramIcon className="size-4" /> Send on Instagram DM
              </a>
            </div>
            <p className="mt-4 text-xs text-ink-soft" aria-live="polite">
              {copied ? "Paste the copied message into the chat that opens." : "Copy the details below, then paste them into the chat."}
            </p>
          </div>
        </motion.div>

        <div className="mt-8 rounded-[1.5rem] border border-brown/15 bg-cream p-6">
          <p className="eyebrow">Your message</p>
          <pre className="mt-4 font-sans text-sm leading-relaxed whitespace-pre-wrap text-ink-soft">{placed.message}</pre>
        </div>
        <p className="mt-8 text-center">
          <Link href="/shop" className="text-sm font-semibold text-brown underline-offset-4 hover:underline">Continue shopping</Link>
        </p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center px-5 py-24 text-center">
        <span className="grid size-20 place-items-center rounded-full bg-blush/60 text-brown">
          <ShoppingBag className="size-9" aria-hidden />
        </span>
        <h1 className="mt-6 font-serif text-4xl font-light text-ink">Your bag is empty</h1>
        <p className="mt-3 text-ink-soft">Add a few handmade pieces before checking out.</p>
        <Link href="/shop" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-brown px-7 font-semibold text-cream transition hover:bg-ink">
          Browse the shop
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-5 pt-10 pb-24 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 border-b border-brown/10 pb-8 sm:flex-row sm:items-end">
        <div>
          <Link href="/cart" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brown hover:underline">
            <ArrowLeft className="size-4" aria-hidden /> Back to bag
          </Link>
          <h1 className="mt-4 font-serif text-5xl font-light tracking-[-0.02em] text-ink sm:text-6xl">Checkout</h1>
        </div>
        <CheckoutSteps current={1} />
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-14">
        <form noValidate onSubmit={submit} className="space-y-10 lg:col-span-7" aria-label="Delivery details">
          <fieldset>
            <legend className="font-serif text-2xl text-ink">
              <span className="mr-2 font-serif text-base text-terracotta italic">01</span> Contact
            </legend>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Field label="Full name" name="name" error={errors.name}>
                  {(p) => <input {...p} name="name" autoComplete="name" value={details.name} onChange={set("name")} placeholder="Ayesha Khan" />}
                </Field>
              </div>
              <Field label="Phone / WhatsApp" name="phone" error={errors.phone}>
                {(p) => <input {...p} name="phone" type="tel" inputMode="tel" autoComplete="tel" value={details.phone} onChange={set("phone")} placeholder="0300 1234567" />}
              </Field>
              <Field label="Email" name="email" error={errors.email} optional>
                {(p) => <input {...p} name="email" type="email" autoComplete="email" value={details.email} onChange={set("email")} placeholder="you@example.com" />}
              </Field>
            </div>
          </fieldset>

          <fieldset>
            <legend className="font-serif text-2xl text-ink">
              <span className="mr-2 font-serif text-base text-terracotta italic">02</span> Delivery
            </legend>
            <div className="mt-6 grid gap-5">
              <Field label="City" name="city" error={errors.city}>
                {(p) => <input {...p} name="city" autoComplete="address-level2" value={details.city} onChange={set("city")} placeholder="Hyderabad" />}
              </Field>
              <Field label="Full address" name="address" error={errors.address}>
                {(p) => <textarea {...p} name="address" rows={3} autoComplete="street-address" value={details.address} onChange={set("address")} placeholder="House, street, area" />}
              </Field>
            </div>
          </fieldset>

          <fieldset>
            <legend className="font-serif text-2xl text-ink">
              <span className="mr-2 font-serif text-base text-terracotta italic">03</span> Personal touches
            </legend>
            <div className="mt-6">
              <Field label="Colours, customisation or gift note" name="notes" optional>
                {(p) => <textarea {...p} name="notes" rows={4} value={details.notes} onChange={set("notes")} placeholder="e.g. the marble tray in lilac & gold, gift-wrapped for a birthday" />}
              </Field>
            </div>
          </fieldset>

          <div className="rounded-[1.5rem] bg-cream-deep/70 p-5 text-sm leading-relaxed text-ink-soft">
            <p className="flex items-center gap-2 font-semibold text-ink">
              <ShieldCheck className="size-4 text-sage" aria-hidden /> How ordering works
            </p>
            <p className="mt-2">
              No payment is taken here. When you place your request we prepare a message with your order, which you send to{" "}
              {site.instagram.handle} on Instagram. We then confirm pricing, payment and delivery with you directly.
            </p>
          </div>

          {formError && <p className="text-sm text-terracotta" role="alert">{formError}</p>}
          <button type="submit" disabled={pending} className="flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-brown text-lg font-semibold text-cream shadow-[0_14px_34px_-14px_rgba(117,67,47,.7)] transition hover:bg-ink active:scale-[0.99] disabled:opacity-60">
            {pending ? "Saving your request…" : "Place order request"}
          </button>
          <p className="text-center text-xs text-ink-soft">
            By placing a request you agree to our{" "}
            <Link href="/terms" className="underline underline-offset-2 hover:text-brown">terms</Link> and{" "}
            <Link href="/privacy" className="underline underline-offset-2 hover:text-brown">privacy policy</Link>.
          </p>
        </form>

        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <OrderSummary items={items} subtotal={subtotal} onRequest={onRequest} showItems />
          </div>
        </div>
      </div>
    </div>
  );
}
