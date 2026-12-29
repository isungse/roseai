import { useTranslations } from "next-intl";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { INQUIRY_HREF, INQUIRY_LISTED } from "@/lib/data/inquiry";
import { TOUR_HREF } from "@/lib/data/works";
import { cn } from "@/lib/utils";

import { Logo } from "./Logo";
import { NavLink } from "./NavLink";
import { useProductLinks } from "./useProductLinks";

const LINK =
  "inline-flex h-11 items-center border-b-2 border-transparent text-sm font-medium text-copy transition-colors hover:text-ink aria-[current=page]:border-brand aria-[current=page]:font-semibold aria-[current=page]:text-ink md:h-16";

// One bar for the whole site (works spec §2.1). A phone gets two rows: logo and
// tour, then the five features side by side — all of them in view, nothing to
// scroll. From `md` everything sits on one line, tour last.
//
// With the inquiry listed, its button closes the line. A phone has no room
// for it beside the tour link, so there it takes that link's place (the hero
// and the footer still lead to the tour), and `md` tightens the menu.
export function TopBar() {
  const t = useTranslations();
  const links = useProductLinks();

  // Rendered twice, one per layout, so the focus order follows what is on
  // screen. The hidden copy is `display: none`, out of the tab order.
  const inquiry = (className: string) =>
    INQUIRY_LISTED && (
      <ButtonLink href={INQUIRY_HREF} size="sm" className={className}>
        {t("common.inquiry")}
      </ButtonLink>
    );

  return (
    <header className="sticky top-0 z-50 border-b border-hair bg-paper/95 backdrop-blur-md">
      <div className="shell flex flex-wrap items-center justify-between md:h-16 md:flex-nowrap">
        <div className="flex h-14 items-center md:h-16">
          <Logo product />
        </div>
        <NavLink
          href={TOUR_HREF}
          className={cn(
            "min-h-11 items-center gap-1 text-sm font-semibold hover:text-brand aria-[current=page]:text-brand md:hidden",
            INQUIRY_LISTED ? "ml-auto mr-4 hidden sm:inline-flex" : "inline-flex",
          )}
        >
          {t("works.nav.tour")} <span aria-hidden="true">→</span>
        </NavLink>
        {inquiry("md:hidden")}
        <nav aria-label={t("common.productNav")} className={cn("w-full md:w-auto", INQUIRY_LISTED && "md:ml-auto md:mr-3")}>
          <ul className={cn("flex items-center justify-between lg:gap-1", !INQUIRY_LISTED && "md:-mr-3")}>
            {links.map((link) => (
              <li key={link.href} className={link.href === TOUR_HREF ? "hidden md:block" : undefined}>
                <NavLink href={link.href} className={cn(LINK, INQUIRY_LISTED ? "md:px-1.5 lg:px-3" : "md:px-3")}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        {inquiry("hidden md:inline-flex")}
      </div>
    </header>
  );
}
