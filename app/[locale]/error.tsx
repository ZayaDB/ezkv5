"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ui } from "@/components/lnk/ui";

export default function LocaleError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useTranslations("errors");
  const locale = useLocale();

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-6 py-16 text-center">
      <h1 className="text-3xl font-extrabold tracking-tight text-brand-ink dark:text-white">{t("title")}</h1>
      <p className="mt-4 text-brand-soft dark:text-snow-muted">{t("body")}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={() => reset()} className={ui.btnSun}>
          {t("retry")}
        </button>
        <Link href={`/${locale}`} className={ui.btnOutline}>
          {t("home")}
        </Link>
      </div>
    </main>
  );
}
