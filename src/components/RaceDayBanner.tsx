import React, { useLayoutEffect, useRef, useState } from "react";
import { CalendarDays, Download, IdCard } from "lucide-react";

export const ATHLETE_GUIDE_URL =
  "https://grm-file-bucket.s3.eu-north-1.amazonaws.com/guide/SKF+GRM+Athletes+Guide.pdf";

/** Finds the fixed/sticky header at the top of the page and returns its height. */
const measureHeaderHeight = (): number | null => {
  const candidates = document.querySelectorAll<HTMLElement>(
    "header, nav, [class*='fixed'], [class*='sticky']",
  );
  let best: number | null = null;
  candidates.forEach((el) => {
    const style = window.getComputedStyle(el);
    if (style.position !== "fixed" && style.position !== "sticky") return;
    const rect = el.getBoundingClientRect();
    if (rect.top > 5 || rect.height < 30) return;
    // Only consider full-width bars (not small floating buttons)
    if (rect.width < window.innerWidth * 0.8) return;
    if (best === null || rect.height > best) best = rect.height;
  });
  return best;
};

const RaceDayBanner = () => {
  const [offset, setOffset] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  // Automatically match the banner's top padding to the real header height
  useLayoutEffect(() => {
    const update = () => setOffset(measureHeaderHeight());
    update();
    window.addEventListener("resize", update);
    const t = window.setTimeout(update, 300); // re-check after header renders
    return () => {
      window.removeEventListener("resize", update);
      window.clearTimeout(t);
    };
  }, []);

  return (
    <div
      ref={ref}
      style={offset !== null ? { paddingTop: offset } : undefined}
      className={`w-full bg-[#F47B20] text-white relative z-20 ${
        offset === null ? "pt-14 sm:pt-16" : ""
      }`}
    >
      <div className="w-full max-w-[1400px] mx-auto px-[5vw] xl:px-8 lg:pl-[12rem] pt-4 sm:pt-12 pb-3 lg:pt-3 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div className="flex flex-col mx-5 gap-1.5">
          <p className="flex items-start gap-2 font-head text-[0.78rem] md:text-[0.85rem] font-bold tracking-[0.04em] leading-snug">
            <CalendarDays className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              Race Day: Sunday, 13 December 2026 · Chicalim Panchayat Ground
            </span>
          </p>
          <p className="flex items-start gap-2 text-[0.8rem] md:text-[0.9rem] font-semibold leading-snug">
            <IdCard className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              Collect your bib at the Expo on 11 &amp; 12 Dec.{" "}
              <strong className="underline underline-offset-2">
                No bib distribution on race day.
              </strong>
            </span>
          </p>
        </div>

        <a
          href={ATHLETE_GUIDE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="relative z-30 inline-flex items-center justify-center gap-2 shrink-0 bg-[#0B1E3D] hover:bg-[#1A3A6B] text-white font-head text-[0.7rem] font-bold tracking-[0.1em] uppercase px-4 py-2.5 rounded-[8px] transition-colors cursor-pointer"
        >
          <Download className="w-4 h-4" />
          Download Athlete Guide (PDF)
        </a>
      </div>
    </div>
  );
};

export default RaceDayBanner;
