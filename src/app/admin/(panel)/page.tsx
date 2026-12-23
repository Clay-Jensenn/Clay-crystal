import Link from "next/link";
import { AdminHeader } from "@/components/admin/AdminShell";
import { dashboardSummary } from "@/services/admin";
import { requireAdminPage } from "@/lib/admin-page";

export const instant = false;

export default async function DashboardPage() {
  await requireAdminPage();
  let summary: Awaited<ReturnType<typeof dashboardSummary>> | null = null;
  try {
    summary = await dashboardSummary();
  } catch {
    summary = null;
  }
  if (!summary) {
    return (
      <>
        <AdminHeader title="Dashboard" />
        <p className="max-w-lg text-ink-soft">The database is not connected. Add MONGODB_URI to .env, then run npm run seed.</p>
      </>
    );
  }
  const cards = [
    { label: "New order requests", value: summary.newOrders, href: "/admin/orders" },
    { label: "Unread messages", value: summary.unreadMessages, href: "/admin/messages" },
    { label: "Subscribers", value: summary.subscribers, href: "/admin/subscribers" },
    { label: "Products", value: summary.products, href: "/admin/products" },
  ];
  return (
    <>
      <AdminHeader title="Dashboard" />
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <li key={card.href}>
            <Link href={card.href} className="block rounded-[1.5rem] bg-cream-deep p-6 transition hover:bg-beige">
              <p className="font-serif text-4xl text-brown">{card.value}</p>
              <p className="mt-2 text-sm text-ink-soft">{card.label}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
