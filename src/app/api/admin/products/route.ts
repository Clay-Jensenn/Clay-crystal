import { saveProduct } from "@/services/admin";
import { requireAdmin } from "@/lib/session";
import { assertSameOrigin } from "@/lib/origin";
import { productInput } from "@/lib/schemas";
import { handle, jsonOk, parseBody } from "@/lib/http";

export async function POST(request: Request) {
  return handle(async () => {
    assertSameOrigin(request);
    await requireAdmin();
    const input = parseBody(productInput, await request.json());
    const id = await saveProduct(null, input);
    return jsonOk({ id }, 201);
  });
}
