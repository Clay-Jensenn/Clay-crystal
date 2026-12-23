import { updateSettings } from "@/services/admin";
import { requireAdmin } from "@/lib/session";
import { assertSameOrigin } from "@/lib/origin";
import { settingsInput } from "@/lib/schemas";
import { handle, jsonOk, parseBody } from "@/lib/http";

export async function PUT(request: Request) {
  return handle(async () => {
    assertSameOrigin(request);
    await requireAdmin();
    const input = parseBody(settingsInput, await request.json());
    await updateSettings(input);
    return jsonOk({ ok: true });
  });
}
