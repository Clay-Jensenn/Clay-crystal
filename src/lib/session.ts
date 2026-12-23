import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { AppError } from "@/lib/errors";
import { connectDb } from "@/lib/db";
import { AdminSessionModel, AdminUserModel } from "@/models";

export const ADMIN_COOKIE = "cc_admin";
const FOURTEEN_DAYS = 60 * 60 * 24 * 14;

export function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export async function readAdmin() {
  const jar = await cookies();
  const token = jar.get(ADMIN_COOKIE)?.value;
  if (!token) return null;
  await connectDb();
  const session = await AdminSessionModel.findOne({
    tokenHash: hashToken(token),
    expiresAt: { $gt: new Date() },
  }).lean();
  if (!session) return null;
  const user = await AdminUserModel.findById(session.adminId).lean();
  if (!user) return null;
  return { id: String(user._id), email: user.email, name: user.name, permissions: user.permissions };
}

export async function requireAdmin() {
  const admin = await readAdmin();
  if (!admin) throw new AppError("UNAUTHORIZED", "Please sign in.", 401);
  return admin;
}

export async function createSession(adminId: string) {
  const token = randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + FOURTEEN_DAYS * 1000);
  await AdminSessionModel.create({ tokenHash: hashToken(token), adminId, expiresAt });
  const jar = await cookies();
  jar.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: FOURTEEN_DAYS,
  });
}

export async function destroySession() {
  const jar = await cookies();
  const token = jar.get(ADMIN_COOKIE)?.value;
  if (token) {
    await connectDb();
    await AdminSessionModel.deleteOne({ tokenHash: hashToken(token) });
  }
  jar.set(ADMIN_COOKIE, "", { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 0 });
}
