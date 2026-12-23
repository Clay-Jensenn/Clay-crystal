import { updatePolicy } from "@/services/admin";
import { requireAdmin } from "@/lib/session";
import { assertSameOrigin } from "@/lib/origin";
import { policyInput } from "@/lib/schemas";
import { handle, jsonOk, parseBody } from "@/lib/http";

type Context = { params: Promise<{ slug: string }> };

export async function PUT(request: Request, context: Context) {
  return handle(async () => {
    assertSameOrigin(request);
    await requireAdmin();
    const { slug } = await context.params;
    const input = parseBody(policyInput, await request.json());
    await updatePolicy(slug, input);
    return jsonOk({ slug });
  });
}
