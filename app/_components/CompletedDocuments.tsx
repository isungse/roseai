import { useTranslations } from "next-intl";

import { tourMenuHref, WORKS_DOCUMENTS } from "@/lib/data/works";
import { pictureOf } from "@/lib/works/pictures";

import { DocumentTabs } from "./DocumentTabs";
import { ScreenPicture } from "./ScreenPicture";
import { SectionHeading } from "./SectionHeading";

/** Whole documents as they look once everyone has signed — stamps, number and every field. */
export function CompletedDocuments() {
  const t = useTranslations("works.documents");

  const documents = WORKS_DOCUMENTS.map(({ key, picture, menu }) => {
    const title = t(`items.${key}.title`);
    return {
      key,
      title,
      point: t(`items.${key}.point`),
      originalHref: pictureOf(picture).pc.src,
      tourHref: tourMenuHref(menu),
      sheet: (
        <ScreenPicture
          name={picture}
          alt={t(`items.${key}.alt`)}
          sizes="(min-width: 1360px) 954px, (min-width: 1024px) 70vw, calc(100vw - 80px)"
          phoneSizes="calc(100vw - 48px)"
        />
      ),
    };
  });

  return (
    <section id="documents" className="scroll-mt-28 md:scroll-mt-16">
      <div className="shell py-16 md:py-20 lg:py-28">
        <SectionHeading title={t("title")} lead={t("lead")} />
        <DocumentTabs
          documents={documents}
          labels={{
            list: t("list"),
            showAll: t("showAll"),
            showLess: t("showLess"),
            original: t("original"),
            tour: t("tour"),
          }}
        />
      </div>
    </section>
  );
}
