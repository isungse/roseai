"use client";

import Link from "next/link";
import { useId, useRef, useState, useSyncExternalStore } from "react";

import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";

import type { KeyboardEvent, ReactNode } from "react";

interface DocumentView {
  key: string;
  title: string;
  point: string;
  originalHref: string;
  tourHref: string;
  /** Rendered on the server, so neither translations nor pictures cross the client boundary. */
  sheet: ReactNode;
}

interface DocumentTabsProps {
  documents: DocumentView[];
  labels: {
    list: string;
    showAll: string;
    showLess: string;
    original: string;
    tour: string;
  };
}

const WIDE = "(min-width: 1024px)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(WIDE);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

const ACTION =
  "inline-flex min-h-11 items-center gap-2 text-body font-semibold underline-offset-4 hover:underline";

// WAI-ARIA tabs: one tab in the Tab order, arrows/Home/End move between tabs, the panel is labelled by its tab
// (accessibility.md). On a phone a sheet is three screens long, so it opens folded.
export function DocumentTabs({ documents, labels }: DocumentTabsProps) {
  const [active, setActive] = useState(0);
  const [unfolded, setUnfolded] = useState(false);
  const baseId = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const vertical = useSyncExternalStore(subscribe, () => window.matchMedia(WIDE).matches, () => false);

  function show(index: number) {
    setActive(index);
    setUnfolded(false);
  }

  function toggleFold() {
    setUnfolded(!unfolded);
    // Folding takes three screens away above the reader; without this the page would land in a later section.
    if (unfolded) tabs.current[active]?.scrollIntoView({ block: "center" });
  }

  function onKeyDown(event: KeyboardEvent, index: number) {
    const last = documents.length - 1;
    const moves: Record<string, number> = {
      [vertical ? "ArrowDown" : "ArrowRight"]: index === last ? 0 : index + 1,
      [vertical ? "ArrowUp" : "ArrowLeft"]: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    };
    const target = moves[event.key];
    if (target === undefined) return;
    event.preventDefault();
    show(target);
    tabs.current[target]?.focus();
  }

  return (
    <div className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-12">
      <div className="min-w-0 lg:col-span-3">
        <div
          role="tablist"
          aria-label={labels.list}
          aria-orientation={vertical ? "vertical" : "horizontal"}
          className="hide-scrollbar -mx-6 flex gap-2 overflow-x-auto px-6 py-1 md:mx-0 md:px-0 lg:sticky lg:top-24 lg:flex-col lg:gap-1 lg:overflow-visible lg:py-0"
        >
          {documents.map((item, index) => {
            const on = index === active;
            return (
              <button
                key={item.key}
                ref={(node) => {
                  tabs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${item.key}`}
                aria-selected={on}
                aria-controls={`${baseId}-panel-${item.key}`}
                tabIndex={on ? 0 : -1}
                onClick={() => show(index)}
                onKeyDown={(event) => onKeyDown(event, index)}
                className={cn(
                  "min-h-11 shrink-0 rounded-md border px-4 py-2 text-left transition-colors lg:px-5 lg:py-4",
                  on ? "border-ink bg-ink text-paper" : "border-hair hover:border-ink lg:border-transparent",
                )}
              >
                <span className="block text-body font-semibold">{item.title}</span>
                <span className={cn("hidden text-sm lg:mt-1 lg:block", on ? "text-paper/80" : "text-copy")}>
                  {item.point}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="min-w-0 lg:col-span-9">
        {documents.map((item, index) => (
          <div
            key={item.key}
            role="tabpanel"
            id={`${baseId}-panel-${item.key}`}
            aria-labelledby={`${baseId}-tab-${item.key}`}
            hidden={index !== active}
            tabIndex={0}
          >
            <p className="mb-4 text-body text-copy lg:hidden">{item.point}</p>
            <div className="relative overflow-hidden rounded-md border border-hair shadow-md">
              <div className={cn("overflow-hidden", !unfolded && "max-md:max-h-160")}>{item.sheet}</div>
              {!unfolded && (
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-paper to-transparent md:hidden"
                />
              )}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-x-6">
              <button
                type="button"
                aria-expanded={unfolded}
                onClick={toggleFold}
                className="inline-flex min-h-12 w-full items-center justify-center rounded-md border border-ink px-5 text-body font-semibold md:hidden"
              >
                {unfolded ? labels.showLess : labels.showAll}
              </button>
              <Link href={item.tourHref} prefetch={false} className={ACTION}>
                {labels.tour} <span aria-hidden="true">→</span>
              </Link>
              <a href={item.originalHref} target="_blank" rel="noopener noreferrer" className={ACTION}>
                {labels.original}
                <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
