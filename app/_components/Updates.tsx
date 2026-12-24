import { useTranslations } from "next-intl";

import { WORKS_UPDATE_NOTES, WORKS_UPDATES } from "@/lib/data/works";

import { NoteList } from "./NoteList";
import { ScreenTile } from "./ScreenTile";
import { SectionHeading } from "./SectionHeading";

/** Features the product gained lately, each with the screen where it is used. */
export function Updates() {
  const t = useTranslations("works.updates");

  return (
    <section id="updates" className="scroll-mt-28 bg-g50 md:scroll-mt-16">
      <div className="shell py-16 md:py-20 lg:py-28">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} />
        <div className="mt-10 grid gap-4 md:gap-6 lg:mt-14 lg:grid-cols-12">
          {WORKS_UPDATES.map((tile) => (
            <ScreenTile key={tile.copy} tile={tile} />
          ))}
        </div>
        <div className="mt-16 lg:mt-20">
          <NoteList
            title={t("moreTitle")}
            notes={WORKS_UPDATE_NOTES.map((key) => ({
              key,
              title: t(`more.${key}.title`),
              body: t(`more.${key}.body`),
            }))}
          />
        </div>
      </div>
    </section>
  );
}
