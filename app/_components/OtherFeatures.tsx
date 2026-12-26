import { useTranslations } from "next-intl";
import Link from "next/link";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { featureHref, TOUR_HREF, WORKS_FEATURES, type WorksFeatureSlug } from "@/lib/data/works";

import { SectionHeading } from "./SectionHeading";

interface OtherFeaturesProps {
  current: WorksFeatureSlug;
}

export function OtherFeatures({ current }: OtherFeaturesProps) {
  const t = useTranslations("works");
  const others = WORKS_FEATURES.filter((feature) => feature.slug !== current);

  return (
    <section className="border-t border-hair">
      <div className="shell py-16 md:py-20 lg:py-28">
        <SectionHeading title={t("featurePage.othersTitle")} />
        <ul className="mt-10 grid gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-4 lg:gap-6">
          {others.map(({ slug, icon: Icon }) => (
            <li key={slug}>
              <Link
                href={featureHref(slug)}
                className="flex h-full items-center gap-4 rounded-lg border border-hair px-5 py-4 transition-colors hover:border-ink lg:flex-col lg:items-start lg:py-5"
              >
                <Icon size={24} strokeWidth={1.75} aria-hidden="true" className="shrink-0" />
                <span>
                  <span className="block text-body-lg font-bold">{t(`features.${slug}.name`)}</span>
                  <span className="block text-body text-copy">{t(`core.items.${slug}.line`)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <ButtonLink href={TOUR_HREF} className="mt-10">
          {t("featurePage.tourButton")}
        </ButtonLink>
      </div>
    </section>
  );
}
