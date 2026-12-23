import Link from "next/link";
import { AdminHeader } from "@/components/admin/AdminShell";
import { listOrders } from "@/services/admin";

export const instant = false;

export default async function OrdersPage() {
  const orders = await listOrders();
  return (
    <>
      <AdminHeader title="Order requests" />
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
        {orders.length === 0 && <p className="py-8 text-ink-soft">No order requests yet.</p>}
      </div>
    </>
  );
}
