import { readFileSync } from "node:fs";
import { collections, categoryLabel, collectionIntro } from "../src/data/collections";
import { faqGroups } from "../src/data/faq";
import { policies } from "../src/data/policies";
import { products } from "../src/data/products";
import { site } from "../src/data/site";
import { concreteArtWorkshop } from "../src/data/workshops";
import { connectDb } from "../src/lib/db";
import { hashPassword } from "../src/lib/password";
import { PERMISSIONS } from "../src/types/store";
import {
  AdminUserModel,
  CollectionModel,
  FaqModel,
  PolicyModel,
  ProductModel,
  SettingsModel,
  WorkshopModel,
} from "../src/models";

function loadEnv() {
  try {
    const text = readFileSync(new URL("../.env", import.meta.url), "utf8");
    for (const line of text.split(/\r?\n/)) {
      const match = line.match(/^([A-Z0-9_]+)=(.*)$/);
      if (!match || process.env[match[1]]) continue;
      process.env[match[1]] = match[2].replace(/^"|"$/g, "");
    }
  } catch {
    /* .env is optional when variables are already exported */
  }
}

async function main() {
  loadEnv();
  if (!process.env.MONGODB_URI) {
    console.error("Set MONGODB_URI in .env before seeding.");
    process.exit(1);
  }
  const dbName = process.env.MONGODB_URI.split("/").pop()?.split("?")[0] ?? "";
  if (process.env.NODE_ENV === "production" && /test/i.test(dbName)) {
    console.error("Refusing to seed a database whose name contains 'test' in production.");
    process.exit(1);
  }
  await connectDb();

  for (const product of products) {
    await ProductModel.updateOne(
      { _id: product.id },
      {
        $setOnInsert: {
          _id: product.id,
          slug: product.slug,
          name: product.name,
          category: product.category,
          price: product.price,
          priceSource: product.priceSource,
          description: product.description,
          details: product.details,
          image: product.image,
          badge: product.badge ?? null,
          isDemoListing: product.isDemoListing,
          tags: product.tags,
          colors: product.colors,
          material: product.material ?? null,
          goldDetail: product.goldDetail,
          listedAt: product.listedAt,
          published: true,
          deletedAt: null,
        },
      },
      { upsert: true },
    );
  }

  for (const [index, collection] of collections.entries()) {
    await CollectionModel.updateOne(
      { _id: collection.id },
      {
        $setOnInsert: {
          _id: collection.id,
          name: collection.name,
          shortLabel: categoryLabel[collection.id],
          tagline: collection.tagline,
          intro: collectionIntro[collection.id],
          href: collection.href,
          image: collection.image,
          sortOrder: index,
        },
      },
      { upsert: true },
    );
  }

  await WorkshopModel.updateOne({ _id: concreteArtWorkshop.id }, { $setOnInsert: { ...concreteArtWorkshop, _id: concreteArtWorkshop.id } }, { upsert: true });
  await FaqModel.updateOne({ _id: "faq" }, { $setOnInsert: { _id: "faq", groups: faqGroups } }, { upsert: true });
  for (const policy of policies) {
    const { slug, ...rest } = policy;
    await PolicyModel.updateOne({ _id: slug }, { $setOnInsert: { _id: slug, ...rest } }, { upsert: true });
  }
  await SettingsModel.updateOne(
    { _id: "store" },
    {
      $setOnInsert: {
        _id: "store",
        announcements: [...site.announcements],
        instagram: { ...site.instagram },
        location: site.location,
        contact: { email: site.contact.email, whatsapp: site.contact.whatsapp },
        checkoutRequestsEnabled: true,
      },
    },
    { upsert: true },
  );

  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (email && password) {
    if (password.length < 8) {
      console.error("ADMIN_PASSWORD must be at least 8 characters.");
      process.exit(1);
    }
    const existing = await AdminUserModel.findOne({ email });
    if (!existing) {
      await AdminUserModel.create({ email, name: "Owner", passwordHash: await hashPassword(password), permissions: [...PERMISSIONS] });
      console.log(`Created admin ${email}`);
    } else {
      console.log(`Admin ${email} already exists`);
    }
  } else {
    console.log("Skipped admin user. Set ADMIN_EMAIL and ADMIN_PASSWORD to create one.");
  }

  console.log("Seed finished. Existing records were left unchanged.");
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
