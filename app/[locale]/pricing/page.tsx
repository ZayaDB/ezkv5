import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageShell, ui } from "@/components/lnk/ui";
import PlanCards from "@/components/pricing/PlanCards";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pricing" });
  return { title: t("metaTitle") };
}

export default async function PricingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pricing");

  return (
    <PageShell>
      <header className="max-w-2xl">
        <p className={ui.eyebrow}>{t("eyebrow")}</p>
        <h1 className={`${ui.h1} mt-3`}>{t("title")}</h1>
        <p className={`${ui.lead} mt-4`}>{t("lead")}</p>
      </header>

      <PlanCards locale={locale} />

      <p className={`${ui.muted} text-sm`}>{t("note")}</p>
    </PageShell>
  );
}
