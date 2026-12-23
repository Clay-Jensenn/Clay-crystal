import Link from "next/link";
import { AdminHeader } from "@/components/admin/AdminShell";
import { listAdminCollections } from "@/services/admin";
import { requireAdminPage } from "@/lib/admin-page";

export const instant = false;

export default async function CollectionsAdminPage() {
  await requireAdminPage();
  const collections = await listAdminCollections();
  return (
    <>
      <AdminHeader title="Collections" />
      <ul className="divide-y divide-brown/10">
        {collections.map((collection) => (
          <li key={String(collection._id)} className="flex items-center justify-between py-4">
            <div>
              <p className="font-semibold">{String(collection.name)}</p>
              <p className="text-sm text-ink-soft">{String(collection.tagline)}</p>
            </div>
            <Link href={`/admin/collections/${collection._id}`} className="text-sm font-semibold text-brown hover:underline">Edit</Link>
          </li>
        ))}
      </ul>
    </>
  );
}
