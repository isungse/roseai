// Locale-invariant data for the adoption inquiry (/inquiry). Labels and
// messages live under `inquiry.*` in messages/ko.json (i18n.md).

export const INQUIRY_HREF = "/inquiry";

/** The privacy policy. The inquiry form is the only place that collects personal data, so the policy covers just that. */
export const PRIVACY_HREF = "/privacy";

/** The one address the site shows, on the privacy policy only (content.md). */
export const PRIVACY_CONTACT_EMAIL = "inquiry@roseai.co.kr";

/**
 * Whether the site leads visitors to the inquiry. The intro and top bar buttons, the closing band, the footer link and the
 * sitemap entry all follow this one switch, and the page is noindex while it is off. Off since 2026-12-25 (owner
 * decision): turn it on once the storage is connected and tested. The page still opens by its address, for testing.
 */
export const INQUIRY_LISTED: boolean = false;

/**
 * Version of the privacy notice the visitor agreed to, stored with each
 * inquiry. Bump it whenever `inquiry.form.consent.*` changes, so a stored
 * consent can always be matched to the text that was on screen.
 */
export const INQUIRY_NOTICE_VERSION = "2026-12-26";

/** `value` is what the form posts and the database stores; `key` names the label. */
export const INQUIRY_TOPICS = [
  { value: "adoption", key: "adoption" },
  { value: "demo", key: "demo" },
  { value: "feature", key: "feature" },
  { value: "other", key: "other" },
] as const;

export const INQUIRY_HEADCOUNTS = [
  { value: "up_to_50", key: "upTo50" },
  { value: "up_to_300", key: "upTo300" },
  { value: "up_to_1000", key: "upTo1000" },
  { value: "over_1000", key: "over1000" },
] as const;

export type InquiryTopic = (typeof INQUIRY_TOPICS)[number]["value"];
export type InquiryHeadcount = (typeof INQUIRY_HEADCOUNTS)[number]["value"];

/** Upper bounds shared by the inputs, the validation and the table checks. */
export const INQUIRY_MAX_LENGTH = {
  company: 100,
  name: 50,
  email: 254,
  phone: 30,
  message: 2000,
} as const;

export type InquiryTextField = keyof typeof INQUIRY_MAX_LENGTH;
export type InquiryField = InquiryTextField | "headcount" | "topic" | "consent";

/** Why a field was rejected; the form maps a code to its message. */
export type InquiryErrorCode = "required" | "tooLong" | "invalid";

/** What the visitor typed, echoed back so a rejected form keeps its values. */
export interface InquiryValues {
  company: string;
  name: string;
  email: string;
  phone: string;
  headcount: string;
  topic: string;
  message: string;
  consent: boolean;
}

export const EMPTY_INQUIRY_VALUES: InquiryValues = {
  company: "",
  name: "",
  email: "",
  phone: "",
  headcount: "",
  topic: "",
  message: "",
  consent: false,
};

/** What the action answers. `values` refill a form the server renders anew. */
export type InquiryState =
  | { status: "idle" }
  | {
      status: "invalid";
      errors: Partial<Record<InquiryField, InquiryErrorCode>>;
      values: InquiryValues;
    }
  | { status: "failed"; reason: "rateLimited" | "unavailable"; values: InquiryValues }
  | { status: "done"; email: string };

export const INITIAL_INQUIRY_STATE: InquiryState = { status: "idle" };
