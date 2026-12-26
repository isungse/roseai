import { useTranslations } from "next-intl";
import Link from "next/link";

import { tourMenuHref, type WorksFeature } from "@/lib/data/works";

import { CompletedDocuments } from "./CompletedDocuments";
import { InquiryBanner } from "./InquiryBanner";
import { NoteList } from "./NoteList";
import { OtherFeatures } from "./OtherFeatures";
import { ScreenPicture } from "./ScreenPicture";
import { ScreenTile } from "./ScreenTile";
import { SectionHeading } from "./SectionHeading";

interface FeaturePageProps {
  feature: WorksFeature;
}

// Shared template of the five feature pages (works spec §5): the whole screen first, then one tile per thing
// it does, then what words are enough for.
export function FeaturePage({ feature }: FeaturePageProps) {
  const t = useTranslations("works");
  const f = `features.${feature.slug}`;
  const name = t(`${f}.name`);

  return (
    <>
      <section>
        <div className="shell pb-16 pt-12 md:pb-20 md:pt-20 lg:pb-28">
          <div className="max-w-3xl">
            <p className="text-body font-semibold text-brand">{name}</p>
            <h1 className="mt-3 whitespace-pre-line text-h2 font-bold tracking-tight md:text-intro">
              {t(`${f}.tagline`)}
            </h1>
            <p className="mt-5 text-pretty text-body text-copy md:text-body-lg">{t(`${f}.lead`)}</p>
            <Link
              href={tourMenuHref(feature.menu)}
              prefetch={false}
              className="mt-4 inline-flex min-h-11 items-center gap-2 text-body font-semibold underline-offset-4 hover:underline"
            >
              {t("featurePage.open")} <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="mt-8 overflow-hidden rounded-lg border border-hair shadow-lg md:mt-12">
            <ScreenPicture
              name={feature.hero}
              alt={t(`${f}.heroAlt`)}
              priority
              sizes="(min-width: 1360px) 1280px, calc(100vw - 80px)"
              phoneSizes="calc(100vw - 48px)"
            />
          </div>
        </div>
      </section>

      <section className="bg-g50">
        <div className="shell py-16 md:py-20 lg:py-28">
          <SectionHeading title={t("featurePage.tilesTitle", { name })} />
          <div className="mt-10 grid gap-4 md:gap-6 lg:mt-14 lg:grid-cols-12">
            {feature.tiles.map((tile) => (
              <ScreenTile key={tile.copy} tile={tile} />
            ))}
          </div>
          <div className="mt-16 lg:mt-20">
            <NoteList
              title={t("featurePage.notesTitle")}
              notes={feature.notes.map((key) => ({
                key,
                title: t(`${f}.notes.${key}.title`),
                body: t(`${f}.notes.${key}.body`),
              }))}
            />
          </div>
        </div>
      </section>

      {feature.slug === "approval" && <CompletedDocuments />}

      <OtherFeatures current={feature.slug} />
      <InquiryBanner />
    </>
  );
}
