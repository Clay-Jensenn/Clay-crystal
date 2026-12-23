import { updateOrder } from "@/services/admin";
import { requireAdmin } from "@/lib/session";
import { assertSameOrigin } from "@/lib/origin";
import { orderUpdateInput } from "@/lib/schemas";
import { handle, jsonOk, parseBody } from "@/lib/http";

type Context = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: Context) {
  return handle(async () => {
    assertSameOrigin(request);
    await requireAdmin();
    const { id } = await context.params;
    const input = parseBody(orderUpdateInput, await request.json());
    const order = await updateOrder(id, input.status, input.internalNote);
    return jsonOk({ id: String(order._id), status: order.status });
  });
}
