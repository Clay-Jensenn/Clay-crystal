import { readFile } from "node:fs/promises";
import path from "node:path";

/**
 * Serves locally stored uploads. `next start` only serves the public files that existed at build
 * time, so anything uploaded since then is read from disk here.
 */
const TYPES: Record<string, string> = { jpg: "image/jpeg", png: "image/png", webp: "image/webp" };

export async function GET(_request: Request, context: { params: Promise<{ name: string }> }) {
  const { name } = await context.params;
  // Only the names the upload route generates, so a request can't reach other files.
  const match = /^\d+-[0-9a-f]{8}\.(jpg|png|webp)$/.exec(name);
  if (!match) return new Response("Not found", { status: 404 });
  try {
    const bytes = await readFile(path.join(process.cwd(), "public", "uploads", name));
    return new Response(bytes, {
      headers: {
        "Content-Type": TYPES[match[1]],
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
