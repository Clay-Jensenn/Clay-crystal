import { saveSubscriber } from "@/services/commerce";
import { assertSameOrigin } from "@/lib/origin";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { newsletterInput } from "@/lib/schemas";
import { handle, jsonOk, parseBody } from "@/lib/http";

export async function POST(request: Request) {
  return handle(async () => {
    assertSameOrigin(request);
    rateLimit(`newsletter:${clientIp(request)}`, 12, 10 * 60 * 1000);
    const input = parseBody(newsletterInput, await request.json());
    await saveSubscriber(input.email);
    return jsonOk({ saved: true }, 201);
  });
}
