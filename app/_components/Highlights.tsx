import { useTranslations } from "next-intl";

import { RefreshCw, ShieldCheck, SlidersHorizontal, type LucideIcon } from "lucide-react";

import { SectionHeading } from "./SectionHeading";

const HIGHLIGHTS: readonly { key: string; icon: LucideIcon }[] = [
  { key: "proven", icon: RefreshCw },
  { key: "tailored", icon: SlidersHorizontal },
  { key: "secure", icon: ShieldCheck },
];

export function Highlights() {
  const t = useTranslations("works.highlights");

  return (
    <section>
      <div className="shell py-16 md:py-20 lg:py-28">
        <SectionHeading title={t("title")} />
        <ul className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-3 lg:gap-6">
          {HIGHLIGHTS.map(({ key, icon: Icon }) => (
            <li key={key} className="border-t border-ink pt-6">
              <Icon size={24} strokeWidth={1.75} aria-hidden="true" />
              <h3 className="mt-4 text-h3 font-bold tracking-tight">{t(`${key}.title`)}</h3>
              <p className="mt-3 text-pretty text-body text-copy">{t(`${key}.body`)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
