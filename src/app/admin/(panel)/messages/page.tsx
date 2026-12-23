import { AdminHeader } from "@/components/admin/AdminShell";
import { MessageActions } from "@/components/admin/ContentForms";
import { listMessages } from "@/services/admin";

export const instant = false;

export default async function MessagesPage() {
  const messages = await listMessages();
  return (
    <>
      <AdminHeader title="Messages" />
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
      {messages.length === 0 && <p className="text-ink-soft">No messages yet.</p>}
    </>
  );
}
