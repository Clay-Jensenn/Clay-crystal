import Link from "next/link";
import { AdminHeader } from "@/components/admin/AdminShell";
import { listPolicies } from "@/services/admin";
import { requireAdminPage } from "@/lib/admin-page";

export const instant = false;

export default async function PoliciesPage() {
  await requireAdminPage();
  const policies = await listPolicies();
  return (
    <>
      <AdminHeader title="Policies" />
      <ul className="divide-y divide-brown/10">
        {policies.map((policy) => (
          <li key={String(policy._id)} className="flex items-center justify-between py-4">
            <span className="font-semibold">{String(policy.title)}</span>
            <Link href={`/admin/policies/${policy._id}`} className="text-sm font-semibold text-brown hover:underline">Edit</Link>
          </li>
        ))}
      </ul>
    </>
  );
}
