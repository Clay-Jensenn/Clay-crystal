"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { adminSend } from "@/components/admin/api";
import { cn } from "@/lib/utils";

const groups = [
  { label: "Overview", links: [{ href: "/admin", label: "Dashboard" }] },
  { label: "Sales", links: [{ href: "/admin/orders", label: "Order requests" }, { href: "/admin/messages", label: "Messages" }] },
  { label: "Catalogue", links: [{ href: "/admin/products", label: "Products" }, { href: "/admin/collections", label: "Collections" }, { href: "/admin/workshops", label: "Workshops" }] },
  { label: "Content", links: [{ href: "/admin/faq", label: "FAQ" }, { href: "/admin/policies", label: "Policies" }] },
  { label: "Marketing", links: [{ href: "/admin/subscribers", label: "Subscribers" }] },
  { label: "Settings", links: [{ href: "/admin/settings", label: "Store settings" }, { href: "/admin/account", label: "Your account" }] },
];

export default function AdminShell({ email, children }: { email: string; children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [pending, setPending] = useState(false);

  const logout = async () => {
    setPending(true);
    await adminSend("/api/admin/logout", "POST").catch(() => undefined);
    router.replace("/admin/login");
    router.refresh();
  };

  return (
    <div className="min-h-dvh bg-cream text-ink lg:grid lg:grid-cols-[16rem_1fr]">
      <aside className="border-b border-brown/10 bg-cream-deep lg:min-h-dvh lg:border-r lg:border-b-0">
        <div className="flex items-center justify-between px-5 py-5 lg:block">
          <div>
            <p className="font-serif text-2xl text-ink">Clay & Crystal</p>
            <p className="eyebrow mt-1">Studio</p>
          </div>
          <button type="button" onClick={logout} disabled={pending} className="text-sm font-semibold text-brown underline-offset-2 hover:underline lg:mt-4">
            Sign out
          </button>
        </div>
        <p className="px-5 pb-3 text-xs text-ink-soft lg:pt-2">{email}</p>
        <nav className="flex gap-4 overflow-x-auto px-4 pb-4 lg:block lg:px-3 lg:pb-8">
          {groups.map((group) => (
            <div key={group.label} className="lg:mt-5">
              <p className="hidden px-2 text-[0.65rem] font-bold tracking-[0.16em] text-terracotta uppercase lg:block">{group.label}</p>
              <ul className="mt-2 flex gap-1 lg:block lg:space-y-1">
                {group.links.map((link) => {
                  const active = link.href === "/admin" ? pathname === "/admin" : pathname.startsWith(link.href);
                  return (
                    <li key={link.href}>
                      <Link href={link.href} className={cn("block rounded-full px-3 py-2 text-sm whitespace-nowrap", active ? "bg-brown font-semibold text-cream" : "text-ink hover:bg-beige")}>
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </aside>
      <div className="px-5 py-8 sm:px-8 lg:px-10">{children}</div>
    </div>
  );
}

export function AdminHeader({ title, action }: { title: string; action?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <h1 className="font-serif text-4xl font-light text-ink">{title}</h1>
      {action}
    </div>
  );
}

export const fieldClass = "mt-2 w-full rounded-2xl border border-brown/20 bg-cream px-4 py-3 text-ink focus:border-brown focus:outline-none focus:ring-4 focus:ring-blush/60";

export function Notice({ error, saved }: { error?: string; saved?: boolean }) {
  if (!error && !saved) return null;
  return <p className={error ? "text-sm whitespace-pre-line text-terracotta" : "text-sm text-sage"} role="status">{error || "Saved."}</p>;
}
