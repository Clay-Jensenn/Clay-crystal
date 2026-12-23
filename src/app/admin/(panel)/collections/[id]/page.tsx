import { AdminHeader } from "@/components/admin/AdminShell";
import { CollectionForm } from "@/components/admin/Editors";
import { listAdminCollections } from "@/services/admin";
import { notFound } from "next/navigation";
import { requireAdminPage } from "@/lib/admin-page";

export const instant = false;

export default async function EditCollectionPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdminPage();
  const { id } = await params;
  const collections = await listAdminCollections();
  const collection = collections.find((item) => String(item._id) === id);
  if (!collection) notFound();
  return (
    <>
      <AdminHeader title={String(collection.name)} />
      <CollectionForm
        id={id}
        initial={{
          name: String(collection.name),
          shortLabel: String(collection.shortLabel),
          tagline: String(collection.tagline),
          intro: String(collection.intro),
          sortOrder: Number(collection.sortOrder ?? 0),
          image: collection.image as { src: string; alt: string; width: number; height: number },
        }}
      />
    </>
  );
}
