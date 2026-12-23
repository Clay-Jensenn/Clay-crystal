import Link from "next/link";
import { ListFilters, Pagination, readListQuery, type ListParams } from "@/components/admin/ListControls";
import { AdminHeader } from "@/components/admin/AdminShell";
import { listOrders } from "@/services/admin";
import { requireAdminPage } from "@/lib/admin-page";

export const instant = false;

const ORDER_STATUSES = ["new", "contacted", "confirmed", "closed", "cancelled"];

export default async function OrdersPage({ searchParams }: { searchParams: Promise<ListParams> }) {
  await requireAdminPage();
  const query = readListQuery(await searchParams, ORDER_STATUSES);
  const { items: orders, total, page, pages } = await listOrders(query);
  return (
    <>
      <AdminHeader title="Order requests" />
      <ListFilters path="/admin/orders" query={query} statuses={ORDER_STATUSES} searchLabel="Search reference, name, phone, email or city" />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[40rem] text-left text-sm">
          <thead className="text-xs tracking-wide text-terracotta uppercase"><tr><th className="py-3">Reference</th><th>Name</th><th>City</th><th>Status</th></tr></thead>
          <tbody>
            {orders.map((order) => (
              <tr key={String(order._id)} className="border-t border-brown/10">
                <td className="py-3"><Link className="font-semibold text-brown hover:underline" href={`/admin/orders/${order._id}`}>{String(order.reference)}</Link></td>
                <td>{String(order.name)}</td>
                <td>{String(order.city)}</td>
                <td>{String(order.status)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {orders.length === 0 && <p className="py-8 text-ink-soft">{query.q || query.status ? "No order requests match." : "No order requests yet."}</p>}
      </div>
      <Pagination path="/admin/orders" query={query} page={page} pages={pages} total={total} />
    </>
  );
}
