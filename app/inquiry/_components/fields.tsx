import type { ComponentProps, ReactNode } from "react";

import { CircleAlert } from "lucide-react";

import type { InquiryOption } from "./copy";

/** Label, help and error text of one field. */
export interface FieldText {
  label: string;
  /** "선택" tag for a field that may stay empty. */
  optional?: string;
  hint?: string;
  error?: string;
}

// `font-input`: typed text is drawn in the system font (design-system.md).
// `scroll-mt-32` keeps a focused field clear of the sticky bar. Variants append
// to this string instead of going through `cn()`: tailwind-merge reads the
// custom size `text-body` as a colour and drops it next to `text-ink`.
const CONTROL =
  "w-full scroll-mt-32 rounded-sm border border-hair bg-paper px-4 py-3 font-input text-body text-ink transition-colors focus:border-brand focus:ring-1 focus:ring-brand aria-[invalid=true]:border-brand";

export function fieldId(name: string | undefined): string {
  return `inquiry-${name}`;
}

/** Ids of the help and error text under a control, for `aria-describedby`. */
export function describedBy(
  id: string,
  field: Pick<FieldText, "hint" | "error">,
): string | undefined {
  const ids = [field.hint && `${id}-hint`, field.error && `${id}-error`].filter(Boolean);
  return ids.length > 0 ? ids.join(" ") : undefined;
}

export function FieldNotes({ id, field }: { id: string; field: Pick<FieldText, "hint" | "error"> }) {
  return (
    <>
      {field.hint && (
        <p id={`${id}-hint`} className="mt-2 text-sm text-g500">
          {field.hint}
        </p>
      )}
      {field.error && (
        <p id={`${id}-error`} className="mt-2 flex items-start gap-2 text-sm font-medium text-brand">
          <CircleAlert size={16} strokeWidth={1.75} aria-hidden="true" className="mt-0.5 shrink-0" />
          {field.error}
        </p>
      )}
    </>
  );
}

function FieldShell({ id, field, children }: { id: string; field: FieldText; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="flex items-baseline gap-2 text-sm font-semibold">
        {field.label}
        {field.optional && <span className="font-normal text-g500">{field.optional}</span>}
      </label>
      <div className="mt-2">{children}</div>
      <FieldNotes id={id} field={field} />
    </div>
  );
}

interface TextFieldProps extends Omit<ComponentProps<"input">, "id" | "className"> {
  field: FieldText;
}

export function TextField({ field, ...input }: TextFieldProps) {
  const id = fieldId(input.name);
  return (
    <FieldShell id={id} field={field}>
      <input
        {...input}
        id={id}
        aria-invalid={field.error ? true : undefined}
        aria-describedby={describedBy(id, field)}
        className={CONTROL}
      />
    </FieldShell>
  );
}

interface TextAreaFieldProps extends Omit<ComponentProps<"textarea">, "id" | "className"> {
  field: FieldText;
}

export function TextAreaField({ field, ...textarea }: TextAreaFieldProps) {
  const id = fieldId(textarea.name);
  return (
    <FieldShell id={id} field={field}>
      <textarea
        {...textarea}
        id={id}
        aria-invalid={field.error ? true : undefined}
        aria-describedby={describedBy(id, field)}
        className={`${CONTROL} block min-h-40 resize-y`}
      />
    </FieldShell>
  );
}

interface SelectFieldProps extends Omit<ComponentProps<"select">, "id" | "className" | "children"> {
  field: FieldText;
  /** Label of the empty first option. */
  none: string;
  options: InquiryOption[];
}

export function SelectField({ field, none, options, ...select }: SelectFieldProps) {
  const id = fieldId(select.name);
  return (
    <FieldShell id={id} field={field}>
      <select
        {...select}
        id={id}
        aria-invalid={field.error ? true : undefined}
        aria-describedby={describedBy(id, field)}
        className={`${CONTROL} min-h-12 outline-none`}
      >
        <option value="">{none}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </FieldShell>
  );
}
