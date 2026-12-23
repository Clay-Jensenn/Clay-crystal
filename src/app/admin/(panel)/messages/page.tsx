import { AdminHeader } from "@/components/admin/AdminShell";
import { ListFilters, Pagination, readListQuery, type ListParams } from "@/components/admin/ListControls";
import { MessageActions } from "@/components/admin/ContentForms";
import { listMessages } from "@/services/admin";
import { requireAdminPage } from "@/lib/admin-page";

export const instant = false;

const MESSAGE_STATUSES = ["unread", "read"];

export default async function MessagesPage({ searchParams }: { searchParams: Promise<ListParams> }) {
  await requireAdminPage();
  const query = readListQuery(await searchParams, MESSAGE_STATUSES);
  const { items: messages, total, page, pages } = await listMessages(query);
  return (
    <>
      <AdminHeader title="Messages" />
      <ListFilters path="/admin/messages" query={query} statuses={MESSAGE_STATUSES} searchLabel="Search name, topic or message" />
      <ul className="divide-y divide-brown/10">
        {messages.map((message) => (
          <li key={String(message._id)} className="py-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-semibold">{String(message.name)} · {String(message.topic)}</p>
              <MessageActions id={String(message._id)} read={Boolean(message.read)} />
            </div>
            <p className="mt-2 max-w-2xl text-sm text-ink-soft whitespace-pre-wrap">{String(message.message)}</p>
          </li>
        ))}
      </ul>
      {messages.length === 0 && <p className="text-ink-soft">{query.q || query.status ? "No messages match." : "No messages yet."}</p>}
      <Pagination path="/admin/messages" query={query} page={page} pages={pages} total={total} />
    </>
  );
}
