"use client";

import Link from "next/link";
import { useState } from "react";

import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

import type { ReactNode } from "react";

interface CoreFeatureView {
  slug: string;
  href: string;
  name: string;
  line: string;
  icon: ReactNode;
  preview: ReactNode;
}

interface CoreFeatureListProps {
  features: CoreFeatureView[];
}

// Five links in one view. From `lg` the picture beside them shows the feature under the pointer or the focus;
// a phone goes straight to the feature page, which opens with the same screen.
export function CoreFeatureList({ features }: CoreFeatureListProps) {
  const [active, setActive] = useState(0);

  return (
    <div className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-12">
      <ul className="overflow-hidden rounded-2xl bg-paper lg:col-span-4 lg:flex lg:flex-col lg:rounded-none lg:bg-transparent">
        {features.map((feature, index) => (
          <li key={feature.slug} className="border-b border-hair last:border-b-0 lg:flex-1">
            <Link
              href={feature.href}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              className={cn(
                "group flex h-full items-center gap-4 px-5 py-5 transition-colors lg:rounded-md",
                index === active && "lg:bg-paper lg:shadow-sm",
              )}
            >
              {feature.icon}
              <span className="min-w-0 flex-1">
                <span className="block text-body-lg font-bold">{feature.name}</span>
                <span className="block text-body text-copy">{feature.line}</span>
              </span>
              <ArrowRight
                size={20}
                strokeWidth={1.75}
                aria-hidden="true"
                className="shrink-0 transition-transform group-hover:translate-x-1"
              />
            </Link>
          </li>
        ))}
      </ul>

      <div className="hidden lg:col-span-8 lg:grid lg:items-start">
        {features.map((feature, index) => (
          <div
            key={feature.slug}
            className={cn(
              "col-start-1 row-start-1 overflow-hidden rounded-lg border border-hair bg-paper shadow-md",
              index !== active && "invisible",
            )}
          >
            {feature.preview}
          </div>
        ))}
      </div>
    </div>
  );
}
