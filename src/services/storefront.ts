import { cacheLife, cacheTag } from "next/cache";
import { revalidateTag } from "next/cache";
import { collections, categoryLabel, collectionIntro } from "@/data/collections";
import { faqGroups } from "@/data/faq";
import { policies } from "@/data/policies";
import { products } from "@/data/products";
import { site } from "@/data/site";
import { concreteArtWorkshop } from "@/data/workshops";
import { connectDb, mongoUri } from "@/lib/db";
import { CollectionModel, FaqModel, PolicyModel, ProductModel, SettingsModel, WorkshopModel } from "@/models";
import type { CategoryId, Product, Workshop } from "@/types";
import type { FaqGroup, PolicyDoc, SiteContent, StoreCollection, StoreSnapshot } from "@/types/store";

export function revalidateStorefront() {
  revalidateTag("storefront", { expire: 0 });
}

export function staticSnapshot(): StoreSnapshot {
  const storeCollections: StoreCollection[] = collections.map((collection, index) => ({
    ...collection,
    shortLabel: categoryLabel[collection.id],
    intro: collectionIntro[collection.id],
    sortOrder: index,
  }));
  return {
    products,
    collections: storeCollections,
    categoryLabel,
    site: {
      ...site,
      announcements: [...site.announcements],
      nav: site.nav.map((item) => ({ ...item })),
      contact: { ...site.contact },
      instagram: { ...site.instagram },
      checkoutRequestsEnabled: true,
    },
    workshop: concreteArtWorkshop,
    faqGroups,
    policies,
  };
}

function asProduct(doc: Record<string, unknown>): Product {
  return {
    id: String(doc._id),
    slug: String(doc.slug),
    name: String(doc.name),
    category: doc.category as CategoryId,
    price: typeof doc.price === "number" ? doc.price : null,
    priceSource: typeof doc.priceSource === "string" ? doc.priceSource : undefined,
    description: String(doc.description),
    details: Array.isArray(doc.details) ? doc.details.map(String) : [],
    image: doc.image as Product["image"],
    badge: doc.badge === "New" || doc.badge === "Customisable" ? doc.badge : undefined,
    isDemoListing: Boolean(doc.isDemoListing),
    tags: Array.isArray(doc.tags) ? doc.tags.map(String) : [],
    colors: (Array.isArray(doc.colors) ? doc.colors : []) as Product["colors"],
    material: doc.material === "concrete" || doc.material === "wax" || doc.material === "yarn" ? doc.material : undefined,
    goldDetail: Boolean(doc.goldDetail),
    listedAt: String(doc.listedAt),
  };
}

function withNav(partial: Partial<SiteContent> & Pick<SiteContent, "announcements" | "instagram" | "location" | "contact" | "checkoutRequestsEnabled">): SiteContent {
  return {
    name: site.name,
    tagline: site.tagline,
    description: site.description,
    nav: site.nav.map((item) => ({ ...item })),
    ...partial,
  };
}

export async function getStoreSnapshot(): Promise<StoreSnapshot> {
  "use cache";
  cacheTag("storefront");
  cacheLife("minutes");
  if (!mongoUri()) return staticSnapshot();
  try {
    await connectDb();
    const [productDocs, collectionDocs, workshopDoc, faqDoc, policyDocs, settingsDoc] = await Promise.all([
      ProductModel.find({ published: true, deletedAt: null }).sort({ listedAt: -1, name: 1 }).lean(),
      CollectionModel.find().sort({ sortOrder: 1 }).lean(),
      WorkshopModel.findById("concrete-art-workshop").lean(),
      FaqModel.findById("faq").lean(),
      PolicyModel.find().lean(),
      SettingsModel.findById("store").lean(),
    ]);
    const fallback = staticSnapshot();
    const storeCollections: StoreCollection[] = collectionDocs.length
      ? collectionDocs.map((doc) => ({
          id: String(doc._id) as CategoryId,
          name: String(doc.name),
          tagline: String(doc.tagline),
          href: String(doc.href),
          image: doc.image as StoreCollection["image"],
          shortLabel: String(doc.shortLabel),
          intro: String(doc.intro),
          sortOrder: Number(doc.sortOrder ?? 0),
        }))
      : fallback.collections;
    const labels = Object.fromEntries(storeCollections.map((collection) => [collection.id, collection.shortLabel])) as Record<CategoryId, string>;
    const settings = settingsDoc
      ? withNav({
          announcements: (settingsDoc.announcements ?? fallback.site.announcements).map(String),
          instagram: {
            handle: String(settingsDoc.instagram?.handle || fallback.site.instagram.handle),
            url: String(settingsDoc.instagram?.url || fallback.site.instagram.url),
            dm: String(settingsDoc.instagram?.dm || fallback.site.instagram.dm),
          },
          location: String(settingsDoc.location || fallback.site.location),
          contact: {
            email: String(settingsDoc.contact?.email ?? ""),
            whatsapp: String(settingsDoc.contact?.whatsapp ?? ""),
          },
          checkoutRequestsEnabled: settingsDoc.checkoutRequestsEnabled !== false,
        })
      : fallback.site;
    return {
      products: productDocs.map((doc) => asProduct(doc as unknown as Record<string, unknown>)),
      collections: storeCollections,
      categoryLabel: labels,
      site: settings,
      workshop: workshopDoc ? (workshopDoc as unknown as Workshop) : fallback.workshop,
      faqGroups: faqDoc?.groups?.length ? (faqDoc.groups as FaqGroup[]) : fallback.faqGroups,
      policies: policyDocs.length
        ? policyDocs.map((doc) => ({
            slug: String(doc._id),
            title: String(doc.title),
            description: String(doc.description),
            updated: String(doc.updated),
            intro: String(doc.intro),
            sections: (doc.sections ?? []) as PolicyDoc["sections"],
          }))
        : fallback.policies,
    };
  } catch (error) {
    console.error("Storefront is using the static catalogue because the database is unavailable.", error);
    return staticSnapshot();
  }
}

export async function getPublishedProduct(slug: string) {
  const snapshot = await getStoreSnapshot();
  return snapshot.products.find((product) => product.slug === slug) ?? null;
}
