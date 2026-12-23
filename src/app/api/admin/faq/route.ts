import { updateFaq } from "@/services/admin";
import { requireAdmin } from "@/lib/session";
import { assertSameOrigin } from "@/lib/origin";
import { faqInput } from "@/lib/schemas";
import { handle, jsonOk, parseBody } from "@/lib/http";

export async function PUT(request: Request) {
  return handle(async () => {
    assertSameOrigin(request);
    await requireAdmin();
    const input = parseBody(faqInput, await request.json());
    await updateFaq(input.groups);
    return jsonOk({ ok: true });
  });
}
