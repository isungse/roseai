import { useTranslations } from "next-intl";

import { featureHref, WORKS_FEATURES } from "@/lib/data/works";

import { CoreFeatureList } from "./CoreFeatureList";
import { ScreenPicture } from "./ScreenPicture";
import { SectionHeading } from "./SectionHeading";

/** The five features every company uses daily. The other menus belong to the tour (works spec §3). */
export function CoreFeatures() {
  const t = useTranslations("works");

  const features = WORKS_FEATURES.map(({ slug, icon: Icon, preview }) => ({
    slug,
    href: featureHref(slug),
    name: t(`features.${slug}.name`),
    line: t(`core.items.${slug}.line`),
    icon: <Icon size={24} strokeWidth={1.75} aria-hidden="true" className="shrink-0" />,
    preview: (
      <ScreenPicture
        name={preview}
        alt={t(`core.items.${slug}.alt`)}
        sizes="(min-width: 1360px) 845px, 65vw"
      />
    ),
  }));

  return (
    <section id="features" className="scroll-mt-28 bg-g50 md:scroll-mt-16">
      <div className="shell py-16 md:py-20 lg:py-28">
        <SectionHeading title={t("core.title")} lead={t("core.lead")} />
        <CoreFeatureList features={features} />
      </div>
    </section>
  );
}
