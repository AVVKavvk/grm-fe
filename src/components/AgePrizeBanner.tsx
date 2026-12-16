import { useState } from "react";
import { Trophy, X, ArrowRight } from "lucide-react";

const RESULTS_URL =
  "https://ifinish.in/eventresult/result-SKF-GOA-RIVER-MARATHON-2026";

const AgePrizeBanner = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="relative w-full bg-gradient-to-r from-[#F47B20] via-[#e86e14] to-[#F47B20] px-4 py-4">
      {/* Subtle pattern overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(255,255,255,0.15) 20px, rgba(255,255,255,0.15) 40px)",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-[1400px] mx-auto flex flex-col sm:flex-row items-center justify-center gap-3 pr-8 sm:pr-10 text-center sm:text-left">
        {/* Icon */}
        <div className="shrink-0 flex items-center justify-center w-9 h-9 rounded-full bg-white/20">
          <Trophy className="w-5 h-5 text-white" />
        </div>

        {/* Message */}
        <p className="font-['Montserrat'] text-[0.9rem] font-bold text-white leading-snug">
          🏆 Age wise prizes for SKF GRM 2026 have been declared!
          <span className="hidden sm:inline font-normal font-['Open_Sans'] ml-1 text-white/85 text-[0.85rem]">
            Check if you're a winner.
          </span>
        </p>

        {/* CTA */}
        <a
          href={RESULTS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-flex items-center gap-1.5 bg-white text-[#F47B20] font-['Montserrat'] text-[0.75rem] font-extrabold tracking-[0.08em] uppercase px-4 py-2 rounded-[6px] hover:bg-white/90 transition-colors shadow-md"
        >
          View Results <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Close button */}
      <button
        onClick={() => setIsVisible(false)}
        aria-label="Dismiss"
        className="absolute right-3 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors p-1 rounded"
      >
        <X className="w-5 h-5" />
      </button>
    </div>
  );
};

export default AgePrizeBanner;
