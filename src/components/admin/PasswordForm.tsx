"use client";

import { useState } from "react";
import { adminSend } from "@/components/admin/api";
import { fieldClass, Notice } from "@/components/admin/AdminShell";

const empty = { currentPassword: "", newPassword: "", repeat: "" };

export function PasswordForm() {
  const [value, setValue] = useState(empty);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [pending, setPending] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setSaved(false);
    if (value.newPassword !== value.repeat) {
      setError("The two new passwords do not match.");
      return;
    }
    setPending(true);
    try {
      await adminSend("/api/admin/password", "POST", { currentPassword: value.currentPassword, newPassword: value.newPassword });
      setValue(empty);
      setSaved(true);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not change the password.");
    } finally {
      setPending(false);
    }
  };

  const field = (key: keyof typeof empty, label: string, autoComplete: string) => (
    <label className="text-sm font-semibold">
      {label}
      <input className={fieldClass} type="password" autoComplete={autoComplete} value={value[key]} onChange={(event) => setValue({ ...value, [key]: event.target.value })} required />
    </label>
  );

  return (
    <form onSubmit={submit} className="grid max-w-md gap-5">
      {field("currentPassword", "Current password", "current-password")}
      {field("newPassword", "New password, at least 8 characters", "new-password")}
      {field("repeat", "New password again", "new-password")}
      <p className="text-xs text-ink-soft">Changing it signs out every other device.</p>
      <button type="submit" disabled={pending} className="min-h-12 w-fit rounded-full bg-brown px-6 font-semibold text-cream disabled:opacity-60">Change password</button>
      <Notice error={error} saved={saved} />
    </form>
  );
}
