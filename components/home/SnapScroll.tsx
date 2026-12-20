"use client";

import { useEffect } from "react";

const HEADER = 80;

/**
 * 홈 전용 섹션 스크롤.
 * 데스크톱: 휠을 한 번 굴리면 다음(이전) 섹션이 화면에 딱 맞게 들어온다.
 *   섹션이 화면보다 길면 그 안에서는 평소처럼 스크롤된다.
 * 휴대폰·작은 화면: CSS proximity 스냅만 켠다(손가락 스크롤을 막지 않음).
 * 헤더가 fixed(80px)라 그만큼 보정한다. 홈을 떠나면 원래대로 돌린다.
 */
export default function SnapScroll() {
  useEffect(() => {
    const root = document.documentElement;
    const desktop = window.matchMedia("(min-width: 768px) and (min-height: 600px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lockUntil = 0;

    const targets = () =>
      [...document.querySelectorAll<HTMLElement>("[data-snap], footer")].map((el) =>
        el.tagName === "FOOTER"
          ? root.scrollHeight - window.innerHeight
          : Math.round(el.getBoundingClientRect().top + window.scrollY - HEADER)
      );

    const onWheel = (e: WheelEvent) => {
      if (!desktop.matches || e.ctrlKey || Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
      const now = Date.now();
      if (now < lockUntil) {
        e.preventDefault();
        return;
      }
      const y = window.scrollY;
      const viewBottom = y + window.innerHeight;
      const tops = targets();
      const down = e.deltaY > 0;
      // 지금 보고 있는 섹션이 화면보다 길고 아직 끝이 남았으면 평소처럼 스크롤
      const idx = tops.findIndex((t, i) => y >= t - 2 && (i === tops.length - 1 || y < tops[i + 1] - 2));
      if (idx >= 0 && idx < tops.length - 1) {
        const sectionEnd = tops[idx + 1] + HEADER;
        if (down && sectionEnd > viewBottom + 2) return;
      }
      const next = down ? tops.find((t) => t > y + 2) : [...tops].reverse().find((t) => t < y - 2);
      if (next === undefined) return;
      e.preventDefault();
      lockUntil = now + 900;
      window.scrollTo({ top: Math.max(0, next), behavior: reduce.matches ? "auto" : "smooth" });
    };

    const applyCss = () => {
      root.style.scrollSnapType = desktop.matches ? "" : "y proximity";
      root.style.scrollPaddingTop = `${HEADER}px`;
    };
    applyCss();
    desktop.addEventListener("change", applyCss);
    window.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      desktop.removeEventListener("change", applyCss);
      window.removeEventListener("wheel", onWheel);
      root.style.scrollSnapType = "";
      root.style.scrollPaddingTop = "";
    };
  }, []);
  return null;
}
