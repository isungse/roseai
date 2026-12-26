import { useTranslations } from "next-intl";
import Link from "next/link";

import { tourMenuHref, type TileLayout, type WorksTile } from "@/lib/data/works";
import { cn } from "@/lib/utils";

import { ScreenPicture } from "./ScreenPicture";

interface Sum {
  label: string;
  value: string;
}

interface ScreenTileProps {
  tile: WorksTile;
}

const LAYOUT: Record<TileLayout, string> = {
  half: "lg:col-span-6",
  top: "lg:col-span-12",
  split: "lg:col-span-12 lg:grid lg:grid-cols-2 lg:items-center",
  side: "lg:col-span-12 xl:grid xl:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] xl:items-center",
};

const WORDS: Record<TileLayout, string> = {
  half: "",
  top: "max-w-3xl",
  split: "lg:pr-0",
  side: "max-w-3xl xl:pr-0",
};

const PICTURE: Record<TileLayout, string> = {
  half: "",
  top: "",
  split: "lg:mt-0 lg:pt-7",
  side: "xl:mt-0 xl:pt-7",
};

// Widths of the picture slot. Each capture is cut for its slot, so these also keep the product at its real size.
const HALF = "(min-width: 1360px) 572px, (min-width: 1024px) calc(50vw - 108px), calc(100vw - 136px)";
const SIZES: Record<TileLayout, string> = {
  half: HALF,
  top: "(min-width: 1360px) 1224px, calc(100vw - 136px)",
  split: HALF,
  side: "(min-width: 1360px) 816px, (min-width: 1280px) 60vw, calc(100vw - 136px)",
};

// One feature: what it does in words and the place in the product where it happens. A white tile, so it belongs on
// a grey section. On a phone the picture runs to the edges of the tile, which leaves the captured text at the size
// a phone shows it.
export function ScreenTile({ tile }: ScreenTileProps) {
  const t = useTranslations("works");
  const { copy, picture, layout = "half", menu } = tile;
  const title = t(`${copy}.title`);
  const points: string[] = t.has(`${copy}.points`) ? t.raw(`${copy}.points`) : [];
  const sums: Sum[] = t.has(`${copy}.sums`) ? t.raw(`${copy}.sums`) : [];

  return (
    <article
      className={cn("flex min-w-0 flex-col overflow-hidden rounded-2xl bg-paper", LAYOUT[layout])}
    >
      <div className={cn("p-6 md:p-7", WORDS[layout])}>
        <h3 className="whitespace-pre-line text-balance text-h3 font-bold tracking-tight">{title}</h3>
        <p className="mt-3 text-pretty text-body text-copy">{t(`${copy}.body`)}</p>
        {points.length > 0 && (
          <ul className="mt-4 list-disc space-y-1 pl-5 text-body text-copy marker:text-brand">
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}
        {sums.length > 0 && (
          <dl className="mt-6 space-y-4 border-t border-hair pt-5">
            {sums.map((sum) => (
              <div key={sum.label}>
                <dt className="text-sm text-copy">{sum.label}</dt>
                <dd className="mt-1 text-body-lg font-bold tabular-nums">{sum.value}</dd>
              </div>
            ))}
          </dl>
        )}
        {menu && (
          <Link
            href={tourMenuHref(menu)}
            prefetch={false}
            className="mt-3 inline-flex min-h-11 items-center gap-2 text-body font-semibold underline-offset-4 hover:underline"
          >
            <span className="sr-only">{title}: </span>
            {t("tile.open")} <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>
      <div className={cn("mt-auto md:px-7 md:pb-7", PICTURE[layout])}>
        <div className="overflow-hidden border-t border-hair md:rounded-md md:border">
          <ScreenPicture
            name={picture}
            alt={t(`${copy}.alt`)}
            sizes={SIZES[layout]}
            phoneSizes="calc(100vw - 48px)"
          />
        </div>
      </div>
    </article>
  );
}
