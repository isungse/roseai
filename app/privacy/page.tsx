import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { INQUIRY_LISTED, PRIVACY_CONTACT_EMAIL, PRIVACY_HREF } from "@/lib/data/inquiry";
import { worksMetadata } from "@/lib/works/metadata";

interface PolicyItem {
  term: string;
  description: string;
}

interface PolicySection {
  title: string;
  body?: string[];
  items?: PolicyItem[];
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("privacy.meta");
  return {
    ...worksMetadata({ path: PRIVACY_HREF, title: t("title"), description: t("description") }),
    ...(!INQUIRY_LISTED && { robots: { index: false } }),
  };
}

function Items({ items }: { items: PolicyItem[] }) {
  return (
    <dl className="mt-4 grid gap-x-8 gap-y-1 sm:grid-cols-[auto_1fr] sm:gap-y-3">
      {items.map((item) => (
        <div key={item.term} className="contents">
          <dt className="font-semibold text-ink">{item.term}</dt>
          <dd className="mb-3 sm:mb-0">{item.description}</dd>
        </div>
      ))}
    </dl>
  );
}

// What it says must match how inquiries are stored and deleted (inquiry.md).
export default async function PrivacyPage() {
  const t = await getTranslations("privacy");
  const sections = t.raw("sections") as PolicySection[];

  return (
    <article className="shell py-16 md:py-20 lg:py-28">
      <div className="max-w-3xl">
        <h1 className="text-h2 font-bold tracking-tight md:text-h1">{t("title")}</h1>
        <p className="mt-5 text-pretty text-body text-copy md:text-body-lg">{t("lead")}</p>

        {sections.map((section) => (
          <section key={section.title} className="mt-10 border-t border-hair pt-8 text-body text-copy">
            <h2 className="text-h3 font-bold tracking-tight text-ink">{section.title}</h2>
            {section.body?.map((paragraph) => (
              <p key={paragraph} className="mt-4 text-pretty">
                {paragraph}
              </p>
            ))}
            {section.items && <Items items={section.items} />}
          </section>
        ))}

        <section className="mt-10 border-t border-hair pt-8 text-body text-copy">
          <h2 className="text-h3 font-bold tracking-tight text-ink">{t("contact.title")}</h2>
          <p className="mt-4 text-pretty">{t("contact.body")}</p>
          <dl className="mt-4 grid gap-x-8 gap-y-1 sm:grid-cols-[auto_1fr] sm:items-center">
            <dt className="font-semibold text-ink">{t("contact.teamLabel")}</dt>
            <dd className="mb-3 sm:mb-0">{t("contact.team")}</dd>
            <dt className="font-semibold text-ink">{t("contact.emailLabel")}</dt>
            <dd>
              <a
                href={`mailto:${PRIVACY_CONTACT_EMAIL}`}
                className="inline-flex min-h-11 items-center text-ink underline underline-offset-4 hover:text-brand"
              >
                {PRIVACY_CONTACT_EMAIL}
              </a>
            </dd>
          </dl>
          <p className="mt-4 text-pretty">{t("contact.help")}</p>
          <Items items={t.raw("contact.agencies") as PolicyItem[]} />
        </section>

        <p className="mt-10 border-t border-hair pt-8 text-sm text-g500">{t("effective")}</p>
      </div>
    </article>
  );
}
