import "server-only";

import { serverEnv } from "@/lib/env.server";

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const TIMEOUT_MS = 8000;

export interface InquiryMail {
  subject: string;
  text: string;
  /** The visitor's address, so the operator answers by replying. */
  replyTo: string;
}

/**
 * Tells the operator that an inquiry arrived (Resend). It never throws: the
 * inquiry is already stored, and a missed mail must not turn a received
 * inquiry into an error on the visitor's screen. Off until the three
 * variables in deployment.md are set.
 */
export async function notifyInquiry(mail: InquiryMail): Promise<void> {
  const notifier = serverEnv.inquiryNotifier;
  if (!notifier) return;

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${notifier.apiKey}`,
        "Content-Type": "application/json",
        // Resend turns away requests without a User-Agent.
        "User-Agent": "roseai-works-site",
      },
      body: JSON.stringify({
        from: notifier.from,
        to: notifier.to.split(",").map((address) => address.trim()).filter(Boolean),
        subject: mail.subject,
        text: mail.text,
        reply_to: [mail.replyTo],
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) {
      console.error(`[inquiry] notification mail failed: HTTP ${response.status}`);
    }
  } catch (error) {
    console.error(
      "[inquiry] notification mail failed:",
      error instanceof Error ? error.name : "unknown error",
    );
  }
}
