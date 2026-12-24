"use server";

import { headers } from "next/headers";
import { after } from "next/server";

import { getTranslations } from "next-intl/server";

import {
  INQUIRY_HEADCOUNTS,
  INQUIRY_TOPICS,
  type InquiryState,
} from "@/lib/data/inquiry";
import { notifyInquiry, type InquiryMail } from "@/lib/inquiry/notify";
import { countRecentInquiries, hashIp, insertInquiry } from "@/lib/inquiry/store";
import { parseInquiry, type Inquiry } from "@/lib/inquiry/validate";

const MAX_PER_HOUR = 5;

async function clientIpHash(): Promise<string | null> {
  // Vercel sets x-forwarded-for itself; the first entry is the visitor.
  const forwarded = (await headers()).get("x-forwarded-for") ?? "";
  const ip = forwarded.split(",")[0]?.trim();
  return ip ? hashIp(ip) : null;
}

async function overLimit(ipHash: string | null): Promise<boolean> {
  if (!ipHash) return false;
  try {
    return (await countRecentInquiries(ipHash)) >= MAX_PER_HOUR;
  } catch (error) {
    // A failed count must not turn a real inquiry away; the insert decides.
    console.error("[inquiry]", error instanceof Error ? error.message : error);
    return false;
  }
}

async function composeMail(inquiry: Inquiry): Promise<InquiryMail> {
  const t = await getTranslations("inquiry");
  const topic = INQUIRY_TOPICS.find((item) => item.value === inquiry.topic);
  const headcount = INQUIRY_HEADCOUNTS.find((item) => item.value === inquiry.headcount);
  const empty = t("notify.empty");

  const lines = [
    [t("form.fields.company.label"), inquiry.company],
    [t("form.fields.name.label"), inquiry.name],
    [t("form.fields.email.label"), inquiry.email],
    [t("form.fields.phone.label"), inquiry.phone ?? empty],
    [
      t("form.fields.headcount.label"),
      headcount ? t(`form.fields.headcount.options.${headcount.key}`) : empty,
    ],
    [t("form.fields.topic.label"), topic ? t(`form.fields.topic.options.${topic.key}`) : empty],
  ].map(([label, value]) => `${label}: ${value}`);

  return {
    // One line only: a company name must not break out of the subject.
    subject: t("notify.subject", { company: inquiry.company.replace(/\s+/g, " ") }),
    text: [...lines, "", t("form.fields.message.label"), inquiry.message, "", t("notify.footer")].join("\n"),
    replyTo: inquiry.email,
  };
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

  try {
    const ipHash = await clientIpHash();
    if (await overLimit(ipHash)) {
      return { status: "failed", reason: "rateLimited", values: parsed.values };
    }
    await insertInquiry(parsed.inquiry, ipHash);
  } catch (error) {
    // Message only: it names the HTTP status or the missing variable, never the inquiry.
    console.error("[inquiry]", error instanceof Error ? error.message : error);
    return { status: "failed", reason: "unavailable", values: parsed.values };
  }

  // The inquiry is stored: from here on nothing may turn that into a failure.
  try {
    const mail = await composeMail(parsed.inquiry);
    after(() => notifyInquiry(mail));
  } catch (error) {
    console.error("[inquiry] notification mail not sent:", error instanceof Error ? error.name : error);
  }

  return { status: "done", email: parsed.inquiry.email };
}
