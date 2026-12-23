import { AdminHeader } from "@/components/admin/AdminShell";
import ProductForm from "@/components/admin/ProductForm";
import { requireAdminPage } from "@/lib/admin-page";

export const instant = false;

export default async function NewProductPage() {
  await requireAdminPage();
  return (
    <>
      <AdminHeader title="New product" />
      <ProductForm />
    </>
  );
}
