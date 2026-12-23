import { logoutAdmin } from "@/services/admin";
import { assertSameOrigin } from "@/lib/origin";
import { handle, jsonOk } from "@/lib/http";

export async function POST(request: Request) {
  return handle(async () => {
    assertSameOrigin(request);
    await logoutAdmin();
    return jsonOk({ ok: true });
  });
}
