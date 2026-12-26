import "server-only";

import { createHmac } from "node:crypto";

import { INQUIRY_NOTICE_VERSION } from "@/lib/data/inquiry";
import { serverEnv } from "@/lib/env.server";

import type { Inquiry } from "./validate";

// Inquiries are stored in the Supabase table `works_inquiries` through the
// Data API (PostgREST) with plain fetch: one request does not justify a client
// library. The table has RLS on and no policies, so only the secret key the
// server holds can reach it (supabase/migrations).

const TABLE = "works_inquiries";
const TIMEOUT_MS = 8000;

// The form no longer asks for a type (2026-12-26), but the column is NOT NULL,
// so every row gets the value for a plain adoption inquiry.
const TOPIC = "adoption";

// The table refuses a sixth inquiry from one address within an hour by raising
// this SQLSTATE (the insert trigger in supabase/migrations). The limit is
// decided there, next to the rows it counts, so submissions that arrive
// together cannot slip past it.
const LIMIT_REACHED = "PT429";

export type InsertOutcome = "stored" | "limited";

function endpoint(): string {
  return `${serverEnv.supabaseUrl}/rest/v1/${TABLE}`;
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

/** Stores one inquiry. "limited" means the address has reached the hourly limit and nothing was stored. */
export async function insertInquiry(inquiry: Inquiry, ipHash: string | null): Promise<InsertOutcome> {
  const response = await fetch(endpoint(), {
    method: "POST",
    headers: {
      // Only here: a secret key is not a JWT, so it does not belong in `Authorization`.
      apikey: serverEnv.supabaseSecretKey,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify({
      company: inquiry.company,
      contact_name: inquiry.name,
      email: inquiry.email,
      phone: inquiry.phone,
      headcount: inquiry.headcount,
      topic: TOPIC,
      message: inquiry.message,
      notice_version: INQUIRY_NOTICE_VERSION,
      consented_at: new Date().toISOString(),
      ip_hash: ipHash,
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (response.ok) return "stored";

  const failure = await readError(response);
  // The code, not the status: a 429 from anything in front of the database is an outage, not this limit.
  if (failure.code === LIMIT_REACHED) return "limited";
  throw new Error(`insert failed: ${failure.summary}`);
}

// PostgREST puts the rejected row in `details` ("Failing row contains ..."),
// so only the code and the message, which name the constraint or the missing
// grant, may reach the logs.
async function readError(response: Response): Promise<{ code: string; summary: string }> {
  try {
    const body = (await response.json()) as { code?: unknown; message?: unknown };
    const code = typeof body.code === "string" ? body.code : "";
    return { code, summary: `HTTP ${response.status} ${code} ${String(body.message ?? "")}`.trim() };
  } catch {
    return { code: "", summary: `HTTP ${response.status}` };
  }
}
