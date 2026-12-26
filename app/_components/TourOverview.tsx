"use client";

import { hasScreen } from "./tourView";

import type { TourGroupView, TourItemView, TourLabels } from "./tourView";

interface TourOverviewProps {
  groups: TourGroupView[];
  labels: TourLabels;
  selectedKey: string;
  onSelect: (key: string) => void;
}

/** Every menu of the product in words, with or without a preview. */
export function TourOverview({ groups, labels, selectedKey, onSelect }: TourOverviewProps) {
  const menus = groups
    .map((group) => ({ ...group, items: group.items.filter((item) => !item.inner) }))
    .filter((group) => group.items.length > 0);

  function name(item: TourItemView) {
    if (!hasScreen(item)) return <span className="font-semibold">{item.label}</span>;
    return (
      <button
        type="button"
        aria-current={item.key === selectedKey ? "true" : undefined}
        onClick={() => onSelect(item.key)}
        className="inline-flex min-h-8 items-center text-left font-semibold underline decoration-hair decoration-2 underline-offset-4 hover:decoration-ink"
      >
        {item.label}
      </button>
    );
  }

  return (
    <section className="mt-16 border-t border-ink pt-10 md:mt-20 lg:mt-28">
      <h2 className="text-h2 font-bold tracking-tight md:text-section">{labels.overviewTitle}</h2>
      <p className="mt-4 text-body text-copy md:text-body-lg">{labels.overviewLead}</p>
      <div className="mt-10 gap-6 md:columns-2 lg:columns-3">
        {menus.map((group) => (
          <section key={group.key} className="mb-10 break-inside-avoid">
            <h3 className="flex items-baseline gap-2 text-body-lg font-bold">
              {group.label}
              {group.admin && <span className="text-sm font-medium text-copy">{labels.admin}</span>}
            </h3>
            <ul className="mt-3 border-t border-hair">
              {group.items.map((item) => (
                <li key={item.key} className="border-b border-hair py-3 text-body">
                  {name(item)}
                  <span className="block text-copy">{item.blurb}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
