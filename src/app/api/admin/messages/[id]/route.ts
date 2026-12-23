import { markMessage } from "@/services/admin";
import { requireAdmin } from "@/lib/session";
import { assertSameOrigin } from "@/lib/origin";
import { messageUpdateInput } from "@/lib/schemas";
import { handle, jsonOk, parseBody } from "@/lib/http";

type Context = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: Context) {
  return handle(async () => {
    assertSameOrigin(request);
    await requireAdmin();
    const { id } = await context.params;
    const input = parseBody(messageUpdateInput, await request.json());
    await markMessage(id, input.read);
    return jsonOk({ id });
  });
}
