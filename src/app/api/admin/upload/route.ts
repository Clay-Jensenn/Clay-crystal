import { requireAdmin } from "@/lib/session";
import { assertSameOrigin } from "@/lib/origin";
import { AppError } from "@/lib/errors";
import { storeImage } from "@/lib/image-storage";
import { handle, jsonOk } from "@/lib/http";

const TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};
// Hosted functions cap request bodies (4.5 MB on Vercel), so stay under that.
const MAX = 4 * 1024 * 1024;

export async function POST(request: Request) {
  return handle(async () => {
    assertSameOrigin(request);
    await requireAdmin();
    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File)) throw new AppError("VALIDATION_ERROR", "Choose an image to upload.", 400);
    const ext = TYPES[file.type];
    if (!ext) throw new AppError("VALIDATION_ERROR", "Use a JPG, PNG or WebP image.", 400);
    if (file.size > MAX) throw new AppError("VALIDATION_ERROR", "Images must be 4 MB or smaller.", 400);
    return jsonOk(await storeImage(file, ext));
  });
}
