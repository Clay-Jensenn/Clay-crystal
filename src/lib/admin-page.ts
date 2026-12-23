import { redirect } from "next/navigation";
import { connection } from "next/server";
import { readAdmin } from "@/lib/session";

/**
 * Call first in every admin page, before reading data. The layout's redirect alone is not enough:
 * Next.js renders a layout and its page side by side, so the page's data would still be sent.
 */
export async function requireAdminPage() {
  await connection(); // per request, never at build time
  const admin = await readAdmin().catch(() => null);
  if (!admin) redirect("/admin/login");
  return admin;
}
