import Link from "next/link";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import type { Mentor } from "@/types";
import { queryMentorsSupabase } from "@/lib/supabase/public-queries";
import { CURRENT_VISAS } from "@/lib/visa/types";
import { PLANS } from "@/lib/pricing/plans";
import VisaChip from "@/components/visa/VisaChip";
import SnapScroll from "@/components/home/SnapScroll";
import RevealRoot from "@/components/home/b3/RevealRoot";
import HowSplit from "@/components/home/b3/HowSplit";
import ServiceGrid from "@/components/home/b3/ServiceGrid";
import AskList, { AskButton } from "@/components/home/b3/AskList";
import FirstVisitGuide from "@/components/home/b3/FirstVisitGuide";
import "./home.css";

export const revalidate = 3600;

/**
 * 홈 — v2 (2026-12-20, 대표 승인). 토스 스타일: 흰 바탕, 큰 글씨, 넓은 여백, 청록 한 가지.
 * 섹션 3개가 각각 화면 하나를 채우고 내용은 가운데 정렬.
 * 예시 카드의 이름·날짜는 예시로 표시한다. 실제 숫자·후기는 넣지 않는다.
 */
const chip =
  "inline-flex h-11 items-center gap-1.5 rounded-xl bg-[#f2f4f6] px-4 text-[15px] font-semibold text-[#333d4b] no-underline transition-colors hover:bg-[#e5e8eb] dark:bg-night-card dark:text-snow [&_.b3-chip-code]:font-bold [&_.b3-chip-name]:font-medium [&_.b3-chip-name]:text-[#4e5968]";
const btn =
  "inline-flex h-14 items-center justify-center rounded-2xl px-7 text-[17px] font-semibold no-underline transition-colors";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "homeV2" });
  const tp = await getTranslations({ locale, namespace: "pricing" });
  const won = (n: number) => `${n.toLocaleString("ko-KR")}${tp("won")}`;
  const features = t.raw("features") as { title: string; body: string }[];
  const checklist = t.raw("exampleChecklist") as string[];
  const tb = await getTranslations({ locale, namespace: "homeB" });
  const why = tb.raw("why") as { title: string; body: string }[];
  const lang = locale === "kr" ? "ko" : locale;

  let expert: { name: string; photo: string | null; href: string } | null = null;
  let expertCard: { name: string; photo: string | null; href: string; title: string; facts: string[] } | null = null;
  try {
    const { mentors } = await queryMentorsSupabase({ limit: 30 });
    const m: Mentor | undefined = mentors.find((x) => x.verified && x.photo);
    if (m) {
      expert = { name: m.name, photo: m.photo ?? null, href: `/${locale}/mentors/${m.id}` };
      // 실제 프로필에 있는 정보만 보여 준다.
      const facts = [m.careerSummary, m.education, m.specialties?.slice(0, 3).join(" · ")]
        .map((x) => (x ?? "").trim())
        .filter(Boolean)
        .slice(0, 2);
      expertCard = { ...expert, title: m.title, facts };
    }
  } catch {
    expert = null;
  }


  return (
    <RevealRoot lang={lang}>
    <div className="bg-white tracking-[-0.02em] text-[#191f28] dark:bg-night dark:text-snow">
      <SnapScroll />
      {/* 1. 첫 화면 */}
      <section data-snap className="mx-auto flex min-h-[calc(100svh-80px)] snap-start snap-always max-w-[1200px] flex-wrap content-center items-center justify-center gap-16 px-6 py-16 md:gap-20 md:px-8">
        <div className="min-w-0 flex-[999_1_480px]">
          <p className="text-[17px] font-semibold text-brand dark:text-teal-dark">{t("eyebrow")}</p>
          <h1 className="mt-4 whitespace-pre-line text-[clamp(36px,5vw,56px)] font-bold leading-[1.25] tracking-[-0.04em]">
            {t("title")}
          </h1>
          <p className="mt-6 max-w-[520px] text-[19px] leading-[1.7] text-[#4e5968] dark:text-snow-muted">{t("sub")}</p>
          <p className="mb-3 mt-9 text-[15px] text-[#6b7684] dark:text-snow-muted">{t("pickVisa")}</p>
          <ul className="flex flex-wrap gap-2">
            {CURRENT_VISAS.map((v) => (
              <li key={v}>
                <VisaChip code={v} className={chip} />
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={`/${locale}/signup`} className={`${btn} bg-brand text-white hover:bg-brand-deep`}>
              {t("cta")}
            </Link>
            <Link href={`/${locale}/pricing`} className={`${btn} bg-[#f2f4f6] text-[#333d4b] hover:bg-[#e5e8eb] dark:bg-night-card dark:text-snow`}>
              {t("cta2")}
            </Link>
          </div>
          <Link href={`/${locale}/signup`} className="mt-5 inline-flex min-h-11 items-center gap-1.5 text-[16px] font-semibold text-brand underline-offset-4 hover:underline dark:text-teal-dark">
            {tb("freeChecklist")}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <p className="mt-2 text-[15px] text-[#6b7684] dark:text-snow-muted">{tb("makerLine")}</p>
        </div>
        <div className="w-full max-w-[420px] flex-[1_1_340px] rounded-[32px] bg-[#f2f4f6] p-8 dark:bg-night-card" aria-label={t("exampleLabel")}>
          <p className="text-[15px] text-[#6b7684] dark:text-snow-muted">{t("exampleLabel")}</p>
          <p className="mt-2 whitespace-pre-line text-[22px] font-bold leading-[1.4]">{t("exampleTitle")}</p>
          <div className="mt-5 rounded-[20px] bg-white p-6 dark:bg-night">
            <div className="flex items-baseline gap-2">
              <span className="text-[32px] font-bold text-brand dark:text-teal-dark">D-47</span>
              <span className="text-[15px] text-[#6b7684] dark:text-snow-muted">{t("exampleDue")}</span>
            </div>
            <ul className="mt-3">
              {checklist.map((item, i) => (
                <li key={item} className={`flex h-11 items-center gap-3 text-[16px] ${i === 0 ? "text-[#6b7684] line-through" : ""}`}>
                  <span
                    aria-hidden="true"
                    className={`h-[22px] w-[22px] flex-none rounded-full ${i === 0 ? "bg-brand" : "border-2 border-[#d1d6db]"}`}
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 이용 방법: 분할 스크롤 */}
      <section data-snap id="how" className="flex min-h-[calc(100svh-80px)] flex-col justify-center b3-wrap py-12 md:py-10">
        <h2 className="b3-h2 mb-10 max-w-[760px] md:mb-14" data-reveal>
          {tb("howTitle")}
        </h2>
        <div data-tour-ring>
          <HowSplit expert={expert} />
        </div>
      </section>

      {/* 서비스 */}
      <section data-snap id="services" className="flex min-h-[calc(100svh-80px)] flex-col justify-center b3-wrap pb-24 pt-16 md:pb-28 md:pt-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6" data-reveal>
          <div className="max-w-[660px]">
            <h2 className="b3-h2">{tb("svcTitle")}</h2>
            <p className="b3-lead">{tb("svcSub")}</p>
          </div>
        </div>
        <div data-tour-ring data-reveal style={{ ["--d" as string]: ".08s" }}>
          <ServiceGrid />
        </div>
      </section>

      {/* 2. LNK가 하는 일 */}
      <section data-snap className="flex min-h-[calc(100svh-80px)] snap-start snap-always items-center justify-center px-6 py-20 md:px-8">
        <div className="w-full max-w-[1200px] text-center">
          <h2 className="text-[clamp(30px,4vw,44px)] font-bold leading-[1.35] tracking-[-0.03em]">{t("whatTitle")}</h2>
          <p className="mt-4 text-[19px] text-[#4e5968] dark:text-snow-muted">{t("whatSub")}</p>
          <div className="mt-14 flex flex-wrap gap-6 text-left">
            {features.map((f, i) => (
              <div key={f.title} className="min-h-[280px] flex-[1_1_280px] rounded-[28px] bg-[#f2f4f6] px-9 py-10 dark:bg-night-card">
                <p className="text-[15px] font-semibold text-brand dark:text-teal-dark">0{i + 1}</p>
                <h3 className="mt-2.5 text-[22px] font-bold leading-[1.4]">{f.title}</h3>
                <p className="mt-2.5 text-[16px] leading-[1.7] text-[#4e5968] dark:text-snow-muted">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 질문 */}
      <section data-snap id="ask" className="flex min-h-[calc(100svh-80px)] flex-col justify-center b3-ask py-20 md:py-28">
        <div className="b3-wrap flex flex-wrap gap-12" data-tour-ring>
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-5" data-reveal>
            <h2 className="b3-h2">{tb("askTitle")}</h2>
            <p className="text-[17px] leading-[1.65] text-[#2d2a12]">{tb("askSub")}</p>
            <div className="flex flex-wrap gap-3">
              <AskButton label={tb("askCta")} />
              <Link href={`/${locale}/community`} className="b3-btn b3-btn-ghost">
                {tb("askCta2")}
              </Link>
            </div>
          </div>
          <div className="min-w-0 flex-[999_1_520px]" data-reveal style={{ ["--d" as string]: ".1s" }}>
            <AskList />
          </div>
        </div>
      </section>

      {/* 근거 */}
      <section data-snap className="flex min-h-[calc(100svh-80px)] flex-col justify-center b3-wrap py-24 md:py-28">
        <h2 className="b3-h2 mb-10 max-w-[760px]" data-reveal>
          {tb("whyTitle")}
        </h2>
        <div className="b3-why">
          {why.map((w, i) => (
            <div key={w.title} data-reveal style={{ ["--d" as string]: `${i * 0.1}s` }}>
              <h3 className="text-[20px] font-extrabold tracking-[-0.02em]">{w.title}</h3>
              <p className="mt-2.5 text-[15px] leading-[1.75] text-[#47605b]">{w.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {expertCard ? (
            <Link href={expertCard.href} className="flex items-start gap-5 rounded-[28px] bg-[#f2f4f6] p-7 text-[#191f28] no-underline transition-colors hover:bg-[#e5e8eb] dark:bg-night-card dark:text-snow" data-reveal>
              <span className="relative h-20 w-20 flex-none overflow-hidden rounded-full bg-[#d1d6db]">
                {expertCard.photo ? <Image src={expertCard.photo} alt={expertCard.name} fill sizes="80px" className="object-cover" /> : null}
              </span>
              <span className="flex min-w-0 flex-col gap-1.5">
                <span className="text-[14px] font-semibold text-brand dark:text-teal-dark">{tb("expertLabel")}</span>
                <span className="text-[22px] font-bold">{expertCard.name}</span>
                {expertCard.title ? <span className="text-[15px] font-semibold">{expertCard.title}</span> : null}
                {expertCard.facts.map((f) => (
                  <span key={f} className="text-[14px] leading-[1.6] text-[#4e5968] dark:text-snow-muted">{f}</span>
                ))}
                <span className="mt-1 inline-flex items-center gap-1 text-[14px] font-semibold text-brand dark:text-teal-dark">
                  {tb("expertCta")}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </span>
            </Link>
          ) : null}
          <div className="flex items-start gap-5 rounded-[28px] bg-[#191f28] p-7 text-white" data-reveal style={{ ["--d" as string]: ".1s" }}>
            <span aria-hidden="true" className="flex h-20 w-20 flex-none items-center justify-center rounded-full bg-brand text-[36px] font-bold text-white">Z</span>
            <span className="flex min-w-0 flex-col gap-1.5">
              <span className="text-[14px] font-semibold text-[#9fe0d2]">{tb("makerLabel")}</span>
              <span className="text-[22px] font-bold">{tb("makerName")}</span>
              <span className="text-[15px] leading-[1.65] text-[#d1d6db]">{tb("makerBody")}</span>
              <Link href={`/${locale}/my/inquiries`} className="mt-1 inline-flex min-h-11 items-center gap-1 self-start text-[14px] font-semibold text-[#9fe0d2] no-underline hover:underline">
                {tb("makerCta")}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </span>
          </div>
        </div>
      </section>

      {/* 3. 요금제 */}
      <section data-snap className="flex min-h-[calc(100svh-80px)] snap-start snap-always items-center justify-center bg-[#f9fafb] px-6 py-20 dark:bg-night-card/40 md:px-8">
        <div className="w-full max-w-[1200px] text-center">
          <h2 className="text-[clamp(30px,4vw,44px)] font-bold leading-[1.35] tracking-[-0.03em]">{t("priceTitle")}</h2>
          <p className="mt-4 text-[19px] text-[#4e5968] dark:text-snow-muted">{t("priceSub")}</p>
          <div className="mt-14 flex flex-wrap gap-6 text-left">
            {PLANS.map((p) => (
              <div
                key={p.id}
                className={`flex-[1_1_260px] rounded-[20px] bg-white px-8 py-9 dark:bg-night ${p.highlighted ? "border-2 border-brand" : "border border-[#e5e8eb] dark:border-hairline-dark"}`}
              >
                <p className="text-[17px] font-semibold">{tp(`plans.${p.id}.name`)}</p>
                <p className="mt-2 text-[30px] font-bold">
                  {won(p.monthlyKrw)}
                  {p.monthlyKrw > 0 ? <span className="ml-1 text-[15px] font-medium text-[#6b7684]">{tp("perMonth")}</span> : null}
                </p>
                <ul className="mt-3 flex flex-col gap-1 text-[15px] leading-[1.7] text-[#4e5968] dark:text-snow-muted">
                  {p.featureKeys.map((k) => (
                    <li key={k}>{tp(`features.${k}`)}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <Link href={`/${locale}/pricing`} className={`${btn} mt-10 bg-brand text-white hover:bg-brand-deep`}>
            {t("priceCta")}
          </Link>
        </div>
      </section>
      {/* 마무리 */}
      <section data-snap className="flex min-h-[calc(100svh-80px)] flex-col justify-center b3-close">
        <div className="b3-close-box" data-reveal>
          <div className="relative z-[1] flex max-w-[820px] flex-col gap-6">
            <h2 className="text-[clamp(32px,5vw,64px)] font-extrabold leading-[1.08] tracking-[-0.035em]">{tb("closeTitle")}</h2>
            <p className="text-[17px] text-[#c4d3cf]">{tb("closeSub")}</p>
            <ul className="flex flex-wrap gap-2.5">
              {CURRENT_VISAS.map((v) => (
                <li key={v}>
                  <VisaChip code={v} className="b3-visa-chip" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

    </div>
      <FirstVisitGuide />
    </RevealRoot>
  );
}
