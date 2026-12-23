import { changePassword } from "@/services/admin";
import { requireAdmin } from "@/lib/session";
import { assertSameOrigin } from "@/lib/origin";
import { rateLimit } from "@/lib/rate-limit";
import { passwordChangeInput } from "@/lib/schemas";
import { handle, jsonOk, parseBody } from "@/lib/http";

export async function POST(request: Request) {
  return handle(async () => {
    assertSameOrigin(request);
    const admin = await requireAdmin();
    rateLimit(`password:${admin.id}`, 10, 15 * 60 * 1000);
    const input = parseBody(passwordChangeInput, await request.json());
    await changePassword(admin.id, input.currentPassword, input.newPassword);
    return jsonOk({});
  });
}
