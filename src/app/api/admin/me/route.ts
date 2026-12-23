import { connection } from "next/server";
import { readAdmin } from "@/lib/session";
import { handle, jsonOk } from "@/lib/http";
import { AppError } from "@/lib/errors";

export async function GET() {
  await connection(); // needs a real request, so skip it at build time
  return handle(async () => {
    const admin = await readAdmin();
    if (!admin) throw new AppError("UNAUTHORIZED", "Please sign in.", 401);
    return jsonOk({ email: admin.email, name: admin.name });
  });
}
