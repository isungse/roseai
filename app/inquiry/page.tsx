import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { INQUIRY_HREF, INQUIRY_LISTED } from "@/lib/data/inquiry";
import { TOUR_HREF } from "@/lib/data/works";
import { worksMetadata } from "@/lib/works/metadata";

import { inquiryFormCopy } from "./_components/copy";
import { InquiryForm } from "./_components/InquiryForm";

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

  return (
    <section>
      <div className="shell py-16 md:py-20 lg:py-28">
        <div className="mx-auto max-w-3xl">
          {/* Heard, not drawn: the page shows the form alone (owner, 2026-12-26). */}
          <h1 className="sr-only">{t("title")}</h1>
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
      </div>
    </section>
  );
}
