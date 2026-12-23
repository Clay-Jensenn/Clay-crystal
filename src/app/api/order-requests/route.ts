import { placeOrderRequest } from "@/services/commerce";
import { assertSameOrigin } from "@/lib/origin";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { orderRequestInput } from "@/lib/schemas";
import { handle, jsonOk, parseBody } from "@/lib/http";

export async function POST(request: Request) {
  return handle(async () => {
    assertSameOrigin(request);
    rateLimit(`order:${clientIp(request)}`, 12, 10 * 60 * 1000);
    const input = parseBody(orderRequestInput, await request.json());
    const key = request.headers.get("idempotency-key")?.slice(0, 80) || undefined;
    const order = await placeOrderRequest({ ...input, idempotencyKey: key });
    return jsonOk({ reference: order.reference, subtotal: order.subtotal }, 201);
  });
}
