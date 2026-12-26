import { useTranslations } from "next-intl";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { TOUR_HREF } from "@/lib/data/works";

import { ScreenPicture } from "./ScreenPicture";

interface AccentedProps {
  text: string;
  /** One phrase inside `text` drawn in brand red (design-system: accent phrase). */
  accent: string;
}

function Accented({ text, accent }: AccentedProps) {
  const at = text.indexOf(accent);
  if (!accent || at < 0) return text;
  return (
    <>
      {text.slice(0, at)}
      <span className="text-brand">{accent}</span>
      {text.slice(at + accent.length)}
    </>
  );
}

export function WorksHero() {
  const t = useTranslations("works.hero");

  return (
    <section className="overflow-hidden">
      <div className="shell pt-12 md:pb-20 md:pt-20 lg:pb-28">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-body font-semibold text-brand">{t("eyebrow")}</p>
          <h1 className="mt-4 whitespace-pre-line text-h2 font-bold leading-snug tracking-tight md:text-intro">
            {t("title")}
          </h1>
          <p className="mx-auto mt-5 max-w-prose whitespace-pre-line text-balance text-body text-copy md:text-body-lg">
            <Accented text={t("lead")} accent={t("accent")} />
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/#updates">{t("ctaUpdates")}</ButtonLink>
            <ButtonLink href={TOUR_HREF} variant="secondary">
              {t("ctaTour")}
            </ButtonLink>
          </div>
        </div>

        {/* The dashboard as a PC and a phone show it. A phone sees its own screen only, cut where the section ends. */}
        <div className="relative mt-12 md:mt-16 md:pb-16 md:pr-10 lg:pr-20">
          <div className="max-md:mx-auto max-md:max-h-136 max-md:max-w-sm overflow-hidden rounded-t-2xl border border-hair shadow-lg max-md:border-b-0 md:rounded-lg">
            <ScreenPicture
              name="dashboard"
              alt={t("desktopAlt")}
              sizes="(min-width: 1360px) 1200px, calc(100vw - 120px)"
              phoneSizes="(min-width: 432px) 384px, calc(100vw - 48px)"
            />
          </div>
          <div className="absolute bottom-0 right-0 hidden w-1/5 min-w-44 overflow-hidden rounded-2xl border border-hair bg-paper shadow-lg md:block">
            <ScreenPicture name="dashboardPhone" alt={t("mobileAlt")} sizes="(min-width: 1360px) 256px, 20vw" />
          </div>
        </div>
      </div>
    </section>
  );
}
