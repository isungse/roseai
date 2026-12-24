import { featureHref, WORKS_MENU } from "@/lib/data/works";
import { snapshotUrls } from "@/lib/works/snapshots";

import type { TourGroupView } from "./tourView";

type Translate = (key: string) => string;

// Builds the serializable view model for the client explorer: strings are resolved here and icons are rendered
// to elements, so no component reference crosses the client boundary.
export function buildTourGroups(t: Translate): TourGroupView[] {
  return WORKS_MENU.map((group) => ({
    key: group.key,
    label: t(`menu.groups.${group.key}`),
    admin: group.adminOnly === true,
    items: group.items.map((item) => {
      const Icon = item.icon;
      return {
        key: item.key,
        label: t(`menu.items.${item.key}.label`),
        blurb: t(`menu.items.${item.key}.blurb`),
        icon: <Icon size={20} strokeWidth={1.75} aria-hidden="true" className="shrink-0" />,
        urls: item.snapshot ? snapshotUrls(item.snapshot) : null,
        inner: item.inner === true,
        featureHref: item.feature ? featureHref(item.feature) : null,
      };
    }),
  }));
}
