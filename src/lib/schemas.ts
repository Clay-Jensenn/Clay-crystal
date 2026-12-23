import { z } from "zod";

const category = z.enum(["trays", "candles", "clocks", "accessories", "kits"]);
const color = z.enum(["pink", "red", "purple", "teal", "green", "charcoal", "ivory", "gold"]);
const image = z.object({
  // next/image only loads local files and the hosts listed in next.config.ts.
  src: z.string().trim().min(1).max(500).regex(/^(\/(?!\/)|https:\/\/res\.cloudinary\.com\/)/),
  alt: z.string().trim().min(1).max(300),
  width: z.number().int().positive().max(8000),
  height: z.number().int().positive().max(8000),
});

export const productInput = z.object({
  name: z.string().trim().min(2).max(120),
  slug: z.string().trim().min(2).max(80).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  category,
  price: z.number().int().nonnegative().nullable(),
  description: z.string().trim().min(10).max(2000),
  details: z.array(z.string().trim().min(1).max(200)).max(20),
  image,
  badge: z.enum(["New", "Customisable"]).nullable(),
  isDemoListing: z.boolean(),
  tags: z.array(z.string().trim().min(1).max(40)).max(20),
  colors: z.array(color).min(1).max(8),
  material: z.enum(["concrete", "wax", "yarn"]).nullable(),
  goldDetail: z.boolean(),
  listedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  published: z.boolean(),
});
export type ProductInput = z.infer<typeof productInput>;

export const collectionInput = z.object({
  name: z.string().trim().min(2).max(80),
  shortLabel: z.string().trim().min(2).max(40),
  tagline: z.string().trim().min(2).max(120),
  intro: z.string().trim().min(10).max(800),
  sortOrder: z.number().int().min(0).max(100),
  image,
});

export const workshopInput = z.object({
  name: z.string().trim().min(2).max(80),
  motto: z.string().trim().min(2).max(80),
  summary: z.string().trim().min(10).max(600),
  includes: z.array(z.string().trim().min(1).max(160)).min(1).max(12),
  makes: z.array(z.string().trim().min(1).max(80)).min(1).max(12),
  durationLabel: z.string().trim().min(1).max(40),
  timeLabel: z.string().trim().min(1).max(40),
  location: z.string().trim().min(2).max(80),
  pricing: z.array(z.object({ label: z.string().trim().min(1).max(40), amount: z.number().int().nonnegative() })).min(1).max(6),
  sessions: z.array(z.object({
    date: z.string().trim().min(8).max(40),
    label: z.string().trim().min(2).max(80),
    note: z.string().trim().max(80).optional(),
    sourcePost: z.string().trim().url().max(300),
  })).max(20),
});

export const faqInput = z.object({
  groups: z.array(z.object({
    id: z.string().trim().min(2).max(40).regex(/^[a-z0-9-]+$/),
    title: z.string().trim().min(2).max(80),
    items: z.array(z.object({ q: z.string().trim().min(4).max(200), a: z.string().trim().min(4).max(800) })).min(1).max(20),
  })).min(1).max(12),
});

export const policyInput = z.object({
  title: z.string().trim().min(2).max(80),
  description: z.string().trim().min(8).max(200),
  updated: z.string().trim().min(3).max(40),
  intro: z.string().trim().min(8).max(400),
  sections: z.array(z.object({
    id: z.string().trim().min(2).max(40).regex(/^[a-z0-9-]+$/),
    title: z.string().trim().min(2).max(80),
    body: z.string().trim().min(8).max(4000),
  })).min(1).max(20),
});

export const orderUpdateInput = z.object({
  status: z.enum(["new", "contacted", "confirmed", "closed", "cancelled"]),
  internalNote: z.string().trim().max(2000),
});

export const messageUpdateInput = z.object({ read: z.boolean() });

export const settingsInput = z.object({
  announcements: z.array(z.string().trim().min(2).max(160)).min(1).max(6),
  instagram: z.object({
    handle: z.string().trim().min(2).max(40),
    url: z.string().trim().url(),
    dm: z.string().trim().url(),
  }),
  location: z.string().trim().min(2).max(80),
  contact: z.object({
    email: z.string().trim().max(120),
    whatsapp: z.string().trim().max(40),
  }),
  checkoutRequestsEnabled: z.boolean(),
});

export const orderRequestInput = z.object({
  name: z.string().trim().min(2).max(80),
  phone: z.string().trim().regex(/^\+?[\d\s-]{10,15}$/),
  email: z.string().trim().max(120).refine((value) => value === "" || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value), "That email doesn't look right."),
  city: z.string().trim().min(2).max(80),
  address: z.string().trim().min(8).max(300),
  notes: z.string().trim().max(800),
  lines: z.array(z.object({
    productId: z.string().trim().min(1).max(80),
    quantity: z.number().int().min(1).max(20),
  })).min(1).max(30),
});

export const contactInput = z.object({
  name: z.string().trim().min(2).max(80),
  topic: z.string().trim().min(2).max(60),
  message: z.string().trim().min(10).max(2000),
});

export const newsletterInput = z.object({
  email: z.string().trim().email().max(120),
});

export const loginInput = z.object({
  email: z.string().trim().email().max(120),
  password: z.string().min(8).max(200),
});

export const passwordChangeInput = z.object({
  currentPassword: z.string().min(1).max(200),
  newPassword: z.string().min(8).max(200),
});
