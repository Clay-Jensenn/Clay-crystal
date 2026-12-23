import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import PolicyPage from "@/components/ui/PolicyPage";
import { getStoreSnapshot } from "@/services/storefront";

export default async function PolicyRoute({ slug }: { slug: string }) {
  const { policies, site } = await getStoreSnapshot();
  const policy = policies.find((item) => item.slug === slug);
  if (!policy) notFound();
  return (
    <PolicyPage
      path={`/${policy.slug}`}
      title={policy.title}
      updated={policy.updated}
      intro={policy.intro}
      sections={policy.sections.map((section) => ({
        id: section.id,
        title: section.title,
        body: <RichText text={section.body} dm={site.instagram.dm} />,
      }))}
    />
  );
}

function RichText({ text, dm }: { text: string; dm: string }) {
  return (
    <>
      {text.split(/\n\n+/).map((paragraph, index) => (
        <p key={index}>{inline(paragraph, dm)}</p>
      ))}
    </>
  );
}

function inline(paragraph: string, dm: string) {
  const parts = paragraph.split("{{instagram}}");
  const nodes: ReactNode[] = [];
  parts.forEach((part, index) => {
    nodes.push(part);
    if (index < parts.length - 1) {
      nodes.push(
        <a key={index} href={dm} target="_blank" rel="noopener noreferrer" className="font-semibold text-brown underline underline-offset-4">
          Instagram
        </a>,
      );
    }
  });
  return nodes;
}
