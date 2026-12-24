import { useTranslations } from "next-intl";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { INQUIRY_HREF, INQUIRY_LISTED } from "@/lib/data/inquiry";
import { featureHref, TOUR_HREF, WORKS_FEATURES } from "@/lib/data/works";

import { Logo } from "./Logo";
import { TopBarNav } from "./TopBarNav";

// One bar for the whole site (works spec §2.1): product logo → home, the five
// features and the tour, then the inquiry button. No language toggle — the
// site is Korean-only.
export function TopBar() {
  const t = useTranslations();

  const links = [
    ...WORKS_FEATURES.map((f) => ({
      href: featureHref(f.slug),
      label: t(`works.features.${f.slug}.name`),
    })),
    { href: TOUR_HREF, label: t("works.nav.tour") },
  ];

  // Rendered twice, one per layout, so the focus order follows what is on
  // screen: beside the logo on small screens, after the menu on wide ones.
  // The hidden copy is `display: none`, out of the tab order and the tree.
  const inquiry = (className: string) => (
    <ButtonLink href={INQUIRY_HREF} size="sm" className={className}>
      {t("common.inquiry")}
    </ButtonLink>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-hair bg-paper/90 backdrop-blur-md">
      <div className="flex flex-col lg:h-16 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <div className="flex h-16 items-center justify-between px-7 md:px-10 lg:px-0">
          <Logo product />
          {INQUIRY_LISTED && inquiry("lg:hidden")}
        </div>
        <div className="min-w-0 lg:flex lg:items-center lg:gap-3">
          <TopBarNav
            label={t("common.productNav")}
            links={links}
            previousLabel={t("works.nav.previous")}
            nextLabel={t("works.nav.next")}
          />
          {INQUIRY_LISTED && inquiry("hidden lg:inline-flex")}
        </div>
      </div>
    </header>
  );
}
