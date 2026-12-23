import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { readAdmin } from "@/lib/session";

export const instant = false;

export default async function PanelLayout({ children }: { children: ReactNode }) {
  let admin: Awaited<ReturnType<typeof readAdmin>> = null;
  try {
    admin = await readAdmin();
  } catch {
    admin = null;
  }
  if (!admin) redirect("/admin/login");
  return <AdminShell email={admin.email}>{children}</AdminShell>;
}
