"use client";

import { useSearchParams } from "next/navigation";
import { useRef } from "react";

import { TourOverview } from "./TourOverview";
import { TourPicker } from "./TourPicker";
import { TourStage } from "./TourStage";
import { hasScreen } from "./tourView";

import type { TourDevice, TourGroupView, TourLabels } from "./tourView";

interface TourExplorerProps {
  groups: TourGroupView[];
  labels: TourLabels;
  /** Screen shown when the URL names none. */
  defaultKey: string;
}

interface TourExplorerViewProps extends TourExplorerProps {
  menu?: string | null;
  device?: TourDevice | null;
}

function pushTourUrl(values: { menu?: string; view?: TourDevice }) {
  const url = new URL(window.location.href);
  for (const [key, value] of Object.entries(values)) url.searchParams.set(key, value);
  if (url.href === window.location.href) return;
  // Next's native History integration updates useSearchParams without refetching the static tour.
  window.history.pushState(null, "", `${url.pathname}${url.search}${url.hash}`);
}

/** The URL owns the screen and the device, so links into the tour and browser Back/Forward work by themselves. */
export function TourExplorerFromUrl(props: TourExplorerProps) {
  const params = useSearchParams();
  const view = params.get("view");
  return (
    <TourExplorer {...props} menu={params.get("menu")} device={view === "pc" || view === "phone" ? view : null} />
  );
}

export function TourExplorer({ groups, labels, defaultKey, menu = null, device = null }: TourExplorerViewProps) {
  const top = useRef<HTMLDivElement>(null);
  const screens = groups.flatMap((group) => group.items).filter(hasScreen);
  const selected =
    screens.find((item) => item.key === menu) ?? screens.find((item) => item.key === defaultKey) ?? screens[0];

  function select(key: string) {
    pushTourUrl({ menu: key });
  }

  function selectFromOverview(key: string) {
    select(key);
    top.current?.focus({ preventScroll: true });
    top.current?.scrollIntoView();
  }

  return (
    <>
      <div ref={top} tabIndex={-1} className="scroll-mt-28 outline-none md:scroll-mt-20">
        <TourPicker groups={groups} labels={labels} selectedKey={selected.key} onSelect={select} />
        <TourStage
          item={selected}
          screens={screens}
          labels={labels}
          device={device}
          onDevice={(view) => pushTourUrl({ view })}
          onSelect={select}
        />
      </div>
      <TourOverview groups={groups} labels={labels} selectedKey={selected.key} onSelect={selectFromOverview} />
    </>
  );
}
