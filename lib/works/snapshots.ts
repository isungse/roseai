import "server-only";

import { existsSync } from "node:fs";
import path from "node:path";

export interface SnapshotUrls {
  pc: string;
  /** `null` for screens the product shows on a PC only. */
  phone: string | null;
}

function published(...segments: string[]): string | null {
  const file = ["demos", "works", ...segments, "index.html"];
  // Static files are served by their full name: there is no directory index.
  return existsSync(path.join(process.cwd(), "public", ...file)) ? `/${file.join("/")}` : null;
}

// Snapshots come from the pipeline and are committed with the menu that opens them, so a menu that names a
// missing one stops the build here instead of shipping an empty frame.
export function snapshotUrls(slug: string): SnapshotUrls {
  const pc = published(slug);
  if (!pc) {
    throw new Error(`Missing product snapshot ${slug} — run the snapshot pipeline before building.`);
  }
  return { pc, phone: published(slug, "m") };
}
