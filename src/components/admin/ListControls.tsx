import Form from "next/form";
import Link from "next/link";
import { fieldClass } from "@/components/admin/AdminShell";

export type ListParams = Record<string, string | string[] | undefined>;

export interface ListQuery {
  q: string;
  status: string;
  page: number;
}

/** Reads ?q, ?status and ?page, ignoring anything unexpected. */
export function readListQuery(params: ListParams, statuses: string[]): ListQuery {
  const first = (key: string) => {
    const value = params[key];
    return (Array.isArray(value) ? value[0] : value) ?? "";
  };
  const status = first("status");
  const page = Number(first("page"));
  return {
    q: first("q").trim().slice(0, 100),
    status: statuses.includes(status) ? status : "",
    page: Number.isInteger(page) && page > 0 ? page : 1,
  };
}

export function ListFilters({ path, query, statuses, searchLabel }: { path: string; query: ListQuery; statuses: string[]; searchLabel: string }) {
  return (
    // The key resets the inputs when the address changes, for example on "Clear".
    <Form key={`${query.q}|${query.status}`} action={path} className="mb-6 flex flex-wrap items-end gap-3">
      <label className="min-w-60 flex-1 text-sm font-semibold">
        {searchLabel}
        <input className={fieldClass} type="search" name="q" defaultValue={query.q} maxLength={100} />
      </label>
      <label className="text-sm font-semibold">
        Status
        <select className={fieldClass} name="status" defaultValue={query.status}>
          <option value="">All</option>
          {statuses.map((status) => <option key={status} value={status}>{status}</option>)}
        </select>
      </label>
      <button type="submit" className="min-h-12 rounded-full bg-brown px-6 font-semibold text-cream">Search</button>
      {(query.q || query.status) && <Link href={path} className="flex min-h-12 items-center text-sm font-semibold text-brown hover:underline">Clear</Link>}
    </Form>
  );
}

export function Pagination({ path, query, page, pages, total }: { path: string; query: ListQuery; page: number; pages: number; total: number }) {
  if (total === 0) return null;
  const href = (target: number) => {
    const params = new URLSearchParams();
    if (query.q) params.set("q", query.q);
    if (query.status) params.set("status", query.status);
    if (target > 1) params.set("page", String(target));
    return params.size ? `${path}?${params}` : path;
  };
  const button = "rounded-full border border-brown/30 px-5 py-2 text-sm font-semibold text-brown hover:border-brown";
  return (
    <nav aria-label="Pages" className="mt-8 flex flex-wrap items-center gap-4">
      {page > 1 && <Link href={href(page - 1)} className={button}>Previous</Link>}
      <p className="text-sm text-ink-soft">Page {page} of {pages} · {total} {total === 1 ? "result" : "results"}</p>
      {page < pages && <Link href={href(page + 1)} className={button}>Next</Link>}
    </nav>
  );
}
