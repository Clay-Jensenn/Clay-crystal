"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { adminSend } from "@/components/admin/api";
import { fieldClass, Notice } from "@/components/admin/AdminShell";

const categories = ["trays", "candles", "clocks", "accessories", "kits"] as const;
const colors = ["pink", "red", "purple", "teal", "green", "charcoal", "ivory", "gold"] as const;

export interface ProductFormValue {
  id?: string;
  name: string;
  slug: string;
  category: (typeof categories)[number];
  price: number | null;
  description: string;
  details: string[];
  image: { src: string; alt: string; width: number; height: number };
  badge: "New" | "Customisable" | null;
  isDemoListing: boolean;
  tags: string[];
  colors: string[];
  material: "concrete" | "wax" | "yarn" | null;
  goldDetail: boolean;
  listedAt: string;
  published: boolean;
}

const empty: ProductFormValue = {
  name: "",
  slug: "",
  category: "trays",
  price: null,
  description: "",
  details: [],
  image: { src: "", alt: "", width: 1200, height: 1600 },
  badge: null,
  isDemoListing: false,
  tags: [],
  colors: ["ivory"],
  material: "concrete",
  goldDetail: false,
  listedAt: new Date().toISOString().slice(0, 10),
  published: false,
};

export default function ProductForm({ initial }: { initial?: ProductFormValue }) {
  const router = useRouter();
  const [value, setValue] = useState(initial ?? empty);
  const [priceText, setPriceText] = useState(initial?.price === null || initial?.price === undefined ? "" : String(initial.price));
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [pending, setPending] = useState(false);

  const set = <K extends keyof ProductFormValue>(key: K, next: ProductFormValue[K]) => setValue((current) => ({ ...current, [key]: next }));

  const upload = async (file: File) => {
    const body = new FormData();
    body.set("file", file);
    setError("");
    const data = (await adminSend("/api/admin/upload", "POST", body)) as { src: string; width?: number; height?: number };
    // Functional update, so text typed while the upload ran is kept.
    setValue((current) => ({
      ...current,
      image: { src: data.src, alt: current.image.alt || current.name, width: data.width ?? current.image.width, height: data.height ?? current.image.height },
    }));
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setPending(true);
    setError("");
    setSaved(false);
    // A non-number would otherwise be sent as null and saved as "price on request".
    if (priceText.trim() !== "" && !/^\d+$/.test(priceText.trim())) {
      setError("Price in PKR must be a whole number, without commas. Leave it empty for price on request.");
      setPending(false);
      return;
    }
    const payload = {
      ...value,
      price: priceText.trim() === "" ? null : Number(priceText),
      details: value.details.map((line) => line.trim()).filter(Boolean),
      tags: value.tags.map((tag) => tag.trim()).filter(Boolean),
    };
    try {
      if (value.id) await adminSend(`/api/admin/products/${value.id}`, "PATCH", payload);
      else {
        const data = (await adminSend("/api/admin/products", "POST", payload)) as { id: string };
        router.replace(`/admin/products/${data.id}`);
      }
      setSaved(true);
      router.refresh();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save.");
    } finally {
      setPending(false);
    }
  };

  const remove = async () => {
    if (!value.id || !confirm("Remove this product from the shop?")) return;
    setPending(true);
    try {
      await adminSend(`/api/admin/products/${value.id}`, "DELETE");
      router.replace("/admin/products");
      router.refresh();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not remove.");
      setPending(false);
    }
  };

  return (
    <form onSubmit={submit} className="grid max-w-3xl gap-5">
      <label className="text-sm font-semibold">Name
        <input className={fieldClass} value={value.name} onChange={(event) => set("name", event.target.value)} required />
      </label>
      <label className="text-sm font-semibold">Slug
        <input className={fieldClass} value={value.slug} onChange={(event) => set("slug", event.target.value)} required />
      </label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-semibold">Collection
          <select className={fieldClass} value={value.category} onChange={(event) => set("category", event.target.value as ProductFormValue["category"])}>
            {categories.map((category) => <option key={category} value={category}>{category}</option>)}
          </select>
        </label>
        <label className="text-sm font-semibold">Price in PKR
          <input className={fieldClass} inputMode="numeric" value={priceText} placeholder="Leave empty for price on request" onChange={(event) => setPriceText(event.target.value)} />
        </label>
      </div>
      <label className="text-sm font-semibold">Description
        <textarea className={fieldClass} rows={4} value={value.description} onChange={(event) => set("description", event.target.value)} />
      </label>
      <label className="text-sm font-semibold">Details, one per line
        <textarea className={fieldClass} rows={4} value={value.details.join("\n")} onChange={(event) => set("details", event.target.value.split("\n"))} />
      </label>
      <label className="text-sm font-semibold">Tags, comma separated
        <input className={fieldClass} value={value.tags.join(", ")} onChange={(event) => set("tags", event.target.value.split(",").map((tag) => tag.trim()))} />
      </label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-semibold">Image address
          <input className={fieldClass} value={value.image.src} onChange={(event) => set("image", { ...value.image, src: event.target.value })} />
        </label>
        <label className="text-sm font-semibold">Upload a new image
          <input className={fieldClass} type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => { const file = event.target.files?.[0]; if (file) void upload(file).catch((caught) => setError(caught instanceof Error ? caught.message : "Upload failed.")); }} />
        </label>
      </div>
      <label className="text-sm font-semibold">Image description
        <input className={fieldClass} value={value.image.alt} onChange={(event) => set("image", { ...value.image, alt: event.target.value })} />
      </label>
      <fieldset>
        <legend className="text-sm font-semibold">Colours</legend>
        <div className="mt-2 flex flex-wrap gap-3">
          {colors.map((color) => (
            <label key={color} className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={value.colors.includes(color)} onChange={(event) => set("colors", event.target.checked ? [...value.colors, color] : value.colors.filter((item) => item !== color))} />
              {color}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-5 sm:grid-cols-3">
        <label className="text-sm font-semibold">Material
          <select className={fieldClass} value={value.material ?? ""} onChange={(event) => set("material", (event.target.value || null) as ProductFormValue["material"])}>
            <option value="">Not set</option>
            <option value="concrete">Concrete</option>
            <option value="wax">Candle wax</option>
            <option value="yarn">Crochet yarn</option>
          </select>
        </label>
        <label className="text-sm font-semibold">Badge
          <select className={fieldClass} value={value.badge ?? ""} onChange={(event) => set("badge", (event.target.value || null) as ProductFormValue["badge"])}>
            <option value="">None</option>
            <option value="New">New</option>
            <option value="Customisable">Customisable</option>
          </select>
        </label>
        <label className="text-sm font-semibold">Listed date
          <input className={fieldClass} type="date" value={value.listedAt} onChange={(event) => set("listedAt", event.target.value)} />
        </label>
      </div>
      <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={value.goldDetail} onChange={(event) => set("goldDetail", event.target.checked)} /> Gold-leaf detail</label>
      <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={value.published} onChange={(event) => set("published", event.target.checked)} /> Published on the shop</label>
      <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={value.isDemoListing} onChange={(event) => set("isDemoListing", event.target.checked)} /> Mark as a preview listing</label>
      <div className="flex flex-wrap gap-3">
        <button type="submit" disabled={pending} className="min-h-12 rounded-full bg-brown px-6 font-semibold text-cream hover:bg-ink disabled:opacity-60">Save product</button>
        {value.id && <button type="button" onClick={remove} className="min-h-12 rounded-full border border-terracotta px-6 font-semibold text-terracotta">Remove</button>}
      </div>
      <Notice error={error} saved={saved} />
    </form>
  );
}
