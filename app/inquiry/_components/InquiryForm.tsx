"use client";

import {
  useActionState,
  useEffect,
  useRef,
  useState,
  useTransition,
  type FormEvent,
  type ReactNode,
} from "react";

import { CircleAlert, CircleCheck } from "lucide-react";

import { buttonClass } from "@/components/ui/buttonStyles";
import {
  EMPTY_INQUIRY_VALUES,
  INITIAL_INQUIRY_STATE,
  type InquiryField,
  type InquiryState,
} from "@/lib/data/inquiry";

import { submitInquiry } from "../actions";

import type { InquiryFormCopy } from "./copy";
import { InquiryFields } from "./InquiryFields";

interface InquiryFormProps {
  copy: InquiryFormCopy;
  /** Links shown under the confirmation, rendered by the server page. */
  doneActions: ReactNode;
}

const TITLE_ID = "inquiry-form-title";

// Two ways in, one action. Without JavaScript the browser posts the form
// (`action={formAction}`) and the answer arrives as `posted`. With it, the
// action is called directly, so a request that never reaches the server
// (offline, a deploy in between) becomes a notice instead of an error page
// and the fields keep what the visitor typed, since nothing resets them.
function useInquirySubmit() {
  const [posted, formAction] = useActionState(submitInquiry, INITIAL_INQUIRY_STATE);
  const [called, setCalled] = useState<InquiryState | null>(null);
  const [pending, startTransition] = useTransition();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const formData = new FormData(event.currentTarget);
    startTransition(async () => {
      try {
        setCalled(await submitInquiry(INITIAL_INQUIRY_STATE, formData));
      } catch {
        setCalled({ status: "failed", reason: "unavailable", values: EMPTY_INQUIRY_VALUES });
      }
    });
  }

  return { state: called ?? posted, posted, formAction, handleSubmit, pending };
}

// Each answer moves focus to what changed: the first rejected field, the
// failure notice, or the confirmation that replaces the form.
function useAnswerFocus(state: InquiryState) {
  const formRef = useRef<HTMLFormElement>(null);
  const noticeRef = useRef<HTMLParagraphElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (state.status === "invalid") {
      const invalid = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
      const control = invalid?.matches("input, textarea, select")
        ? invalid
        : invalid?.querySelector<HTMLElement>("input");
      control?.focus();
    } else if (state.status === "failed") {
      noticeRef.current?.focus();
    } else if (state.status === "done") {
      doneRef.current?.focus();
    }
  }, [state]);

  return { formRef, noticeRef, doneRef };
}

export function InquiryForm({ copy, doneActions }: InquiryFormProps) {
  const { state, posted, formAction, handleSubmit, pending } = useInquirySubmit();
  const { formRef, noticeRef, doneRef } = useAnswerFocus(state);

  if (state.status === "done") {
    return (
      <div role="status" className="self-start rounded-lg border border-hair p-6 md:p-10">
        <CircleCheck size={24} strokeWidth={1.75} aria-hidden="true" className="text-brand" />
        <h2 ref={doneRef} tabIndex={-1} className="mt-5 text-h3 font-bold tracking-tight outline-none">
          {copy.done.title}
        </h2>
        <p className="mt-3 text-body text-copy">{copy.done.body}</p>
        {state.email && <p className="mt-2 font-input text-body font-semibold">{state.email}</p>}
        <div className="mt-8 flex flex-wrap gap-3">{doneActions}</div>
      </div>
    );
  }

  // Only a posted form is rendered anew and needs its values put back.
  const values = posted.status === "invalid" || posted.status === "failed" ? posted.values : EMPTY_INQUIRY_VALUES;
  const errorOf = (field: InquiryField) => {
    const code = state.status === "invalid" ? state.errors[field] : undefined;
    return code ? copy.errors[field][code] : undefined;
  };
  const notice =
    state.status === "invalid" ? copy.invalid : state.status === "failed" ? copy.failed[state.reason] : null;

  return (
    <form
      ref={formRef}
      action={formAction}
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby={TITLE_ID}
      className="self-start rounded-lg border border-hair p-6 md:p-10"
    >
      <h2 id={TITLE_ID} className="text-h3 font-bold tracking-tight">
        {copy.title}
      </h2>
      <p className="mt-2 text-sm text-g500">{copy.requiredNote}</p>

      {notice && (
        <p
          ref={noticeRef}
          tabIndex={-1}
          role="alert"
          className="mt-6 flex scroll-mt-32 items-start gap-2 rounded-md border border-brand px-4 py-3 text-sm font-medium text-brand outline-none"
        >
          <CircleAlert size={16} strokeWidth={1.75} aria-hidden="true" className="mt-0.5 shrink-0" />
          {notice}
        </p>
      )}

      {/* Honeypot: off screen and out of the tab order, so only a script fills
          it; the action drops such a submission. */}
      <div aria-hidden="true" className="sr-only">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>

      <InquiryFields copy={copy} values={values} errorOf={errorOf} />

      <button
        type="submit"
        disabled={pending}
        aria-busy={pending}
        className={buttonClass({
          className: "mt-8 w-full disabled:cursor-not-allowed disabled:bg-g500 sm:w-auto",
        })}
      >
        <span>{pending ? copy.pending : copy.submit}</span>
        <span aria-hidden="true">→</span>
      </button>
    </form>
  );
}
