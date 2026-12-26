import type { getTranslations } from "next-intl/server";

import {
  INQUIRY_HEADCOUNTS,
  INQUIRY_MAX_LENGTH,
  INQUIRY_TOPICS,
  type InquiryErrorCode,
  type InquiryField,
} from "@/lib/data/inquiry";

export interface InquiryOption {
  value: string;
  label: string;
}

export interface InquiryConsentCopy {
  title: string;
  intro: string;
  items: { term: string; description: string }[];
  extra: string;
  policy: string;
  newWindow: string;
  label: string;
}

/** Every string the form shows, resolved on the server (code-style.md "use client"). */
export interface InquiryFormCopy {
  title: string;
  requiredNote: string;
  optional: string;
  fields: {
    company: { label: string };
    name: { label: string };
    email: { label: string; hint: string };
    phone: { label: string; hint: string };
    headcount: { label: string; none: string; options: InquiryOption[] };
    topic: { label: string; options: InquiryOption[] };
    message: { label: string; hint: string };
  };
  consent: InquiryConsentCopy;
  submit: string;
  pending: string;
  invalid: string;
  errors: Record<InquiryField, Partial<Record<InquiryErrorCode, string>>>;
  failed: { unavailable: string; rateLimited: string };
  done: { title: string; body: string };
}

type Translator = Awaited<ReturnType<typeof getTranslations>>;

/** Builds the form copy from the `inquiry.form` messages. */
export function inquiryFormCopy(t: Translator): InquiryFormCopy {
  const max = INQUIRY_MAX_LENGTH;

  return {
    title: t("title"),
    requiredNote: t("requiredNote"),
    optional: t("optional"),
    fields: {
      company: { label: t("fields.company.label") },
      name: { label: t("fields.name.label") },
      email: { label: t("fields.email.label"), hint: t("fields.email.hint") },
      phone: { label: t("fields.phone.label"), hint: t("fields.phone.hint") },
      headcount: {
        label: t("fields.headcount.label"),
        none: t("fields.headcount.none"),
        options: INQUIRY_HEADCOUNTS.map(({ value, key }) => ({
          value,
          label: t(`fields.headcount.options.${key}`),
        })),
      },
      topic: {
        label: t("fields.topic.label"),
        options: INQUIRY_TOPICS.map(({ value, key }) => ({
          value,
          label: t(`fields.topic.options.${key}`),
        })),
      },
      message: { label: t("fields.message.label"), hint: t("fields.message.hint") },
    },
    consent: {
      title: t("consent.title"),
      intro: t("consent.intro"),
      items: t.raw("consent.items") as InquiryConsentCopy["items"],
      extra: t("consent.extra"),
      policy: t("consent.policy"),
      newWindow: t("consent.newWindow"),
      label: t("consent.label"),
    },
    submit: t("submit"),
    pending: t("pending"),
    invalid: t("invalid"),
    errors: {
      company: {
        required: t("errors.company.required"),
        tooLong: t("errors.company.tooLong", { max: max.company }),
      },
      name: {
        required: t("errors.name.required"),
        tooLong: t("errors.name.tooLong", { max: max.name }),
      },
      email: {
        required: t("errors.email.required"),
        tooLong: t("errors.email.tooLong"),
        invalid: t("errors.email.invalid"),
      },
      phone: {
        tooLong: t("errors.phone.tooLong", { max: max.phone }),
        invalid: t("errors.phone.invalid"),
      },
      headcount: { invalid: t("errors.headcount.invalid") },
      topic: {
        required: t("errors.topic.required"),
        invalid: t("errors.topic.invalid"),
      },
      message: {
        required: t("errors.message.required"),
        tooLong: t("errors.message.tooLong", { max: max.message }),
      },
      consent: { required: t("errors.consent.required") },
    },
    failed: {
      unavailable: t("failed.unavailable"),
      rateLimited: t("failed.rateLimited"),
    },
    done: { title: t("done.title"), body: t("done.body") },
  };
}
