import { loginAdmin } from "@/services/admin";
import { assertSameOrigin } from "@/lib/origin";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { loginInput } from "@/lib/schemas";
import { handle, jsonOk, parseBody } from "@/lib/http";

export async function POST(request: Request) {
  return handle(async () => {
    assertSameOrigin(request);
    rateLimit(`login:${clientIp(request)}`, 10, 15 * 60 * 1000);
    const input = parseBody(loginInput, await request.json());
    const admin = await loginAdmin(input.email, input.password);
    return jsonOk(admin);
  });
}
