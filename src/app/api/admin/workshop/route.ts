import { updateWorkshop } from "@/services/admin";
import { requireAdmin } from "@/lib/session";
import { assertSameOrigin } from "@/lib/origin";
import { workshopInput } from "@/lib/schemas";
import { handle, jsonOk, parseBody } from "@/lib/http";

export async function PUT(request: Request) {
  return handle(async () => {
    assertSameOrigin(request);
    await requireAdmin();
    const input = parseBody(workshopInput, await request.json());
    await updateWorkshop(input);
    return jsonOk({ ok: true });
  });
}
