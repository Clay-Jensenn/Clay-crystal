import { randomBytes } from "node:crypto";
import { connectDb } from "@/lib/db";
import { AppError } from "@/lib/errors";
import { ContactMessageModel, OrderRequestModel, ProductModel, SettingsModel, SubscriberModel } from "@/models";
import type { OrderLineSnapshot } from "@/types/store";

export async function placeOrderRequest(input: {
  idempotencyKey?: string;
  name: string;
  phone: string;
  email: string;
  city: string;
  address: string;
  notes: string;
  lines: { productId: string; quantity: number }[];
}) {
  await connectDb();
  const settings = await SettingsModel.findById("store").lean();
  if (settings && settings.checkoutRequestsEnabled === false) {
    throw new AppError("CHECKOUT_DISABLED", "Order requests are paused for the moment. Please message us on Instagram.", 403);
  }
  if (input.idempotencyKey) {
    const existing = await OrderRequestModel.findOne({ idempotencyKey: input.idempotencyKey }).lean();
    if (existing) return existing;
  }
  const ids = [...new Set(input.lines.map((line) => line.productId))];
  const products = await ProductModel.find({ _id: { $in: ids }, published: true, deletedAt: null }).lean();
  const byId = new Map(products.map((product) => [String(product._id), product]));
  const lines: OrderLineSnapshot[] = input.lines.map((line) => {
    const product = byId.get(line.productId);
    if (!product) throw new AppError("VALIDATION_ERROR", "A piece in your bag is no longer available.", 400);
    return {
      productId: String(product._id),
      slug: String(product.slug),
      name: String(product.name),
      quantity: line.quantity,
      unitPrice: typeof product.price === "number" ? product.price : null,
      imageSrc: String(product.image?.src ?? ""),
    };
  });
  const subtotal = lines.reduce((sum, line) => sum + (line.unitPrice ?? 0) * line.quantity, 0);
  const reference = await uniqueReference();
  try {
    return await OrderRequestModel.create({
      reference,
      idempotencyKey: input.idempotencyKey || undefined,
      name: input.name,
      phone: input.phone,
      email: input.email,
      city: input.city,
      address: input.address,
      notes: input.notes,
      lines,
      subtotal,
      status: "new",
      internalNote: "",
    });
  } catch (error) {
    if (input.idempotencyKey) {
      const existing = await OrderRequestModel.findOne({ idempotencyKey: input.idempotencyKey }).lean();
      if (existing) return existing;
    }
    throw error;
  }
}

async function uniqueReference() {
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const reference = `CC-${randomBytes(4).toString("hex").slice(0, 6).toUpperCase()}`;
    const taken = await OrderRequestModel.exists({ reference });
    if (!taken) return reference;
  }
  throw new AppError("CONFLICT", "Could not reserve an order reference. Please try again.", 409);
}

export async function saveContact(input: { name: string; topic: string; message: string }) {
  await connectDb();
  return ContactMessageModel.create({ ...input, read: false });
}

export async function saveSubscriber(email: string) {
  await connectDb();
  const normalised = email.toLowerCase();
  await SubscriberModel.updateOne({ email: normalised }, { $setOnInsert: { email: normalised } }, { upsert: true });
}
