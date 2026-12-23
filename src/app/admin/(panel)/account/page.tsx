import { AdminHeader } from "@/components/admin/AdminShell";
import { PasswordForm } from "@/components/admin/PasswordForm";
import { requireAdminPage } from "@/lib/admin-page";

export const instant = false;

export default async function AccountPage() {
  await requireAdminPage();
  return (
    <>
      <AdminHeader title="Your account" />
      <PasswordForm />
    </>
  );
}
