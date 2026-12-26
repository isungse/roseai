import { Inter } from "next/font/google";
import localFont from "next/font/local";

import { SUBSET_CHARS } from "@/app/fonts/subset-chars";
import messages from "@/messages/ko.json";

// Inter (the 404 headline, otherwise behind Pretendard, which already covers Latin) loads when text uses
// it; preloading it on every page held back the LCP image.
export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: false,
});

// The logo's `WORKS` is the only text in JetBrains Mono, so the file holds those five letters (1 KB; the
// Latin set is 40 KB and every page fetched it ahead of its first picture). Any other character set in
// `.mono` falls through to Pretendard — add it in app/fonts/subset.mjs first.
export const jetbrainsMono = localFont({
  src: "../app/fonts/JetBrainsMono.wordmark.woff2",
  variable: "--font-jetbrains-mono",
  display: "swap",
  weight: "600",
  adjustFontFallback: false,
});

// Pretendard Variable cut down to the characters the site uses (app/fonts/subset.mjs): 112 KB instead
// of 2 MB, every weight kept.
export const pretendard = localFont({
  src: "../app/fonts/PretendardVariable.subset.woff2",
  variable: "--font-pretendard",
  display: "swap",
  weight: "45 920",
});

// Copy with a character outside the subset would quietly render in a system font, so stop the build
// instead and regenerate with `npm run font:subset`.
const missing = [...new Set(JSON.stringify(messages))].filter(
  (ch) => ch.codePointAt(0)! > 0x7e && !SUBSET_CHARS.includes(ch),
);
if (missing.length > 0) {
  throw new Error(`Pretendard subset lacks ${missing.join("")} — run \`npm run font:subset\`.`);
}
