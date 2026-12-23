import { createHash, randomBytes } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { AppError } from "@/lib/errors";

export interface StoredImage {
  src: string;
  /** Known only when the storage service reports it. */
  width?: number;
  height?: number;
}

const FOLDER = "clay-and-crystal";

/**
 * Cloudinary when its three variables are set, otherwise public/uploads on this machine. Local
 * storage needs a writable disk that survives deploys, which serverless hosts such as Vercel lack.
 */
export async function storeImage(file: File, extension: string): Promise<StoredImage> {
  const cloud = process.env.CLOUDINARY_CLOUD_NAME;
  const key = process.env.CLOUDINARY_API_KEY;
  const secret = process.env.CLOUDINARY_API_SECRET;
  if (cloud && key && secret) return toCloudinary(file, cloud, key, secret);
  const name = `${Date.now()}-${randomBytes(4).toString("hex")}.${extension}`;
  const directory = path.join(process.cwd(), "public", "uploads");
  try {
    await mkdir(directory, { recursive: true });
    await writeFile(path.join(directory, name), Buffer.from(await file.arrayBuffer()));
  } catch (error) {
    console.error("Local image upload failed", error);
    throw new AppError("INTERNAL_ERROR", "This server can't save files. Add the image from your own computer, or set up Cloudinary.", 503);
  }
  return { src: `/uploads/${name}` };
}

async function toCloudinary(file: File, cloud: string, key: string, secret: string): Promise<StoredImage> {
  const timestamp = String(Math.floor(Date.now() / 1000));
  // Signed upload: SHA-1 of the signed parameters in alphabetical order, followed by the secret.
  const signature = createHash("sha1").update(`folder=${FOLDER}&timestamp=${timestamp}${secret}`).digest("hex");
  const body = new FormData();
  body.set("file", file);
  body.set("api_key", key);
  body.set("timestamp", timestamp);
  body.set("folder", FOLDER);
  body.set("signature", signature);
  const response = await fetch(`https://api.cloudinary.com/v1_1/${encodeURIComponent(cloud)}/image/upload`, { method: "POST", body });
  const json = (await response.json().catch(() => null)) as { secure_url?: string; width?: number; height?: number; error?: { message?: string } } | null;
  if (!response.ok || !json?.secure_url) {
    console.error("Cloudinary upload failed", response.status, json?.error?.message);
    throw new AppError("INTERNAL_ERROR", "The image service rejected the upload. Check the Cloudinary settings and try again.", 502);
  }
  return { src: json.secure_url, width: json.width, height: json.height };
}
