import { useTranslations } from "next-intl";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { TOUR_HREF } from "@/lib/data/works";

export function TourBanner() {
  const t = useTranslations("works.tourBanner");

  return (
    <section className="on-photo bg-ink text-paper">
      <div className="shell flex flex-col gap-8 py-16 md:py-20 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <div className="max-w-2xl">
          <h2 className="text-h2 font-bold tracking-tight md:text-section">{t("title")}</h2>
          <p className="mt-4 text-pretty text-body text-paper/80 md:text-body-lg">{t("body")}</p>
        </div>
        <ButtonLink href={TOUR_HREF} className="shrink-0 self-start hover:bg-paper hover:text-ink lg:self-center">
          {t("button")}
        </ButtonLink>
      </div>
    </section>
  );
}
