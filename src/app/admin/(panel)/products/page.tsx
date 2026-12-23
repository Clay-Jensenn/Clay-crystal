import Link from "next/link";
import { AdminHeader } from "@/components/admin/AdminShell";
import { listAdminProducts } from "@/services/admin";
import { formatPrice } from "@/lib/utils";
import { requireAdminPage } from "@/lib/admin-page";

export const instant = false;

export default async function ProductsPage() {
  await requireAdminPage();
  const products = await listAdminProducts();
  return (
    <>
      <AdminHeader title="Products" action={<Link href="/admin/products/new" className="rounded-full bg-brown px-5 py-3 text-sm font-semibold text-cream">New product</Link>} />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[40rem] text-left text-sm">
          <thead className="text-xs tracking-wide text-terracotta uppercase">
            <tr><th className="py-3">Name</th><th>Collection</th><th>Price</th><th>Status</th></tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-t border-brown/10">
                <td className="py-3"><Link href={`/admin/products/${product.id}`} className="font-semibold text-brown hover:underline">{String(product.name)}</Link></td>
                <td>{String(product.category)}</td>
                <td>{formatPrice(typeof product.price === "number" ? product.price : null)}</td>
                <td>{product.published ? "Published" : "Hidden"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
