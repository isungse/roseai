"use server";

import { headers } from "next/headers";
import { after } from "next/server";

import { getTranslations } from "next-intl/server";

import type { InquiryState } from "@/lib/data/inquiry";
import { notifyInquiry } from "@/lib/inquiry/notify";
import { hashIp, insertInquiry, type InsertOutcome } from "@/lib/inquiry/store";
import { parseInquiry } from "@/lib/inquiry/validate";

async function clientIpHash(): Promise<string | null> {
  // Vercel sets x-forwarded-for itself; the first entry is the visitor.
  const forwarded = (await headers()).get("x-forwarded-for") ?? "";
  const ip = forwarded.split(",")[0]?.trim();
  return ip ? hashIp(ip) : null;
}

// The first argument is the previous answer (`useActionState`). It travels
// through the browser, so nothing here reads it.
export async function submitInquiry(
  _previous: InquiryState,
  formData: FormData,
): Promise<InquiryState> {
  // Honeypot: people never see this field. A filled one is answered like a
  // success so a bot cannot tell the trap from a stored inquiry.
  const trap = formData.get("website");
  if (typeof trap === "string" && trap !== "") {
    console.warn("[inquiry] honeypot filled — submission dropped");
    return { status: "done", email: "" };
  }

  const parsed = parseInquiry(formData);
  if (!parsed.ok) {
    return { status: "invalid", errors: parsed.errors, values: parsed.values };
  }

  // The table itself holds the hourly limit per address (supabase/migrations),
  // so the insert is both the limit check and the storing.
  let outcome: InsertOutcome;
  try {
    outcome = await insertInquiry(parsed.inquiry, await clientIpHash());
  } catch (error) {
    // Message only: it names the HTTP status or the missing variable, never the inquiry.
    console.error("[inquiry]", error instanceof Error ? error.message : error);
    return { status: "failed", reason: "unavailable", values: parsed.values };
  }
  if (outcome === "limited") {
    console.warn("[inquiry] hourly limit reached for one address — submission refused");
    return { status: "failed", reason: "rateLimited", values: parsed.values };
  }

  // The inquiry is stored: from here on nothing may turn that into a failure.
  try {
    const t = await getTranslations("inquiry.notify");
    const mail = { subject: t("subject"), text: t("body") };
    after(() => notifyInquiry(mail));
  } catch (error) {
    console.error("[inquiry] notification mail not sent:", error instanceof Error ? error.name : error);
  }

  return { status: "done", email: parsed.inquiry.email };
}
