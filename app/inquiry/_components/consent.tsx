import { Check } from "lucide-react";

import { PRIVACY_HREF } from "@/lib/data/inquiry";

import type { InquiryConsentCopy } from "./copy";
import { describedBy, fieldId, FieldNotes } from "./fields";

interface ConsentFieldProps {
  copy: InquiryConsentCopy;
  error?: string;
  defaultChecked: boolean;
}

/** The privacy notice the visitor agrees to, and the agreement itself. */
export function ConsentField({ copy, error, defaultChecked }: ConsentFieldProps) {
  const id = fieldId("consent");
  return (
    <div>
      <div className="rounded-md bg-g50 p-5 text-sm text-copy">
        <h3 className="font-semibold text-ink">{copy.title}</h3>
        <p className="mt-2">{copy.intro}</p>
        <dl className="mt-4 grid gap-x-5 gap-y-2 sm:grid-cols-[auto_1fr]">
          {copy.items.map((item) => (
            <div key={item.term} className="contents">
              <dt className="font-medium text-ink">{item.term}</dt>
              <dd className="mb-2 sm:mb-0">{item.description}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4">{copy.extra}</p>
        {/* A new window, so what the visitor has typed stays on this page. */}
        <a
          href={PRIVACY_HREF}
          target="_blank"
          className="mt-1 inline-flex min-h-11 items-center font-medium text-ink underline underline-offset-4 hover:text-brand"
        >
          {copy.policy}
          <span className="sr-only"> ({copy.newWindow})</span>
        </a>
      </div>
      <label className="mt-4 flex cursor-pointer items-start gap-3">
        <input
          type="checkbox"
          name="consent"
          id={id}
          defaultChecked={defaultChecked}
          required
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, { error })}
          className="peer sr-only"
        />
        <span
          aria-hidden="true"
          className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border border-g500 bg-paper text-transparent transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:ring-2 peer-focus-visible:ring-brand peer-focus-visible:ring-offset-2"
        >
          <Check size={16} strokeWidth={1.75} />
        </span>
        <span className="text-sm font-semibold">{copy.label}</span>
      </label>
      <FieldNotes id={id} field={{ error }} />
    </div>
  );
}
