import Link from "next/link";
import { Check } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { ui } from "@/components/lnk/ui";
import { PAID_PLANS_OPEN, PLANS } from "@/lib/pricing/plans";

/** 요금제 카드 3장. 요금제 페이지와 홈 랜딩에서 같이 쓴다. */
export default async function PlanCards({ locale, level = 2 }: { locale: string; level?: 2 | 3 }) {
  const H = level === 3 ? "h3" : "h2";
  const t = await getTranslations({ locale, namespace: "pricing" });
  const won = (n: number) => `${n.toLocaleString("ko-KR")}${t("won")}`;

  return (
    <div className="grid gap-5 md:grid-cols-3">
      {PLANS.map((plan) => {
        const paid = plan.monthlyKrw > 0;
        return (
          <section
            key={plan.id}
            className={`${ui.card} flex flex-col p-6 sm:p-7 ${plan.highlighted ? "border-2 border-brand dark:border-teal-dark" : ""}`}
          >
            <div className="flex items-center justify-between gap-2">
              <H className={ui.h2}>{t(`plans.${plan.id}.name`)}</H>
              {plan.highlighted ? <span className={ui.pillSand}>{t("recommended")}</span> : null}
            </div>
            <p className={`${ui.muted} mt-2 text-sm`}>{t(`plans.${plan.id}.for`)}</p>
            <p className="mt-5">
              <span className={`${ui.text} text-[34px] font-extrabold tracking-[-0.03em]`}>
                {paid ? won(plan.monthlyKrw) : t("free")}
              </span>
              {paid ? <span className={`${ui.muted} ml-1 text-sm`}>{t("perMonth")}</span> : null}
            </p>
            {paid ? (
              <p className={`${ui.muted} mt-1 text-sm`}>{t("yearly", { price: won(plan.yearlyKrw) })}</p>
            ) : (
              <p className={`${ui.muted} mt-1 text-sm`}>{t("freeForever")}</p>
            )}
            <ul className="mt-6 flex flex-1 flex-col gap-3">
              {plan.featureKeys.map((k) => (
                <li key={k} className={`${ui.text} flex gap-2.5 text-[15px] leading-snug`}>
                  <Check className="mt-0.5 h-4 w-4 flex-none text-brand dark:text-teal-dark" aria-hidden="true" />
                  <span>{t(`features.${k}`)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7">
              {paid && !PAID_PLANS_OPEN ? (
                <>
                  <span className={`${ui.pillMuted} inline-block`}>{t("comingSoon")}</span>
                  <Link href={`/${locale}/signup`} className={`${ui.btnOutline} mt-3 w-full`}>
                    {t("startFreeFirst")}
                  </Link>
                </>
              ) : (
                <Link href={`/${locale}/signup`} className={`${plan.highlighted ? ui.btnSun : ui.btnOutline} w-full`}>
                  {t("startFree")}
                </Link>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
