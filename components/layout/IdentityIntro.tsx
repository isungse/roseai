import { useTranslations } from "next-intl";
import Link from "next/link";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { INQUIRY_HREF, INQUIRY_LISTED } from "@/lib/data/inquiry";
import { WORKS_PRODUCT_NAME } from "@/lib/data/works";
import { cn } from "@/lib/utils";

import { useProductLinks } from "./useProductLinks";

// In grid order. Each class holds where that square starts (app/globals.css).
const SQUARES = [
  "identity-square-tl bg-paper",
  "identity-square-tr bg-brand",
  "identity-square-bl bg-paper",
  "identity-square-br bg-paper",
];

// Identity intro (works spec §3.1): four scattered squares gather into the
// company mark, one sentence under it. It says who we are, so it carries no
// product screens, feature tiles or numbers, and the page's h1 stays in the
// hero below.
export function IdentityIntro() {
  const t = useTranslations("works.intro");
  const common = useTranslations("common");
  const links = useProductLinks();

  return (
    <section
      aria-label={t("label")}
      className="on-photo relative flex min-h-svh flex-col overflow-hidden bg-ink text-paper"
    >
      {/* The same shell as the TopBar, so the mark and the text keep one line
          with the page while it scrolls past. */}
      <div className="shell flex flex-1 flex-col">
        <div className="flex min-h-21 items-center justify-end">
          <nav aria-label={t("navLabel")} className={cn("hidden md:block", INQUIRY_LISTED && "mr-4 lg:mr-6")}>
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

        <div className="@container my-auto py-6">
          {/* The mark of `Logo`, sized to fill the shell. */}
          <div
            role="img"
            aria-label={WORKS_PRODUCT_NAME}
            className="flex items-center whitespace-nowrap text-identity-name font-extrabold"
          >
            <span className="grid size-[1.333em] shrink-0 grid-cols-2 grid-rows-2 gap-[0.055em]">
              {SQUARES.map((square) => (
                <span key={square} className={`identity-square ${square}`} />
              ))}
            </span>
            <span className="identity-hair ml-[0.667em] h-[1.222em] w-px shrink-0 bg-paper" />
            <span className="identity-word flex items-baseline gap-[0.444em] pl-[1.333em]">
              <span>
                ROSE<span className="text-brand">·AI</span>
              </span>
              <span className="mono text-[0.667em] font-semibold tracking-[0.08em]">WORKS</span>
            </span>
          </div>
          <p className="mt-[clamp(28px,4.6vw,68px)] text-identity font-semibold">{t("title")}</p>
          <p className="mt-2 text-identity-line font-medium text-paper/75 lg:mt-3">{t("tagline")}</p>
        </div>

        <div
          aria-hidden="true"
          className="flex flex-col items-center gap-2.5 pb-6 text-sm font-semibold lg:pb-10"
        >
          <span className="relative block h-12 w-px overflow-hidden bg-paper/40">
            <span className="identity-cue absolute inset-x-0 top-0 h-4 bg-paper" />
          </span>
          {t("scroll")}
        </div>
      </div>
    </section>
  );
}
