import { connection } from "next/server";
import { listSubscribers } from "@/services/admin";
import { requireAdmin } from "@/lib/session";
import { handle } from "@/lib/http";

export async function GET(request: Request) {
  await connection(); // needs a real request, so skip it at build time
  return handle(async () => {
    await requireAdmin();
    const url = new URL(request.url);
    if (url.searchParams.get("format") !== "csv") {
      return Response.json({ success: false, error: { code: "NOT_FOUND", message: "Use format=csv." } }, { status: 404 });
    }
    const rows = await listSubscribers();
    const csv = ["email,subscribed", ...rows.map((row) => `${row.email},${new Date(row.createdAt as Date).toISOString()}`)].join("\n");
    return new Response(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": "attachment; filename=subscribers.csv",
      },
    });
  });
}
