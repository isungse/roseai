import type { ReactNode } from "react";

/** How the preview shows a screen. */
export type TourDevice = "pc" | "phone";

export interface TourItemView {
  key: string;
  label: string;
  blurb: string;
  icon: ReactNode;
  /** Snapshot addresses; `null` for menus the tour lists without a preview. */
  urls: { pc: string; phone: string | null } | null;
  /** No sidebar menu of its own, so the menu overview leaves it out. */
  inner: boolean;
  featureHref: string | null;
}

/** An item whose snapshot is published. */
export type TourScreenView = TourItemView & { urls: NonNullable<TourItemView["urls"]> };

export interface TourGroupView {
  key: string;
  label: string;
  admin: boolean;
  items: TourItemView[];
}

export interface TourLabels {
  groups: string;
  screens: string;
  pick: string;
  admin: string;
  device: string;
  pc: string;
  phone: string;
  sample: string;
  pcOnly: string;
  openNewTab: string;
  detail: string;
  /** Contains `{label}`. */
  frameTitle: string;
  overviewTitle: string;
  overviewLead: string;
}

export function hasScreen(item: TourItemView): item is TourScreenView {
  return item.urls !== null;
}
