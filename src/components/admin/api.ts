"use client";

export async function adminSend(url: string, method: string, body?: unknown) {
  const response = await fetch(url, {
    method,
    headers: body instanceof FormData ? undefined : { "content-type": "application/json" },
    body: body instanceof FormData ? body : body === undefined ? undefined : JSON.stringify(body),
  });
  const json = (await response.json().catch(() => null)) as {
    success?: boolean;
    data?: unknown;
    error?: { message?: string; details?: { path: string; message: string }[] };
  } | null;
  if (!response.ok || !json?.success) {
    const details = json?.error?.details;
    if (details?.length) throw new Error(details.map((issue) => `${fieldName(issue.path)} ${issue.message}.`).join("\n"));
    throw new Error(json?.error?.message || "Could not save that change.");
  }
  return json.data;
}

/** Field names as the admin forms label them, where the schema key reads differently. */
const LABELS: Record<string, string> = {
  slug: "slug",
  "image.src": "image address",
  "image.alt": "image description",
  "image.width": "image width",
  "image.height": "image height",
  shortLabel: "short label",
  sortOrder: "sort order",
  intro: "introduction",
  durationLabel: "duration",
  timeLabel: "time",
  makes: "pieces guests make",
  listedAt: "listed date",
  colors: "colours",
  internalNote: "internal note",
  "instagram.handle": "Instagram handle",
  "instagram.url": "Instagram profile URL",
  "instagram.dm": "Instagram DM URL",
  "contact.email": "public email",
  "contact.whatsapp": "WhatsApp",
  sourcePost: "Instagram URL",
  q: "question",
  a: "answer",
  currentPassword: "current password",
  newPassword: "new password",
};

const ENTRIES: Record<string, string> = {
  details: "details line",
  tags: "tag",
  colors: "colour",
  announcements: "announcement",
  includes: "includes line",
  makes: "pieces line",
  pricing: "price",
  sessions: "session",
  groups: "group",
  items: "question",
  sections: "section",
};

/** "groups.0.items.1.a" becomes "Group 1, question 2, answer". */
function fieldName(path: string) {
  if (LABELS[path]) return capitalise(LABELS[path]);
  const keys = path.split(".");
  const parts: string[] = [];
  keys.forEach((key, index) => {
    if (/^\d+$/.test(key)) return;
    const next = keys[index + 1];
    if (next !== undefined && /^\d+$/.test(next)) parts.push(`${ENTRIES[key] ?? key} ${Number(next) + 1}`);
    else parts.push(LABELS[key] ?? key);
  });
  return capitalise(parts.join(", "));
}

function capitalise(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}
