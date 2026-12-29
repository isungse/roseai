import { useTranslations } from "next-intl";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { INQUIRY_HREF, INQUIRY_LISTED } from "@/lib/data/inquiry";

// Closing band of the home, feature and tour pages: after the product has
// been shown, the one next step the site offers is a 1:1 adoption inquiry.
// Light on purpose: on the home page it follows the black tour band.
export function InquiryBanner() {
  const t = useTranslations("inquiry.banner");
  if (!INQUIRY_LISTED) return null;

  return (
    <section className="bg-g50">
      <div className="shell flex flex-col gap-8 py-16 md:py-20 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <div className="max-w-2xl">
          <h2 className="text-h2 font-bold tracking-tight md:text-section">{t("title")}</h2>
          <p className="mt-4 text-pretty text-body text-copy md:text-body-lg">{t("body")}</p>
        </div>
        <ButtonLink href={INQUIRY_HREF} className="shrink-0 self-start lg:self-center">
          {t("button")}
        </ButtonLink>
      </div>
    </section>
  );
}
