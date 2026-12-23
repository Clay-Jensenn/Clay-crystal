"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { adminSend } from "@/components/admin/api";
import { fieldClass, Notice } from "@/components/admin/AdminShell";

interface Session { date: string; label: string; note?: string; sourcePost: string }
interface WorkshopValue {
  name: string;
  motto: string;
  summary: string;
  includes: string[];
  makes: string[];
  durationLabel: string;
  timeLabel: string;
  location: string;
  pricing: { label: string; amount: number }[];
  sessions: Session[];
}

export function WorkshopForm({ initial }: { initial: WorkshopValue }) {
  const router = useRouter();
  const [value, setValue] = useState(initial);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setSaved(false);
    try {
      await adminSend("/api/admin/workshop", "PUT", {
        ...value,
        includes: lines(value.includes),
        makes: lines(value.makes),
        sessions: value.sessions.filter((session) => session.label.trim()),
      });
      setSaved(true);
      setError("");
      router.refresh();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save.");
    }
  };
  return (
    <form onSubmit={save} className="grid max-w-3xl gap-5">
      <label className="text-sm font-semibold">Name<input className={fieldClass} value={value.name} onChange={(event) => setValue({ ...value, name: event.target.value })} /></label>
      <label className="text-sm font-semibold">Motto<input className={fieldClass} value={value.motto} onChange={(event) => setValue({ ...value, motto: event.target.value })} /></label>
      <label className="text-sm font-semibold">Summary<textarea className={fieldClass} rows={4} value={value.summary} onChange={(event) => setValue({ ...value, summary: event.target.value })} /></label>
      <label className="text-sm font-semibold">Includes, one per line<textarea className={fieldClass} rows={5} value={value.includes.join("\n")} onChange={(event) => setValue({ ...value, includes: event.target.value.split("\n") })} /></label>
      <label className="text-sm font-semibold">Pieces guests make, one per line<textarea className={fieldClass} rows={4} value={value.makes.join("\n")} onChange={(event) => setValue({ ...value, makes: event.target.value.split("\n") })} /></label>
      <div className="grid gap-5 sm:grid-cols-3">
        <label className="text-sm font-semibold">Duration<input className={fieldClass} value={value.durationLabel} onChange={(event) => setValue({ ...value, durationLabel: event.target.value })} /></label>
        <label className="text-sm font-semibold">Time<input className={fieldClass} value={value.timeLabel} onChange={(event) => setValue({ ...value, timeLabel: event.target.value })} /></label>
        <label className="text-sm font-semibold">Location<input className={fieldClass} value={value.location} onChange={(event) => setValue({ ...value, location: event.target.value })} /></label>
      </div>
      {value.pricing.map((price, index) => (
        <div key={index} className="grid gap-3 sm:grid-cols-2">
          <input className={fieldClass} value={price.label} onChange={(event) => setValue({ ...value, pricing: value.pricing.map((item, i) => i === index ? { ...item, label: event.target.value } : item) })} />
          <input className={fieldClass} type="number" value={price.amount} onChange={(event) => setValue({ ...value, pricing: value.pricing.map((item, i) => i === index ? { ...item, amount: Number(event.target.value) } : item) })} />
        </div>
      ))}
      <div className="space-y-3">
        {value.sessions.map((session, index) => (
          <div key={index} className="grid gap-3 rounded-2xl border border-brown/10 p-4">
            <input className={fieldClass} value={session.label} placeholder="Label" onChange={(event) => updateSession(index, { label: event.target.value })} />
            <input className={fieldClass} value={session.date} placeholder="ISO date" onChange={(event) => updateSession(index, { date: event.target.value })} />
            <input className={fieldClass} value={session.note ?? ""} placeholder="Note" onChange={(event) => updateSession(index, { note: event.target.value })} />
            <input className={fieldClass} value={session.sourcePost} placeholder="Instagram URL" onChange={(event) => updateSession(index, { sourcePost: event.target.value })} />
          </div>
        ))}
        <button type="button" className="text-sm font-semibold text-brown" onClick={() => setValue({ ...value, sessions: [...value.sessions, { date: new Date().toISOString(), label: "", note: "", sourcePost: "https://www.instagram.com/clayand_crystal/" }] })}>Add session</button>
      </div>
      <button className="min-h-12 w-fit rounded-full bg-brown px-6 font-semibold text-cream">Save workshop</button>
      <Notice error={error} saved={saved} />
    </form>
  );

  function updateSession(index: number, patch: Partial<Session>) {
    setValue({ ...value, sessions: value.sessions.map((session, i) => i === index ? { ...session, ...patch } : session) });
  }
}

function lines(values: string[]) {
  return values.map((value) => value.trim()).filter(Boolean);
}

export function FaqForm({ initial }: { initial: { id: string; title: string; items: { q: string; a: string }[] }[] }) {
  const router = useRouter();
  const [groups, setGroups] = useState(initial);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setSaved(false);
    try {
      await adminSend("/api/admin/faq", "PUT", { groups });
      setSaved(true);
      setError("");
      router.refresh();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save.");
    }
  };
  return (
    <form onSubmit={save} className="grid max-w-3xl gap-8">
      {groups.map((group, groupIndex) => (
        <fieldset key={group.id} className="grid gap-3 rounded-[1.5rem] border border-brown/10 p-5">
          <input className={fieldClass} value={group.title} onChange={(event) => setGroups(groups.map((item, i) => i === groupIndex ? { ...item, title: event.target.value } : item))} />
          {group.items.map((item, itemIndex) => (
            <div key={itemIndex} className="grid gap-2">
              <input className={fieldClass} value={item.q} onChange={(event) => updateItem(groupIndex, itemIndex, { q: event.target.value })} />
              <textarea className={fieldClass} rows={3} value={item.a} onChange={(event) => updateItem(groupIndex, itemIndex, { a: event.target.value })} />
            </div>
          ))}
        </fieldset>
      ))}
      <button className="min-h-12 w-fit rounded-full bg-brown px-6 font-semibold text-cream">Save FAQ</button>
      <Notice error={error} saved={saved} />
    </form>
  );

  function updateItem(groupIndex: number, itemIndex: number, patch: { q?: string; a?: string }) {
    setGroups(groups.map((group, i) => i === groupIndex ? { ...group, items: group.items.map((item, j) => j === itemIndex ? { ...item, ...patch } : item) } : group));
  }
}

export function PolicyForm({ slug, initial }: { slug: string; initial: { title: string; description: string; updated: string; intro: string; sections: { id: string; title: string; body: string }[] } }) {
  const router = useRouter();
  const [value, setValue] = useState(initial);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setSaved(false);
    try {
      await adminSend(`/api/admin/policies/${slug}`, "PUT", value);
      setSaved(true);
      setError("");
      router.refresh();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save.");
    }
  };
  return (
    <form onSubmit={save} className="grid max-w-3xl gap-5">
      <label className="text-sm font-semibold">Title<input className={fieldClass} value={value.title} onChange={(event) => setValue({ ...value, title: event.target.value })} /></label>
      <label className="text-sm font-semibold">Description<input className={fieldClass} value={value.description} onChange={(event) => setValue({ ...value, description: event.target.value })} /></label>
      <label className="text-sm font-semibold">Updated label<input className={fieldClass} value={value.updated} onChange={(event) => setValue({ ...value, updated: event.target.value })} /></label>
      <label className="text-sm font-semibold">Introduction<textarea className={fieldClass} rows={3} value={value.intro} onChange={(event) => setValue({ ...value, intro: event.target.value })} /></label>
      {value.sections.map((section, index) => (
        <fieldset key={section.id} className="grid gap-2">
          <label className="text-sm font-semibold">{section.title}<input className={fieldClass} value={section.title} onChange={(event) => setValue({ ...value, sections: value.sections.map((item, i) => i === index ? { ...item, title: event.target.value } : item) })} /></label>
          <textarea className={fieldClass} rows={5} value={section.body} onChange={(event) => setValue({ ...value, sections: value.sections.map((item, i) => i === index ? { ...item, body: event.target.value } : item) })} />
        </fieldset>
      ))}
      <p className="text-xs text-ink-soft">Write {"{{instagram}}"} where the Instagram link should appear.</p>
      <button className="min-h-12 w-fit rounded-full bg-brown px-6 font-semibold text-cream">Save policy</button>
      <Notice error={error} saved={saved} />
    </form>
  );
}

export function MessageActions({ id, read }: { id: string; read: boolean }) {
  const router = useRouter();
  const [error, setError] = useState("");
  return (
    <span className="flex flex-wrap items-center gap-3">
    <Notice error={error} />
    <button
      type="button"
      className="text-sm font-semibold text-brown underline-offset-2 hover:underline"
      onClick={async () => {
        setError("");
        try {
          await adminSend(`/api/admin/messages/${id}`, "PATCH", { read: !read });
          router.refresh();
        } catch (caught) {
          setError(caught instanceof Error ? caught.message : "Could not update.");
        }
      }}
    >
      {read ? "Mark unread" : "Mark read"}
    </button>
    </span>
  );
}
