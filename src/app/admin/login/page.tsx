import { redirect } from "next/navigation";
import LoginForm from "@/components/admin/LoginForm";
import { readAdmin } from "@/lib/session";

export const instant = false;

export default async function AdminLoginPage() {
  try {
    if (await readAdmin()) redirect("/admin");
  } catch {
    /* Database is not ready yet. The form still explains the next step. */
  }
  return <LoginForm />;
}
