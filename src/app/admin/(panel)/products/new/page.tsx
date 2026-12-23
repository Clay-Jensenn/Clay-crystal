import { AdminHeader } from "@/components/admin/AdminShell";
import ProductForm from "@/components/admin/ProductForm";

export const instant = false;

export default function NewProductPage() {
  return (
    <>
      <AdminHeader title="New product" />
      <ProductForm />
    </>
  );
}
