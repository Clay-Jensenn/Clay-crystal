import mongoose, { Schema, type InferSchemaType } from "mongoose";
import { PERMISSIONS } from "@/types/store";

const imageSchema = new Schema(
  { src: String, alt: String, width: Number, height: Number },
  { _id: false },
);

const productSchema = new Schema(
  {
    _id: { type: String, required: true },
    slug: { type: String, required: true },
    name: { type: String, required: true },
    category: { type: String, required: true },
    price: { type: Number, default: null },
    priceSource: String,
    description: { type: String, required: true },
    details: { type: [String], default: [] },
    image: { type: imageSchema, required: true },
    badge: { type: String, default: null },
    isDemoListing: { type: Boolean, default: true },
    tags: { type: [String], default: [] },
    colors: { type: [String], default: [] },
    material: { type: String, default: null },
    goldDetail: { type: Boolean, default: false },
    listedAt: { type: String, required: true },
    published: { type: Boolean, default: true },
    deletedAt: { type: Date, default: null },
  },
  { timestamps: true },
);
productSchema.index({ slug: 1 }, { unique: true, partialFilterExpression: { deletedAt: null } });

const collectionSchema = new Schema(
  {
    _id: { type: String, required: true },
    name: String,
    shortLabel: String,
    tagline: String,
    intro: String,
    href: String,
    image: imageSchema,
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true },
);

const workshopSchema = new Schema(
  {
    _id: { type: String, required: true },
    name: String,
    motto: String,
    summary: String,
    includes: [String],
    makes: [String],
    durationLabel: String,
    timeLabel: String,
    location: String,
    pricing: [{ label: String, amount: Number, _id: false }],
    sessions: [{ date: String, label: String, note: String, sourcePost: String, _id: false }],
  },
  { timestamps: true },
);

const faqSchema = new Schema(
  {
    _id: { type: String, required: true },
    groups: [
      {
        id: String,
        title: String,
        items: [{ q: String, a: String, _id: false }],
        _id: false,
      },
    ],
  },
  { timestamps: true },
);

const policySchema = new Schema(
  {
    _id: { type: String, required: true },
    title: String,
    description: String,
    updated: String,
    intro: String,
    sections: [{ id: String, title: String, body: String, _id: false }],
  },
  { timestamps: true },
);

const settingsSchema = new Schema(
  {
    _id: { type: String, required: true },
    announcements: [String],
    instagram: { handle: String, url: String, dm: String },
    location: String,
    contact: { email: String, whatsapp: String },
    checkoutRequestsEnabled: { type: Boolean, default: true },
  },
  { timestamps: true },
);

const orderSchema = new Schema(
  {
    reference: { type: String, required: true, unique: true },
    idempotencyKey: { type: String, unique: true, sparse: true },
    name: String,
    phone: String,
    email: String,
    city: String,
    address: String,
    notes: String,
    lines: [
      {
        productId: String,
        slug: String,
        name: String,
        quantity: Number,
        unitPrice: { type: Number, default: null },
        imageSrc: String,
        _id: false,
      },
    ],
    subtotal: { type: Number, default: 0 },
    status: { type: String, default: "new" },
    internalNote: { type: String, default: "" },
  },
  { timestamps: true },
);
orderSchema.index({ createdAt: -1 });

const messageSchema = new Schema(
  {
    name: String,
    topic: String,
    message: String,
    read: { type: Boolean, default: false },
  },
  { timestamps: true },
);
messageSchema.index({ createdAt: -1 });

const subscriberSchema = new Schema(
  {
    email: { type: String, required: true, unique: true },
  },
  { timestamps: true },
);

const adminUserSchema = new Schema(
  {
    email: { type: String, required: true, unique: true },
    name: { type: String, default: "Owner" },
    passwordHash: { type: String, required: true },
    permissions: { type: [String], default: () => [...PERMISSIONS] },
    failedAttempts: { type: Number, default: 0 },
    lockedUntil: { type: Date, default: null },
  },
  { timestamps: true },
);

const adminSessionSchema = new Schema(
  {
    tokenHash: { type: String, required: true, unique: true },
    adminId: { type: Schema.Types.ObjectId, required: true, ref: "AdminUser" },
    expiresAt: { type: Date, required: true },
  },
  { timestamps: true },
);
adminSessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

// Each model takes its document type straight from its schema. Passing the schema itself through
// mongoose.model's generics runs the type checker out of memory, hence the loose argument.
function model<S extends Schema>(name: string, schema: S) {
  type Doc = InferSchemaType<S>;
  return (
    (mongoose.models[name] as mongoose.Model<Doc> | undefined) ??
    (mongoose.model(name, schema as Schema) as unknown as mongoose.Model<Doc>)
  );
}

export const ProductModel = model("Product", productSchema);
export const CollectionModel = model("Collection", collectionSchema);
export const WorkshopModel = model("Workshop", workshopSchema);
export const FaqModel = model("Faq", faqSchema);
export const PolicyModel = model("Policy", policySchema);
export const SettingsModel = model("Settings", settingsSchema);
export const OrderRequestModel = model("OrderRequest", orderSchema);
export const ContactMessageModel = model("ContactMessage", messageSchema);
export const SubscriberModel = model("Subscriber", subscriberSchema);
export const AdminUserModel = model("AdminUser", adminUserSchema);
export const AdminSessionModel = model("AdminSession", adminSessionSchema);
