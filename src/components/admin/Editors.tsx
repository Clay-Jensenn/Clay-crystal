"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { adminSend } from "@/components/admin/api";
import { fieldClass, Notice } from "@/components/admin/AdminShell";
import type { OrderStatus } from "@/types/store";

export function CollectionForm({ id, initial }: { id: string; initial: { name: string; shortLabel: string; tagline: string; intro: string; sortOrder: number; image: { src: string; alt: string; width: number; height: number } } }) {
  const router = useRouter();
  const [value, setValue] = useState(initial);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setSaved(false);
    try {
      await adminSend(`/api/admin/collections/${id}`, "PATCH", value);
      setSaved(true);
      router.refresh();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save.");
    }
  };
  return (
    <form onSubmit={save} className="grid max-w-3xl gap-5">
      <p className="text-sm text-ink-soft">The shop filter id stays <strong>{id}</strong>.</p>
      <label className="text-sm font-semibold">Name<input className={fieldClass} value={value.name} onChange={(event) => setValue({ ...value, name: event.target.value })} /></label>
      <label className="text-sm font-semibold">Short label<input className={fieldClass} value={value.shortLabel} onChange={(event) => setValue({ ...value, shortLabel: event.target.value })} /></label>
      <label className="text-sm font-semibold">Tagline<input className={fieldClass} value={value.tagline} onChange={(event) => setValue({ ...value, tagline: event.target.value })} /></label>
      <label className="text-sm font-semibold">Introduction<textarea className={fieldClass} rows={4} value={value.intro} onChange={(event) => setValue({ ...value, intro: event.target.value })} /></label>
      <label className="text-sm font-semibold">Image address<input className={fieldClass} value={value.image.src} onChange={(event) => setValue({ ...value, image: { ...value.image, src: event.target.value } })} /></label>
      <label className="text-sm font-semibold">Image description<input className={fieldClass} value={value.image.alt} onChange={(event) => setValue({ ...value, image: { ...value.image, alt: event.target.value } })} /></label>
      <label className="text-sm font-semibold">Sort order<input className={fieldClass} type="number" value={value.sortOrder} onChange={(event) => setValue({ ...value, sortOrder: Number(event.target.value) })} /></label>
      <button className="min-h-12 w-fit rounded-full bg-brown px-6 font-semibold text-cream">Save collection</button>
      <Notice error={error} saved={saved} />
    </form>
  );
}

export function SettingsForm({ initial }: { initial: { announcements: string[]; instagram: { handle: string; url: string; dm: string }; location: string; contact: { email: string; whatsapp: string }; checkoutRequestsEnabled: boolean } }) {
  const router = useRouter();
  const [value, setValue] = useState(initial);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setSaved(false);
    try {
      await adminSend("/api/admin/settings", "PUT", { ...value, announcements: value.announcements.map((line) => line.trim()).filter(Boolean) });
      setSaved(true);
      router.refresh();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save.");
    }
  };
  return (
    <form onSubmit={save} className="grid max-w-3xl gap-5">
      <label className="text-sm font-semibold">Announcements, one per line
        <textarea className={fieldClass} rows={4} value={value.announcements.join("\n")} onChange={(event) => setValue({ ...value, announcements: event.target.value.split("\n") })} />
      </label>
      <label className="text-sm font-semibold">Instagram handle<input className={fieldClass} value={value.instagram.handle} onChange={(event) => setValue({ ...value, instagram: { ...value.instagram, handle: event.target.value } })} /></label>
      <label className="text-sm font-semibold">Instagram profile URL<input className={fieldClass} value={value.instagram.url} onChange={(event) => setValue({ ...value, instagram: { ...value.instagram, url: event.target.value } })} /></label>
      <label className="text-sm font-semibold">Instagram DM URL<input className={fieldClass} value={value.instagram.dm} onChange={(event) => setValue({ ...value, instagram: { ...value.instagram, dm: event.target.value } })} /></label>
      <label className="text-sm font-semibold">Location<input className={fieldClass} value={value.location} onChange={(event) => setValue({ ...value, location: event.target.value })} /></label>
      <label className="text-sm font-semibold">Public email<input className={fieldClass} value={value.contact.email} onChange={(event) => setValue({ ...value, contact: { ...value.contact, email: event.target.value } })} /></label>
      <label className="text-sm font-semibold">WhatsApp<input className={fieldClass} value={value.contact.whatsapp} onChange={(event) => setValue({ ...value, contact: { ...value.contact, whatsapp: event.target.value } })} /></label>
      <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={value.checkoutRequestsEnabled} onChange={(event) => setValue({ ...value, checkoutRequestsEnabled: event.target.checked })} /> Accept order requests</label>
      <button className="min-h-12 w-fit rounded-full bg-brown px-6 font-semibold text-cream">Save settings</button>
      <Notice error={error} saved={saved} />
    </form>
  );
}

export function OrderForm({ id, status, internalNote }: { id: string; status: OrderStatus; internalNote: string }) {
  const router = useRouter();
  const [value, setValue] = useState({ status, internalNote });
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setSaved(false);
    try {
      await adminSend(`/api/admin/orders/${id}`, "PATCH", value);
      setSaved(true);
      setError("");
      router.refresh();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save.");
    }
  };
  return (
    <form onSubmit={save} className="grid max-w-xl gap-4">
      <label className="text-sm font-semibold">Status
        <select className={fieldClass} value={value.status} onChange={(event) => setValue({ ...value, status: event.target.value as OrderStatus })}>
          {["new", "contacted", "confirmed", "closed", "cancelled"].map((item) => <option key={item}>{item}</option>)}
        </select>
      </label>
      <label className="text-sm font-semibold">Internal note
        <textarea className={fieldClass} rows={4} value={value.internalNote} onChange={(event) => setValue({ ...value, internalNote: event.target.value })} />
      </label>
      <button className="min-h-12 w-fit rounded-full bg-brown px-6 font-semibold text-cream">Update request</button>
      <Notice error={error} saved={saved} />
    </form>
  );
}
