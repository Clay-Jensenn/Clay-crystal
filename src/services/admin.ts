import { revalidateStorefront } from "@/services/storefront";
import { connectDb } from "@/lib/db";
import { AppError } from "@/lib/errors";
import { hashPassword, verifyPassword } from "@/lib/password";
import { createSession, destroySession } from "@/lib/session";
import {
  AdminSessionModel,
  AdminUserModel,
  CollectionModel,
  ContactMessageModel,
  FaqModel,
  OrderRequestModel,
  PolicyModel,
  ProductModel,
  SettingsModel,
  SubscriberModel,
  WorkshopModel,
} from "@/models";
import type { OrderStatus } from "@/types/store";
import type { ProductInput } from "@/lib/schemas";

const LOCK_AFTER = 8;
const LOCK_MS = 15 * 60 * 1000;

export async function loginAdmin(email: string, password: string) {
  await connectDb();
  const user = await AdminUserModel.findOne({ email: email.toLowerCase() });
  if (!user) throw new AppError("UNAUTHORIZED", "Those sign-in details are not right.", 401);
  if (user.lockedUntil && user.lockedUntil.getTime() > Date.now()) {
    throw new AppError("RATE_LIMITED", "This account is locked for a few minutes. Try again shortly.", 429);
  }
  const ok = await verifyPassword(password, user.passwordHash);
  if (!ok) {
    user.failedAttempts += 1;
    if (user.failedAttempts >= LOCK_AFTER) {
      user.lockedUntil = new Date(Date.now() + LOCK_MS);
      user.failedAttempts = 0;
    }
    await user.save();
    throw new AppError("UNAUTHORIZED", "Those sign-in details are not right.", 401);
  }
  user.failedAttempts = 0;
  user.lockedUntil = null;
  await user.save();
  await createSession(String(user._id));
  return { email: user.email, name: user.name };
}

export async function changePassword(adminId: string, currentPassword: string, newPassword: string) {
  await connectDb();
  const user = await AdminUserModel.findById(adminId);
  if (!user) throw new AppError("UNAUTHORIZED", "Please sign in.", 401);
  if (!(await verifyPassword(currentPassword, user.passwordHash))) {
    throw new AppError("VALIDATION_ERROR", "The current password is not right.", 400);
  }
  user.passwordHash = await hashPassword(newPassword);
  await user.save();
  // End every session, then start a fresh one for this browser.
  await AdminSessionModel.deleteMany({ adminId: user._id });
  await createSession(String(user._id));
}

export async function logoutAdmin() {
  await destroySession();
}

export async function dashboardSummary() {
  await connectDb();
  const [newOrders, unreadMessages, subscribers, products] = await Promise.all([
    OrderRequestModel.countDocuments({ status: "new" }),
    ContactMessageModel.countDocuments({ read: false }),
    SubscriberModel.countDocuments(),
    ProductModel.countDocuments({ deletedAt: null }),
  ]);
  return { newOrders, unreadMessages, subscribers, products };
}

export async function listAdminProducts() {
  await connectDb();
  const docs = await ProductModel.find({ deletedAt: null }).sort({ updatedAt: -1 }).lean();
  return docs.map(serializeProduct);
}

export async function getAdminProduct(id: string) {
  await connectDb();
  const doc = await ProductModel.findOne({ _id: id, deletedAt: null }).lean();
  if (!doc) throw new AppError("NOT_FOUND", "Product not found.", 404);
  return serializeProduct(doc);
}

export async function saveProduct(id: string | null, input: ProductInput) {
  await connectDb();
  const slugTaken = await ProductModel.findOne({ slug: input.slug, deletedAt: null, ...(id ? { _id: { $ne: id } } : {}) }).lean();
  if (slugTaken) throw new AppError("CONFLICT", "Another product already uses that address.", 409);
  const payload = { ...input, price: input.price, badge: input.badge, material: input.material };
  if (!id) {
    const nextId = `p-${input.slug}`;
    await ProductModel.create({ _id: nextId, ...payload, deletedAt: null });
    revalidateStorefront();
    return nextId;
  }
  const updated = await ProductModel.findOneAndUpdate({ _id: id, deletedAt: null }, payload, { new: true });
  if (!updated) throw new AppError("NOT_FOUND", "Product not found.", 404);
  revalidateStorefront();
  return id;
}

export async function deleteProduct(id: string) {
  await connectDb();
  const updated = await ProductModel.findOneAndUpdate({ _id: id, deletedAt: null }, { deletedAt: new Date(), published: false });
  if (!updated) throw new AppError("NOT_FOUND", "Product not found.", 404);
  revalidateStorefront();
}

export async function listAdminCollections() {
  await connectDb();
  return CollectionModel.find().sort({ sortOrder: 1 }).lean();
}

export async function updateCollection(id: string, input: { name: string; shortLabel: string; tagline: string; intro: string; sortOrder: number; image: { src: string; alt: string; width: number; height: number } }) {
  await connectDb();
  const updated = await CollectionModel.findByIdAndUpdate(id, input, { new: true });
  if (!updated) throw new AppError("NOT_FOUND", "Collection not found.", 404);
  revalidateStorefront();
}

export async function getWorkshopAdmin() {
  await connectDb();
  const doc = await WorkshopModel.findById("concrete-art-workshop").lean();
  if (!doc) throw new AppError("NOT_FOUND", "Workshop not found. Run the seed script.", 404);
  return doc;
}

export async function updateWorkshop(input: unknown) {
  await connectDb();
  const updated = await WorkshopModel.findByIdAndUpdate("concrete-art-workshop", input as Record<string, unknown>, { new: true });
  if (!updated) throw new AppError("NOT_FOUND", "Workshop not found.", 404);
  revalidateStorefront();
}

export async function getFaqAdmin() {
  await connectDb();
  const doc = await FaqModel.findById("faq").lean();
  if (!doc) throw new AppError("NOT_FOUND", "FAQ not found. Run the seed script.", 404);
  return doc.groups;
}

export async function updateFaq(groups: unknown) {
  await connectDb();
  await FaqModel.findByIdAndUpdate("faq", { groups });
  revalidateStorefront();
}

export async function listPolicies() {
  await connectDb();
  return PolicyModel.find().lean();
}

export async function updatePolicy(slug: string, input: { title: string; description: string; updated: string; intro: string; sections: { id: string; title: string; body: string }[] }) {
  await connectDb();
  const updated = await PolicyModel.findByIdAndUpdate(slug, input, { new: true });
  if (!updated) throw new AppError("NOT_FOUND", "Policy not found.", 404);
  revalidateStorefront();
}

export const PAGE_SIZE = 25;

/** Case-insensitive "contains" match across several fields, with the search text taken literally. */
function searchFilter(q: string, fields: string[]) {
  if (!q) return {};
  const pattern = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
  return { $or: fields.map((field) => ({ [field]: pattern })) };
}

/** Keeps a requested page inside the range that exists for `total` results. */
function paginate(total: number, requested: number) {
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(Math.max(1, requested), pages);
  return { total, pages, page, skip: (page - 1) * PAGE_SIZE };
}

export async function listOrders({ q, status, page }: { q: string; status: string; page: number }) {
  await connectDb();
  const filter = { ...searchFilter(q, ["reference", "name", "phone", "email", "city"]), ...(status ? { status } : {}) };
  const info = paginate(await OrderRequestModel.countDocuments(filter), page);
  const items = await OrderRequestModel.find(filter).sort({ createdAt: -1, _id: -1 }).skip(info.skip).limit(PAGE_SIZE).lean();
  return { ...info, items };
}

export async function getOrder(id: string) {
  await connectDb();
  const doc = await OrderRequestModel.findById(id).lean();
  if (!doc) throw new AppError("NOT_FOUND", "Order request not found.", 404);
  return doc;
}

export async function updateOrder(id: string, status: OrderStatus, internalNote: string) {
  await connectDb();
  const updated = await OrderRequestModel.findByIdAndUpdate(id, { status, internalNote }, { new: true }).lean();
  if (!updated) throw new AppError("NOT_FOUND", "Order request not found.", 404);
  return updated;
}

export async function listMessages({ q, status, page }: { q: string; status: string; page: number }) {
  await connectDb();
  const filter = {
    ...searchFilter(q, ["name", "topic", "message"]),
    ...(status === "unread" ? { read: false } : status === "read" ? { read: true } : {}),
  };
  const info = paginate(await ContactMessageModel.countDocuments(filter), page);
  const items = await ContactMessageModel.find(filter).sort({ createdAt: -1, _id: -1 }).skip(info.skip).limit(PAGE_SIZE).lean();
  return { ...info, items };
}

export async function markMessage(id: string, read: boolean) {
  await connectDb();
  const updated = await ContactMessageModel.findByIdAndUpdate(id, { read }, { new: true }).lean();
  if (!updated) throw new AppError("NOT_FOUND", "Message not found.", 404);
  return updated;
}

export async function listSubscribers() {
  await connectDb();
  return SubscriberModel.find().sort({ createdAt: -1 }).lean();
}

export async function getSettingsAdmin() {
  await connectDb();
  const doc = await SettingsModel.findById("store").lean();
  if (!doc) throw new AppError("NOT_FOUND", "Settings not found. Run the seed script.", 404);
  return doc;
}

export async function updateSettings(input: unknown) {
  await connectDb();
  await SettingsModel.findByIdAndUpdate("store", input as Record<string, unknown>);
  revalidateStorefront();
}

export async function ensureOwner(email: string, password: string, name = "Owner") {
  await connectDb();
  const existing = await AdminUserModel.findOne({ email: email.toLowerCase() });
  if (existing) return existing;
  return AdminUserModel.create({
    email: email.toLowerCase(),
    name,
    passwordHash: await hashPassword(password),
  });
}

function serializeProduct(doc: { _id: unknown; [key: string]: unknown }) {
  return {
    id: String(doc._id),
    slug: doc.slug,
    name: doc.name,
    category: doc.category,
    price: doc.price ?? null,
    description: doc.description,
    details: doc.details ?? [],
    image: doc.image,
    badge: doc.badge ?? null,
    isDemoListing: doc.isDemoListing,
    tags: doc.tags ?? [],
    colors: doc.colors ?? [],
    material: doc.material ?? null,
    goldDetail: doc.goldDetail,
    listedAt: doc.listedAt,
    published: doc.published,
  };
}
