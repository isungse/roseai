"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

interface HomeOnlyProps {
  children: ReactNode;
}

// The intro sits above the TopBar, which lives in the root layout, so the
// layout has to hold it. This leaf keeps it off every page but the home page.
export function HomeOnly({ children }: HomeOnlyProps) {
  return usePathname() === "/" ? children : null;
}
