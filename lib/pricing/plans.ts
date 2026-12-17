/**
 * 구독 요금제 (2026-12-17 결정: 구독 전용 모델).
 * 결제 연동은 보류 — 유료 플랜은 "곧 시작" 상태로 표시하고 가입으로 연결한다.
 */
export type PlanId = "free" | "basic" | "plus";

export type Plan = {
  id: PlanId;
  monthlyKrw: number;
  yearlyKrw: number;
  featureKeys: string[];
  highlighted?: boolean;
};

export const PLANS: Plan[] = [
  { id: "free", monthlyKrw: 0, yearlyKrw: 0, featureKeys: ["visaAlert", "checklist", "community", "replayOne"] },
  {
    id: "basic",
    monthlyKrw: 9900,
    yearlyKrw: 89000,
    featureKeys: ["roadmapFull", "liveAll", "mentorQa3", "aiMore"],
    highlighted: true,
  },
  { id: "plus", monthlyKrw: 24900, yearlyKrw: 229000, featureKeys: ["allBasic", "expertMsg2", "expertVideo", "docReview"] },
];

/** 유료 결제가 열렸는지. 결제 연동 전까지 false. */
export const PAID_PLANS_OPEN = false;
