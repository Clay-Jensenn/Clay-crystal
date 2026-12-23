import { AdminHeader } from "@/components/admin/AdminShell";
import { SettingsForm } from "@/components/admin/Editors";
import { getSettingsAdmin } from "@/services/admin";
import { requireAdminPage } from "@/lib/admin-page";

export const instant = false;

export default async function SettingsPage() {
  await requireAdminPage();
  const settings = await getSettingsAdmin();
  return (
    <>
      <AdminHeader title="Store settings" />
      <SettingsForm
        initial={{
          announcements: (settings.announcements ?? []).map(String),
          instagram: {
            handle: String(settings.instagram?.handle ?? ""),
            url: String(settings.instagram?.url ?? ""),
            dm: String(settings.instagram?.dm ?? ""),
          },
          location: String(settings.location ?? ""),
          contact: { email: String(settings.contact?.email ?? ""), whatsapp: String(settings.contact?.whatsapp ?? "") },
          checkoutRequestsEnabled: settings.checkoutRequestsEnabled !== false,
        }}
      />
    </>
  );
}
