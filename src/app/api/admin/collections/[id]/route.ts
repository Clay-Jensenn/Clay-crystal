import { updateCollection } from "@/services/admin";
import { requireAdmin } from "@/lib/session";
import { assertSameOrigin } from "@/lib/origin";
import { collectionInput } from "@/lib/schemas";
import { handle, jsonOk, parseBody } from "@/lib/http";

type Context = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: Context) {
  return handle(async () => {
    assertSameOrigin(request);
    await requireAdmin();
    const { id } = await context.params;
    const input = parseBody(collectionInput, await request.json());
    await updateCollection(id, input);
    return jsonOk({ id });
  });
}
