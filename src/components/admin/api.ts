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
    const error = new Error(json?.error?.message || "Could not save that change.");
    (error as Error & { details?: { path: string; message: string }[] }).details = json?.error?.details;
    throw error;
  }
  return json.data;
}
