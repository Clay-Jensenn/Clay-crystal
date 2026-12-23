import { AdminHeader } from "@/components/admin/AdminShell";
import { FaqForm } from "@/components/admin/ContentForms";
import { getFaqAdmin } from "@/services/admin";
import { requireAdminPage } from "@/lib/admin-page";

export const instant = false;

export default async function FaqAdminPage() {
  await requireAdminPage();
  const groups = await getFaqAdmin();
  return (
    <>
      <AdminHeader title="FAQ" />
      <FaqForm initial={(groups ?? []).map((group) => ({
        id: String(group.id),
        title: String(group.title),
        items: (group.items ?? []).map((item) => ({ q: String(item.q), a: String(item.a) })),
      }))} />
    </>
  );
}
