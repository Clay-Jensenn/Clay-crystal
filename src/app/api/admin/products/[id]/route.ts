import { deleteProduct, saveProduct } from "@/services/admin";
import { requireAdmin } from "@/lib/session";
import { assertSameOrigin } from "@/lib/origin";
import { productInput } from "@/lib/schemas";
import { handle, jsonOk, parseBody } from "@/lib/http";

type Context = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: Context) {
  return handle(async () => {
    assertSameOrigin(request);
    await requireAdmin();
    const { id } = await context.params;
    const input = parseBody(productInput, await request.json());
    await saveProduct(id, input);
    return jsonOk({ id });
  });
}

export async function DELETE(request: Request, context: Context) {
  return handle(async () => {
    assertSameOrigin(request);
    await requireAdmin();
    const { id } = await context.params;
    await deleteProduct(id);
    return jsonOk({ id });
  });
}
