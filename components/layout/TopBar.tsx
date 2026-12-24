import { useTranslations } from "next-intl";

import { TOUR_HREF } from "@/lib/data/works";

import { Logo } from "./Logo";
import { NavLink } from "./NavLink";
import { useProductLinks } from "./useProductLinks";

const LINK =
  "inline-flex h-11 items-center border-b-2 border-transparent text-sm font-medium text-copy transition-colors hover:text-ink aria-[current=page]:border-brand aria-[current=page]:font-semibold aria-[current=page]:text-ink md:h-16 md:px-3";

// One bar for the whole site (works spec §2.1). A phone gets two rows: logo and
// tour, then the five features side by side — all of them in view, nothing to
// scroll. From `md` everything sits on one line, tour last.
export function TopBar() {
  const t = useTranslations();
  const links = useProductLinks();

  return (
    <header className="sticky top-0 z-50 border-b border-hair bg-paper/95 backdrop-blur-md">
      <div className="shell flex flex-wrap items-center justify-between md:h-16 md:flex-nowrap">
        <div className="flex h-14 items-center md:h-16">
          <Logo product />
        </div>
        <NavLink
          href={TOUR_HREF}
          className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold hover:text-brand aria-[current=page]:text-brand md:hidden"
        >
          {t("works.nav.tour")} <span aria-hidden="true">→</span>
        </NavLink>
        <nav aria-label={t("common.productNav")} className="w-full md:w-auto">
          <ul className="flex items-center justify-between md:-mr-3 lg:gap-1">
            {links.map((link) => (
              <li key={link.href} className={link.href === TOUR_HREF ? "hidden md:block" : undefined}>
                <NavLink href={link.href} className={LINK}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
