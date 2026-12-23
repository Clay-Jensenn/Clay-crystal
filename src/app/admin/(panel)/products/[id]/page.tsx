import { AdminHeader } from "@/components/admin/AdminShell";
import ProductForm, { type ProductFormValue } from "@/components/admin/ProductForm";
import { getAdminProduct } from "@/services/admin";
import { requireAdminPage } from "@/lib/admin-page";

export const instant = false;

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdminPage();
  const { id } = await params;
  const product = await getAdminProduct(id);
  return (
    <>
      <AdminHeader title="Edit product" />
      <ProductForm initial={product as ProductFormValue} />
    </>
  );
}
