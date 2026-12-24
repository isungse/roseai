import {
  INQUIRY_HEADCOUNTS,
  INQUIRY_MAX_LENGTH,
  INQUIRY_TOPICS,
  type InquiryErrorCode,
  type InquiryField,
  type InquiryHeadcount,
  type InquiryTextField,
  type InquiryTopic,
  type InquiryValues,
} from "@/lib/data/inquiry";

/** A validated inquiry, ready to store. */
export interface Inquiry {
  company: string;
  name: string;
  email: string;
  phone: string | null;
  headcount: InquiryHeadcount | null;
  topic: InquiryTopic;
  message: string;
}

type InquiryErrors = Partial<Record<InquiryField, InquiryErrorCode>>;

export type InquiryParseResult =
  | { ok: true; inquiry: Inquiry; values: InquiryValues }
  | { ok: false; errors: InquiryErrors; values: InquiryValues };

// Pragmatic address check: dot-separated local part, a domain with at least
// one dot and a 2+ letter TLD. The real proof is that a reply arrives.
const EMAIL_RE =
  /^[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/;

// Digits with the separators people type (+82 10-1234-5678, 031.123.4567, ext).
const PHONE_RE = /^[0-9+()\-.\s]{7,}$/;

const REQUIRED_TEXT: readonly InquiryTextField[] = ["company", "name", "email", "message"];

// Browsers post textarea line breaks as CRLF, which would count twice against
// the same limit the `maxLength` attribute enforces with single line breaks.
function text(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value.replace(/\r\n?/g, "\n").trim() : "";
}

function isTopic(value: string): value is InquiryTopic {
  return INQUIRY_TOPICS.some((topic) => topic.value === value);
}

function isHeadcount(value: string): value is InquiryHeadcount {
  return INQUIRY_HEADCOUNTS.some((headcount) => headcount.value === value);
}

function readValues(formData: FormData): InquiryValues {
  return {
    company: text(formData, "company"),
    name: text(formData, "name"),
    email: text(formData, "email"),
    phone: text(formData, "phone"),
    headcount: text(formData, "headcount"),
    topic: text(formData, "topic"),
    message: text(formData, "message"),
    consent: formData.get("consent") === "on",
  };
}

export function parseInquiry(formData: FormData): InquiryParseResult {
  const values = readValues(formData);
  const errors: InquiryErrors = {};

  for (const field of REQUIRED_TEXT) {
    if (!values[field]) errors[field] = "required";
  }
  for (const field of Object.keys(INQUIRY_MAX_LENGTH) as InquiryTextField[]) {
    if (values[field].length > INQUIRY_MAX_LENGTH[field]) errors[field] = "tooLong";
  }
  if (!errors.email && !EMAIL_RE.test(values.email)) errors.email = "invalid";
  if (values.phone && !errors.phone && !PHONE_RE.test(values.phone)) errors.phone = "invalid";
  if (values.headcount && !isHeadcount(values.headcount)) errors.headcount = "invalid";
  if (!isTopic(values.topic)) errors.topic = values.topic ? "invalid" : "required";
  if (!values.consent) errors.consent = "required";

  if (Object.keys(errors).length > 0 || !isTopic(values.topic)) {
    return { ok: false, errors, values };
  }

  return {
    ok: true,
    values,
    inquiry: {
      company: values.company,
      name: values.name,
      email: values.email,
      phone: values.phone || null,
      headcount: isHeadcount(values.headcount) ? values.headcount : null,
      topic: values.topic,
      message: values.message,
    },
  };
}
