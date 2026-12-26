"use client";

import { cn } from "@/lib/utils";

import { hasScreen } from "./tourView";

import type { TourGroupView, TourLabels } from "./tourView";

interface TourPickerProps {
  groups: TourGroupView[];
  labels: TourLabels;
  selectedKey: string;
  onSelect: (key: string) => void;
}

// Two ways to the same choice. A phone gets the system list, which holds every screen without scrolling the page
// sideways; from `lg` the groups and their screens lie open in two rows, the second one only when a group has several.
export function TourPicker({ groups, labels, selectedKey, onSelect }: TourPickerProps) {
  const shown = groups
    .map((group) => ({ ...group, items: group.items.filter(hasScreen) }))
    .filter((group) => group.items.length > 0);
  const current = shown.find((group) => group.items.some((item) => item.key === selectedKey)) ?? shown[0];

  function groupButton(group: (typeof shown)[number]) {
    const on = group.key === current.key;
    return (
      <li key={group.key}>
        <button
          type="button"
          aria-current={on ? "true" : undefined}
          onClick={() => onSelect(group.items[0].key)}
          className="block px-4 text-body"
        >
          <span
            className={cn(
              "flex min-h-11 items-center border-b-2 transition-colors",
              on ? "border-brand font-bold" : "border-transparent font-medium text-copy hover:text-ink",
            )}
          >
            {group.label}
          </span>
        </button>
      </li>
    );
  }

  return (
    <>
      <label className="block lg:hidden">
        <span className="text-body font-semibold">{labels.pick}</span>
        <select
          value={selectedKey}
          onChange={(event) => onSelect(event.target.value)}
          className="mt-2 block h-12 w-full rounded-md border border-ink bg-paper px-4 text-body font-semibold"
        >
          {shown.map((group) => (
            <optgroup key={group.key} label={group.label}>
              {group.items.map((item) => (
                <option key={item.key} value={item.key}>
                  {item.label}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>

      <nav aria-label={labels.groups} className="hidden border-b border-hair lg:block">
        <ul className="-mx-4 flex flex-wrap items-center">
          {shown.filter((group) => !group.admin).map(groupButton)}
          <li className="ml-4 border-l border-hair pl-4 pr-1 text-sm text-copy">{labels.admin}</li>
          {shown.filter((group) => group.admin).map(groupButton)}
        </ul>
      </nav>
      <nav aria-label={labels.screens} className={cn("mt-4 hidden", current.items.length > 1 && "lg:block")}>
        <ul className="flex flex-wrap gap-2">
          {current.items.map((item) => {
            const on = item.key === selectedKey;
            return (
              <li key={item.key}>
                <button
                  type="button"
                  aria-current={on ? "true" : undefined}
                  onClick={() => onSelect(item.key)}
                  className={cn(
                    "inline-flex min-h-11 items-center gap-2 rounded-md border px-4 text-body font-medium transition-colors",
                    on ? "border-ink bg-ink text-paper" : "border-hair hover:border-ink",
                  )}
                >
                  {item.icon}
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
