import { saveContact } from "@/services/commerce";
import { assertSameOrigin } from "@/lib/origin";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { contactInput } from "@/lib/schemas";
import { handle, jsonOk, parseBody } from "@/lib/http";

export async function POST(request: Request) {
  return handle(async () => {
    assertSameOrigin(request);
    rateLimit(`contact:${clientIp(request)}`, 12, 10 * 60 * 1000);
    const input = parseBody(contactInput, await request.json());
    await saveContact(input);
    return jsonOk({ saved: true }, 201);
  });
}
