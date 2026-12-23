import { AdminHeader } from "@/components/admin/AdminShell";
import { listSubscribers } from "@/services/admin";
import { requireAdminPage } from "@/lib/admin-page";

export const instant = false;

export default async function SubscribersPage() {
  await requireAdminPage();
  const subscribers = await listSubscribers();
  return (
    <>
      <AdminHeader title="Subscribers" action={<a href="/api/admin/subscribers?format=csv" className="rounded-full border border-brown/30 px-5 py-3 text-sm font-semibold text-brown">Download CSV</a>} />
      <ul className="divide-y divide-brown/10">
        {subscribers.map((subscriber) => (
          <li key={String(subscriber._id)} className="py-3 text-sm">{String(subscriber.email)}</li>
        ))}
      </ul>
      {subscribers.length === 0 && <p className="text-ink-soft">No subscribers yet.</p>}
    </>
  );
}
