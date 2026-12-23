import { notFound } from "next/navigation";
import { AdminHeader } from "@/components/admin/AdminShell";
import { PolicyForm } from "@/components/admin/ContentForms";
import { listPolicies } from "@/services/admin";
import { requireAdminPage } from "@/lib/admin-page";

export const instant = false;

export default async function EditPolicyPage({ params }: { params: Promise<{ slug: string }> }) {
  await requireAdminPage();
  const { slug } = await params;
  const policies = await listPolicies();
  const policy = policies.find((item) => String(item._id) === slug);
  if (!policy) notFound();
  return (
    <>
      <AdminHeader title={String(policy.title)} />
      <PolicyForm
        slug={slug}
        initial={{
          title: String(policy.title),
          description: String(policy.description),
          updated: String(policy.updated),
          intro: String(policy.intro),
          sections: (policy.sections ?? []).map((section) => ({ id: String(section.id), title: String(section.title), body: String(section.body) })),
        }}
      />
    </>
  );
}
