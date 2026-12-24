import { useTranslations } from "next-intl";
import Link from "next/link";

import { INQUIRY_HREF, INQUIRY_LISTED } from "@/lib/data/inquiry";

import { Logo } from "./Logo";

export function Footer() {
  const t = useTranslations();

  return (
    <footer className="mono border-t border-hair px-7 py-7 text-xs text-g500 md:px-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <Logo size="sm" />
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {INQUIRY_LISTED && (
            <Link href={INQUIRY_HREF} className="underline-offset-4 hover:text-ink hover:underline">
              {t("common.inquiry")}
            </Link>
          )}
          <span>{t("footer.copyright")}</span>
        </div>
      </div>
    </footer>
  );
}
