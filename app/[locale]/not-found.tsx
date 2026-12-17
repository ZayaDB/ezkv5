import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { ui } from "@/components/lnk/ui";

export default async function LocaleNotFound() {
  const locale = await getLocale();
  const t = await getTranslations("errors");

  return (
    <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-6 py-16 text-center">
      <h1 className="text-3xl font-extrabold tracking-tight text-brand-ink dark:text-white">{t("notFoundTitle")}</h1>
      <p className="mt-4 text-brand-soft dark:text-snow-muted">{t("notFoundBody")}</p>
      <Link href={`/${locale}`} className={`${ui.btnSun} mt-8`}>
        {t("home")}
      </Link>
    </main>
  );
}
