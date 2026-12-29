import { useTranslations } from "next-intl";
import Link from "next/link";

import { INQUIRY_HREF, INQUIRY_LISTED, PRIVACY_HREF } from "@/lib/data/inquiry";

import { Logo } from "./Logo";
import { useProductLinks } from "./useProductLinks";

export function Footer() {
  const t = useTranslations("footer");
  const common = useTranslations("common");
  const links = [
    ...useProductLinks(),
    ...(INQUIRY_LISTED
      ? [
          { href: INQUIRY_HREF, label: common("inquiry") },
          { href: PRIVACY_HREF, label: common("privacy") },
        ]
      : []),
  ];

  return (
    <footer className="border-t border-hair">
      <div className="shell flex flex-col gap-6 py-10 md:py-12">
        <div className="flex flex-col gap-1 lg:flex-row lg:items-center lg:justify-between">
          <Logo size="sm" />
          <nav aria-label={t("navLabel")}>
            <ul className="flex flex-wrap gap-x-6">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-11 items-center text-sm font-medium text-copy hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="flex flex-col gap-1 text-sm text-g500 md:flex-row md:justify-between">
          <p>{t("sample")}</p>
          <p>{t("copyright")}</p>
        </div>
      </div>
    </footer>
  );
}
