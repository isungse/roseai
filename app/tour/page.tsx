import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";

import { TOUR_HREF } from "@/lib/data/works";
import { worksMetadata } from "@/lib/works/metadata";

import { InquiryBanner } from "../_components/InquiryBanner";
import { TourExplorer, TourExplorerFromUrl } from "../_components/TourExplorer";
import { buildTourGroups } from "../_components/tourData";

import type { TourLabels } from "../_components/tourView";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("works.tour.meta");
  return worksMetadata({
    path: TOUR_HREF,
    title: t("title"),
    description: t("description"),
  });
}

export default async function WorksTourPage() {
  const t = await getTranslations("works");

  const labels: TourLabels = {
    groups: t("tour.groups"),
    screens: t("tour.screens"),
    pick: t("tour.pick"),
    admin: t("tour.admin"),
    device: t("tour.device"),
    pc: t("tour.pc"),
    phone: t("tour.phone"),
    sample: t("tour.sample"),
    pcOnly: t("tour.pcOnly"),
    openNewTab: t("tour.openNewTab"),
    detail: t("tour.detail"),
    frameTitle: t("tour.frameTitle", { label: "{label}" }),
    overviewTitle: t("tour.overviewTitle"),
    overviewLead: t("tour.overviewLead"),
  };
  const explorer = { groups: buildTourGroups((key) => t(key)), labels, defaultKey: "dashboard" };

  return (
    <>
      <div className="shell pb-16 pt-10 md:pb-20 lg:pb-28">
        <h1 className="text-h2 font-bold tracking-tight">{t("tour.title")}</h1>
        <p className="mt-2 text-pretty text-body text-copy">{t("tour.lead")}</p>
        <div className="mt-6">
          {/* `useSearchParams` (deep link `?menu=`) needs a Suspense boundary to keep the rest of the page
              statically rendered. The fallback is the explorer on its default screen, so the static HTML already
              holds the whole menu and nothing below moves when the deep-link reader takes over. */}
          <Suspense fallback={<TourExplorer {...explorer} />}>
            <TourExplorerFromUrl {...explorer} />
          </Suspense>
        </div>
      </div>
      <InquiryBanner />
    </>
  );
}
