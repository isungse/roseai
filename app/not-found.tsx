import { useTranslations } from "next-intl";
import Link from "next/link";

// Root not-found also answers every unmatched URL (no locale segment above it).
export default function NotFound() {
  const t = useTranslations("notFound");

  return (
    <section className="shell py-16 md:py-20">
      <p className="text-body font-semibold text-brand">{t("eyebrow")}</p>
      <h1 className="mt-3 text-h2 font-bold tracking-tight md:text-h1">{t("title")}</h1>
      <p className="mt-5 text-copy">
        <Link href="/" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-ink">
          {t("back")}
        </Link>
      </p>
    </section>
  );
}
