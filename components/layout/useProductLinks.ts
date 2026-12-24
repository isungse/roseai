import { useTranslations } from "next-intl";

import { featureHref, TOUR_HREF, WORKS_FEATURES } from "@/lib/data/works";

/** The product menu, in one order and wording for the TopBar and the intro. */
export function useProductLinks() {
  const t = useTranslations("works");

  return [
    ...WORKS_FEATURES.map((f) => ({
      href: featureHref(f.slug),
      label: t(`features.${f.slug}.name`),
    })),
    { href: TOUR_HREF, label: t("nav.tour") },
  ];
}
