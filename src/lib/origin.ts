import { AppError } from "@/lib/errors";

/** Cookie-authenticated and same-site form posts must come from this host. */
export function assertSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host) throw new AppError("FORBIDDEN", "This request was rejected.", 403);
  let originHost = "";
  try {
    originHost = new URL(origin).host;
  } catch {
    throw new AppError("FORBIDDEN", "This request was rejected.", 403);
  }
  if (originHost !== host) throw new AppError("FORBIDDEN", "This request was rejected.", 403);
}
