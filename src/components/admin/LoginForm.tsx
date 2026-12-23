"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { adminSend } from "@/components/admin/api";
import { fieldClass, Notice } from "@/components/admin/AdminShell";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setPending(true);
    setError("");
    try {
      await adminSend("/api/admin/login", "POST", { email, password });
      router.replace("/admin");
      router.refresh();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not sign in.");
      setPending(false);
    }
  };

  return (
    <main className="grid min-h-dvh place-items-center bg-cream px-5">
      <form onSubmit={submit} className="w-full max-w-md rounded-[2rem] bg-cream-deep p-8">
        <p className="eyebrow">Studio</p>
        <h1 className="mt-3 font-serif text-4xl font-light text-ink">Sign in</h1>
        <p className="mt-3 text-sm text-ink-soft">For the Clay & Crystal team. Customers do not use this page.</p>
        <label className="mt-8 block text-sm font-semibold">Email
          <input className={fieldClass} type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} required />
        </label>
        <label className="mt-4 block text-sm font-semibold">Password
          <input className={fieldClass} type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required />
        </label>
        <button type="submit" disabled={pending} className="mt-6 flex min-h-12 w-full items-center justify-center rounded-full bg-brown font-semibold text-cream hover:bg-ink disabled:opacity-60">
          {pending ? "Signing in…" : "Sign in"}
        </button>
        <div className="mt-3"><Notice error={error} /></div>
      </form>
    </main>
  );
}
