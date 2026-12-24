"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

import { ExternalLink, Monitor, Smartphone } from "lucide-react";

import { cn } from "@/lib/utils";

import { TourFrame } from "./TourFrame";

import type { TourDevice, TourLabels, TourScreenView } from "./tourView";

interface TourStageProps {
  item: TourScreenView;
  /** Every screen with a preview: links inside a preview lead to these. */
  screens: TourScreenView[];
  labels: TourLabels;
  /** What the visitor asked for; `null` follows the size of their own screen. */
  device: TourDevice | null;
  onDevice: (device: TourDevice) => void;
  onSelect: (key: string) => void;
}

const WIDE = "(min-width: 1024px)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(WIDE);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

const DEVICES = [
  { key: "pc", icon: Monitor },
  { key: "phone", icon: Smartphone },
] as const;

export function TourStage({ item, screens, labels, device, onDevice, onSelect }: TourStageProps) {
  // The server does not know the visitor's screen, so it leaves the stage empty rather than load a preview that
  // half of the visitors would throw away. The stage has its height from CSS, so nothing moves.
  const wide = useSyncExternalStore<boolean | null>(
    subscribe,
    () => window.matchMedia(WIDE).matches,
    () => null,
  );
  const wanted = device ?? (wide === false ? "phone" : "pc");
  const shown: TourDevice = item.urls.phone ? wanted : "pc";
  const url = shown === "phone" && item.urls.phone ? item.urls.phone : item.urls.pc;
  const link = "inline-flex min-h-11 items-center gap-2 text-body font-semibold underline-offset-4 hover:underline";

  function openLinked(slug: string): boolean {
    const target = screens.find((screen) => screen.urls.pc.includes(`/${slug}/`));
    if (target) onSelect(target.key);
    return target !== undefined;
  }

  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
        <div aria-live="polite" className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <h2 className="text-h3 font-bold tracking-tight">{item.label}</h2>
          <p className="text-pretty text-body text-copy">{item.blurb}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6">
          {item.featureHref && (
            <Link href={item.featureHref} className={link}>
              {labels.detail} <span aria-hidden="true">→</span>
            </Link>
          )}
          <a href={url} target="_blank" rel="noreferrer" className={link}>
            {labels.openNewTab}
            <ExternalLink size={16} strokeWidth={1.75} aria-hidden="true" />
          </a>
          {item.urls.phone && (
            <div role="group" aria-label={labels.device} className="hidden rounded-md border border-hair p-1 lg:flex">
              {DEVICES.map(({ key, icon: Icon }) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={shown === key}
                  onClick={() => onDevice(key)}
                  className={cn(
                    "inline-flex min-h-11 items-center gap-2 rounded-sm px-4 text-body font-semibold transition-colors",
                    shown === key ? "bg-ink text-paper" : "text-copy hover:text-ink",
                  )}
                >
                  <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
                  {labels[key]}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {!item.urls.phone && <p className="mt-3 text-body text-copy lg:hidden">{labels.pcOnly}</p>}
      <div className="tour-stage mt-4 overflow-hidden rounded-lg border border-hair bg-g50 shadow-md max-md:-mx-6 max-md:rounded-none max-md:border-x-0">
        {wide !== null && (
          <TourFrame
            key={url}
            url={url}
            device={shown}
            title={labels.frameTitle.replace("{label}", item.label)}
            onLink={openLinked}
          />
        )}
      </div>
      <p className="mt-3 text-sm text-copy">{labels.sample}</p>
    </div>
  );
}
