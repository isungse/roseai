"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import type { TourDevice } from "./tourView";

import type { SyntheticEvent } from "react";

interface TourFrameProps {
  url: string;
  device: TourDevice;
  title: string;
  /** Opens the screen a link inside the preview points to; `false` leaves the link to the browser. */
  onLink: (slug: string) => boolean;
}

interface Size {
  width: number;
  height: number;
}

// Under this width the product's lists fold their title column, so a narrower stage shows a wide window made
// smaller instead of a narrow window (design-system.md 「제품 화면 표시」).
const PC_WINDOW = 1280;
// A PC screen on a phone: smaller than this and its text cannot be read, so the stage scrolls sideways instead.
const MIN_SCALE = 0.6;
const PHONE_WINDOW: Size = { width: 390, height: 844 };
// Every snapshot opens with its own notice bar. The page around the stage says the same, so the stage hides it.
const NOTICE = 36;

function windowFor(device: TourDevice, stage: Size) {
  if (device === "pc") {
    const width = Math.max(PC_WINDOW, stage.width);
    const scale = Math.max(MIN_SCALE, stage.width / width);
    return { width, height: stage.height / scale, scale };
  }
  const fills = stage.width < 2 * PHONE_WINDOW.width;
  return fills
    ? { width: stage.width, height: stage.height, scale: 1 }
    : { width: PHONE_WINDOW.width, height: Math.min(PHONE_WINDOW.height, stage.height - 48), scale: 1 };
}

export function TourFrame({ url, device, title, onLink }: TourFrameProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState<Size | null>(null);

  useEffect(() => {
    const node = stageRef.current;
    if (!node) return;
    const observer = new ResizeObserver(() => setStage({ width: node.clientWidth, height: node.clientHeight }));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  function followLinks(event: SyntheticEvent<HTMLIFrameElement>) {
    event.currentTarget.contentDocument?.addEventListener("click", (click) => {
      if (click.ctrlKey || click.metaKey || click.shiftKey) return;
      const link = (click.target as Element | null)?.closest("a[href]");
      const slug = link?.getAttribute("href")?.match(/([a-z0-9-]+)\/(?:m\/)?index\.html$/)?.[1];
      if (slug && onLink(slug)) click.preventDefault();
    });
  }

  const box = stage && windowFor(device, stage);
  // Without a tab stop of its own, a stage wider than the screen could not be moved from the keyboard.
  const scrolls = box !== null && stage !== null && box.width * box.scale > stage.width;

  return (
    <div
      ref={stageRef}
      {...(scrolls && { role: "region", "aria-label": title, tabIndex: 0 })}
      className="flex size-full items-center overflow-x-auto overflow-y-hidden focus-visible:-outline-offset-2"
    >
      {box && (
        <div
          className={cn(
            "mx-auto shrink-0 overflow-hidden bg-paper",
            box.width < (stage?.width ?? 0) && "rounded-2xl border border-hair shadow-lg",
          )}
          style={{ width: box.width * box.scale, height: box.height * box.scale }}
        >
          <iframe
            src={url}
            title={title}
            onLoad={followLinks}
            className="block max-w-none origin-top-left"
            style={{
              width: box.width,
              height: box.height + NOTICE,
              transform: `scale(${box.scale}) translateY(-${NOTICE}px)`,
            }}
          />
        </div>
      )}
    </div>
  );
}
