import { useTranslations } from "next-intl";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { INQUIRY_HREF, INQUIRY_LISTED } from "@/lib/data/inquiry";

// Closing band of the home, feature and tour pages: after the product has
// been shown, the one next step the site offers is a 1:1 adoption inquiry.
export function InquiryBanner() {
  const t = useTranslations("inquiry.banner");
  if (!INQUIRY_LISTED) return null;

  return (
    <section className="border-t border-hair">
      <div className="px-6 py-16 md:px-10 md:py-20">
        <div className="flex flex-col gap-8 rounded-2xl bg-ink px-7 py-12 text-paper md:px-12 md:py-16 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
          <div>
            <p className="text-sm font-semibold">{t("eyebrow")}</p>
            <h2 className="mt-4 text-h3 font-bold tracking-tight md:text-section">
              {t("title")}
            </h2>
            <p className="mt-4 text-body md:text-body-lg">{t("body")}</p>
          </div>
          <ButtonLink href={INQUIRY_HREF} variant="inverse" className="shrink-0 self-start lg:self-auto">
            {t("button")}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
