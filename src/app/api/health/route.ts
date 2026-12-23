import { connectDb, mongoUri } from "@/lib/db";
import { jsonOk, handle } from "@/lib/http";

export async function GET() {
  return handle(async () => {
    if (!mongoUri()) return jsonOk({ ok: true, database: "not-configured" });
    await connectDb();
    return jsonOk({ ok: true, database: "connected" });
  });
}
