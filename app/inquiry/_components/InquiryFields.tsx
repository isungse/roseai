import { INQUIRY_MAX_LENGTH, type InquiryField, type InquiryValues } from "@/lib/data/inquiry";

import { ChoiceField, ConsentField } from "./choices";
import type { InquiryFormCopy } from "./copy";
import { SelectField, TextAreaField, TextField } from "./fields";

interface InquiryFieldsProps {
  copy: InquiryFormCopy;
  /** Starting values: empty, or what a posted form carried (InquiryForm). */
  values: InquiryValues;
  /** The message for a rejected field, if the last answer rejected it. */
  errorOf: (field: InquiryField) => string | undefined;
}

/** Every field of the inquiry form, in the order the visitor fills them. */
export function InquiryFields({ copy, values, errorOf }: InquiryFieldsProps) {
  const { fields, optional } = copy;

  return (
    <div className="mt-8 flex flex-col gap-7">
      <div className="grid gap-7 md:grid-cols-2 md:gap-5">
        <TextField
          field={{ label: fields.company.label, error: errorOf("company") }}
          name="company"
          autoComplete="organization"
          maxLength={INQUIRY_MAX_LENGTH.company}
          required
          defaultValue={values.company}
        />
        <TextField
          field={{ label: fields.name.label, error: errorOf("name") }}
          name="name"
          autoComplete="name"
          maxLength={INQUIRY_MAX_LENGTH.name}
          required
          defaultValue={values.name}
        />
      </div>
      <div className="grid gap-7 md:grid-cols-2 md:gap-5">
        <TextField
          field={{ ...fields.email, error: errorOf("email") }}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          maxLength={INQUIRY_MAX_LENGTH.email}
          required
          defaultValue={values.email}
        />
        <TextField
          field={{ ...fields.phone, optional, error: errorOf("phone") }}
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          maxLength={INQUIRY_MAX_LENGTH.phone}
          defaultValue={values.phone}
        />
      </div>
      <ChoiceField
        field={{ label: fields.topic.label, error: errorOf("topic") }}
        name="topic"
        options={fields.topic.options}
        defaultValue={values.topic}
      />
      <SelectField
        field={{ label: fields.headcount.label, optional, error: errorOf("headcount") }}
        name="headcount"
        none={fields.headcount.none}
        options={fields.headcount.options}
        defaultValue={values.headcount}
      />
      <TextAreaField
        field={{ ...fields.message, error: errorOf("message") }}
        name="message"
        rows={6}
        maxLength={INQUIRY_MAX_LENGTH.message}
        required
        defaultValue={values.message}
      />
      <ConsentField copy={copy.consent} error={errorOf("consent")} defaultChecked={values.consent} />
    </div>
  );
}
