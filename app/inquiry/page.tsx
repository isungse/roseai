import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { INQUIRY_HREF, INQUIRY_LISTED } from "@/lib/data/inquiry";
import { TOUR_HREF } from "@/lib/data/works";
import { worksMetadata } from "@/lib/works/metadata";

import { inquiryFormCopy } from "./_components/copy";
import { InquiryForm } from "./_components/InquiryForm";

interface InquiryStep {
  title: string;
  body: string;
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("inquiry.meta");
  return {
    ...worksMetadata({
      path: INQUIRY_HREF,
      title: t("title"),
      description: t("description"),
    }),
    ...(!INQUIRY_LISTED && { robots: { index: false } }),
  };
}

// The one place a visitor can reach the maker: a 1:1 adoption inquiry.
export default async function InquiryPage() {
  const t = await getTranslations("inquiry");
  const form = await getTranslations("inquiry.form");
  const steps = t.raw("steps.items") as InquiryStep[];

  return (
    <section>
      <div className="grid gap-12 px-7 py-16 md:px-10 md:py-20 lg:grid-cols-[5fr_7fr] lg:gap-16 lg:py-28">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="mono cap text-xs font-medium tracking-[0.08em] text-brand">
            {t("eyebrow")}
          </p>
          <h1 className="mt-5 whitespace-pre-line text-h2 font-bold tracking-[-0.02em] md:text-h1">
            {t("title")}
          </h1>
          <p className="mt-6 max-w-prose text-body-lg text-g500">{t("lead")}</p>

          <h2 className="mt-12 border-t border-hair pt-8 text-body font-semibold">
            {t("steps.title")}
          </h2>
          <ol className="mt-5 flex flex-col gap-5">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span aria-hidden="true" className="mono pt-0.5 text-sm font-semibold text-brand">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="font-semibold">{step.title}</p>
                  <p className="mt-1 text-sm text-g500">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <InquiryForm
          copy={inquiryFormCopy(form)}
          doneActions={
            <>
              <ButtonLink href="/">{form("done.home")}</ButtonLink>
              <ButtonLink href={TOUR_HREF} variant="secondary">
                {form("done.tour")}
              </ButtonLink>
            </>
          }
        />
      </div>
    </section>
  );
}
