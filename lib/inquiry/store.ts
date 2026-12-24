import "server-only";

import { createHmac } from "node:crypto";

import { INQUIRY_NOTICE_VERSION } from "@/lib/data/inquiry";
import { serverEnv } from "@/lib/env.server";

import type { Inquiry } from "./validate";

// Inquiries are stored in the Supabase table `works_inquiries` through the
// Data API (PostgREST) with plain fetch: two requests do not justify a client
// library. The table has RLS on and no policies, so only the secret key the
// server holds can reach it (supabase/migrations).

const TABLE = "works_inquiries";
const WINDOW_MS = 60 * 60 * 1000;
const TIMEOUT_MS = 8000;

function endpoint(query = ""): string {
  return `${serverEnv.supabaseUrl}/rest/v1/${TABLE}${query}`;
}

function authHeaders(): Record<string, string> {
  const key = serverEnv.supabaseSecretKey;
  return { apikey: key, Authorization: `Bearer ${key}` };
}

/**
 * Keyed hash of the visitor's address, kept only to stop repeated automatic
 * submissions. The key is derived from the secret the server already holds,
 * so nothing extra has to be registered for the limit to work.
 */
export function hashIp(ip: string): string {
  return createHmac("sha256", serverEnv.supabaseSecretKey)
    .update(`works-inquiry/ip/v1:${ip}`)
    .digest("hex");
}

/** How many inquiries this address sent in the last hour. */
export async function countRecentInquiries(ipHash: string): Promise<number> {
  const since = new Date(Date.now() - WINDOW_MS).toISOString();
  const query = `?select=id&limit=1&ip_hash=eq.${ipHash}&created_at=gte.${encodeURIComponent(since)}`;
  const response = await fetch(endpoint(query), {
    method: "HEAD",
    headers: { ...authHeaders(), Prefer: "count=exact" },
    cache: "no-store",
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) throw new Error(`count failed: HTTP ${response.status}`);

  // PostgREST answers `Content-Range: 0-0/5`, or `*/0` when nothing matches.
  const total = Number(response.headers.get("content-range")?.split("/")[1]);
  if (!Number.isInteger(total)) throw new Error("count failed: no total in Content-Range");
  return total;
}

export async function insertInquiry(inquiry: Inquiry, ipHash: string | null): Promise<void> {
  const response = await fetch(endpoint(), {
    method: "POST",
    headers: {
      ...authHeaders(),
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify({
      company: inquiry.company,
      contact_name: inquiry.name,
      email: inquiry.email,
      phone: inquiry.phone,
      headcount: inquiry.headcount,
      topic: inquiry.topic,
      message: inquiry.message,
      notice_version: INQUIRY_NOTICE_VERSION,
      consented_at: new Date().toISOString(),
      ip_hash: ipHash,
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) throw new Error(`insert failed: ${await describeError(response)}`);
}

// PostgREST puts the rejected row in `details` ("Failing row contains ..."),
// so only the code and the message, which name the constraint or the missing
// grant, may reach the logs.
async function describeError(response: Response): Promise<string> {
  try {
    const body = (await response.json()) as { code?: unknown; message?: unknown };
    return `HTTP ${response.status} ${String(body.code ?? "")} ${String(body.message ?? "")}`.trim();
  } catch {
    return `HTTP ${response.status}`;
  }
}
