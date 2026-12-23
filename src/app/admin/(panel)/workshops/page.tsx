import { AdminHeader } from "@/components/admin/AdminShell";
import { WorkshopForm } from "@/components/admin/ContentForms";
import { getWorkshopAdmin } from "@/services/admin";
import { requireAdminPage } from "@/lib/admin-page";

export const instant = false;

export default async function WorkshopAdminPage() {
  await requireAdminPage();
  const workshop = await getWorkshopAdmin();
  return (
    <>
      <AdminHeader title="Workshop" />
      <WorkshopForm
        initial={{
          name: String(workshop.name),
          motto: String(workshop.motto),
          summary: String(workshop.summary),
          includes: (workshop.includes ?? []).map(String),
          makes: (workshop.makes ?? []).map(String),
          durationLabel: String(workshop.durationLabel),
          timeLabel: String(workshop.timeLabel),
          location: String(workshop.location),
          pricing: (workshop.pricing ?? []).map((price) => ({ label: String(price.label), amount: Number(price.amount) })),
          sessions: (workshop.sessions ?? []).map((session) => ({
            date: String(session.date),
            label: String(session.label),
            note: session.note ? String(session.note) : "",
            sourcePost: String(session.sourcePost),
          })),
        }}
      />
    </>
  );
}
