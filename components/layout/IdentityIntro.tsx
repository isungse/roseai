import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { INQUIRY_HREF, INQUIRY_LISTED } from "@/lib/data/inquiry";
import { WORKS_PRODUCT_NAME } from "@/lib/data/works";
import { cn } from "@/lib/utils";
import introPhoto from "@/public/images/intro-desk.jpg";

import { Logo } from "./Logo";
import { useProductLinks } from "./useProductLinks";

// `cover` fits the photo to the height on any window narrower than 16:9, so a
// portrait phone draws it far wider than its screen.
const PHOTO_SIZES = "(max-aspect-ratio: 16/9) 178vh, 100vw";

// Identity intro (works spec §3.1): one photo and one sentence ahead of the
// home page. It says who we are, so it carries no product screens, feature
// tiles or numbers, and the page's h1 stays in the hero below.
export function IdentityIntro() {
  const t = useTranslations("works.intro");
  const common = useTranslations("common");
  const links = useProductLinks();

  return (
    <section
      aria-label={t("label")}
      className="on-photo relative flex min-h-svh flex-col overflow-hidden bg-ink text-paper"
    >
      <Image
        src={introPhoto}
        alt={t("imageAlt")}
        fill
        sizes={PHOTO_SIZES}
        // Fills a 4K screen, where the default 75 smears hair and fabric.
        quality={85}
        loading="eager"
        fetchPriority="high"
        className="identity-photo"
      />
      <div aria-hidden="true" className="identity-shade absolute inset-0" />

      {/* The same shell as the TopBar, so the logo and the text keep one line
          while the page scrolls past. */}
      <div className="shell relative flex flex-1 flex-col">
        <div className="identity-fade flex min-h-21 items-center justify-between">
          <Logo product inverse />
          <nav aria-label={t("navLabel")} className={cn("hidden md:block", INQUIRY_LISTED && "ml-auto mr-4 lg:mr-6")}>
            <ul className={cn("flex lg:gap-6", INQUIRY_LISTED ? "gap-3" : "gap-5")}>
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-11 items-center text-sm font-semibold underline-offset-4 hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {INQUIRY_LISTED && (
            <ButtonLink href={INQUIRY_HREF} variant="inverse" size="sm">
              {common("inquiry")}
            </ButtonLink>
          )}
        </div>

        <div className="mt-auto flex flex-wrap items-end justify-between gap-x-12 gap-y-7 pb-12 lg:pb-14">
          <p className="identity-rise whitespace-pre-line text-identity font-bold">
            {t("title")}
          </p>
          <div className="identity-fade-late ml-auto flex items-end gap-7 pb-1 lg:pb-3.5">
            <p className="text-right">
              <span className="block text-identity-line font-bold">
                {t("tagline")}
              </span>
              <span className="mt-1 block text-identity-name font-medium lg:mt-2">
                {WORKS_PRODUCT_NAME}
              </span>
            </p>
            <div
              aria-hidden="true"
              className="flex flex-col items-center gap-2.5 text-sm font-semibold"
            >
              <span className="relative block h-12 w-px overflow-hidden bg-paper/40">
                <span className="identity-cue absolute inset-x-0 top-0 h-4 bg-paper" />
              </span>
              {t("scroll")}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
