import { randomBytes } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { requireAdmin } from "@/lib/session";
import { assertSameOrigin } from "@/lib/origin";
import { AppError } from "@/lib/errors";
import { handle, jsonOk } from "@/lib/http";

const TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};
const MAX = 5 * 1024 * 1024;

export async function POST(request: Request) {
  return handle(async () => {
    assertSameOrigin(request);
    await requireAdmin();
    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File)) throw new AppError("VALIDATION_ERROR", "Choose an image to upload.", 400);
    const ext = TYPES[file.type];
    if (!ext) throw new AppError("VALIDATION_ERROR", "Use a JPG, PNG or WebP image.", 400);
    if (file.size > MAX) throw new AppError("VALIDATION_ERROR", "Images must be 5 MB or smaller.", 400);
    const name = `${Date.now()}-${randomBytes(4).toString("hex")}.${ext}`;
    const directory = path.join(process.cwd(), "public", "uploads");
    await mkdir(directory, { recursive: true });
    await writeFile(path.join(directory, name), Buffer.from(await file.arrayBuffer()));
    return jsonOk({ src: `/uploads/${name}` });
  });
}
