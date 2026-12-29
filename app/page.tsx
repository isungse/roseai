import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { worksMetadata } from "@/lib/works/metadata";

import { CompletedDocuments } from "./_components/CompletedDocuments";
import { CoreFeatures } from "./_components/CoreFeatures";
import { Highlights } from "./_components/Highlights";
import { InquiryBanner } from "./_components/InquiryBanner";
import { TourBanner } from "./_components/TourBanner";
import { Updates } from "./_components/Updates";
import { WorksHero } from "./_components/WorksHero";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("works.meta");
  return worksMetadata({
    path: "/",
    title: t("title"),
    description: t("description"),
    absoluteTitle: true,
  });
}

// The introduction explains the product, the tour owns the complete menu,
// and the page closes on the one next step: a 1:1 adoption inquiry.
export default function HomePage() {
  return (
    <>
      {/* After a navigation Next.js scrolls to the page's first element, or
          stays put when that is already in view. The intro above pushes the
          hero one screen down, so without a first element at the top of the
          document the logo link would skip the intro or stop halfway down it. */}
      <span aria-hidden="true" className="absolute left-0 top-0 size-px" />
      <WorksHero />
      <Updates />
      <CompletedDocuments />
      <CoreFeatures />
      <Highlights />
      <TourBanner />
      <InquiryBanner />
    </>
  );
}
