import { notFound } from "next/navigation";
import { AdminHeader } from "@/components/admin/AdminShell";
import { OrderForm } from "@/components/admin/Editors";
import { getOrder } from "@/services/admin";
import { formatPrice } from "@/lib/utils";
import type { OrderStatus } from "@/types/store";
import { requireAdminPage } from "@/lib/admin-page";

export const instant = false;

export default async function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdminPage();
  const { id } = await params;
  const order = await getOrder(id).catch(() => null);
  if (!order) notFound();
  return (
    <>
      <AdminHeader title={String(order.reference)} />
      <div className="grid gap-10 lg:grid-cols-[1.2fr_.8fr]">
        <div>
          <p className="text-sm text-ink-soft">{String(order.name)} · {String(order.phone)}{order.email ? ` · ${order.email}` : ""}</p>
          <p className="mt-2 text-sm">{String(order.city)}</p>
          <p className="mt-1 text-sm text-ink-soft">{String(order.address)}</p>
          {order.notes ? <p className="mt-4 text-sm">Notes: {String(order.notes)}</p> : null}
          <ul className="mt-6 divide-y divide-brown/10">
            {(order.lines ?? []).map((line) => (
              <li key={String(line.productId)} className="flex justify-between py-3 text-sm">
                <span>{String(line.name)} × {line.quantity}</span>
                <span>{formatPrice(typeof line.unitPrice === "number" ? line.unitPrice * Number(line.quantity) : null)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 font-semibold">Listed subtotal {formatPrice(Number(order.subtotal ?? 0))}</p>
        </div>
        <OrderForm id={id} status={String(order.status) as OrderStatus} internalNote={String(order.internalNote ?? "")} />
      </div>
    </>
  );
}
