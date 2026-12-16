import { useState } from "react";
import { Camera, Trophy, X } from "lucide-react";

const PHOTOS_URL = "https://ifinish.in/photos/SKF-GOA-RIVER-MARATHON-2026";
const RESULTS_URL = "https://ifinish.in/eventresult/result-SKF-GOA-RIVER-MARATHON-2026";

const AnnouncementBanner = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="relative z-[600] bg-[#0B1E3D] border-b border-[#1A6FB4]/40 text-white">
      {/* Row 1 — Race Photos */}
      <div className="flex items-center justify-center gap-3 px-4 py-2.5 pr-10 border-b border-white/[0.07]">
        <Camera className="w-4 h-4 text-[#5BB8F5] shrink-0" />
        <span className="font-['Montserrat'] text-[0.82rem] font-semibold text-white/90">
          <span className="text-[#5BB8F5] font-bold">📸 GRM 2026 Race Photos are NOW LIVE!</span>
          {" "}Relive every moment from the 16th edition.
        </span>
        <a
          href={PHOTOS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-flex items-center gap-1.5 bg-[#1A6FB4] hover:bg-[#2E8FD8] text-white font-['Montserrat'] text-[0.72rem] font-bold tracking-[0.08em] uppercase px-3 py-1.5 rounded-[6px] transition-colors"
        >
          View Photos →
        </a>
      </div>
      {/* Row 2 — Age-wise Prizes */}
      <div className="flex items-center justify-center gap-3 px-4 py-2.5 pr-10">
        <Trophy className="w-4 h-4 text-[#F47B20] shrink-0" />
        <span className="font-['Montserrat'] text-[0.82rem] font-semibold text-white/90">
          <span className="text-[#F47B20] font-bold">🏆 Age wise prizes have been declared!</span>
        </span>
        <a
          href={RESULTS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-flex items-center gap-1.5 bg-[#F47B20] hover:bg-[#FF9748] text-white font-['Montserrat'] text-[0.72rem] font-bold tracking-[0.08em] uppercase px-3 py-1.5 rounded-[6px] transition-colors"
        >
          View Results →
        </a>
      </div>
      <button
        onClick={() => setIsVisible(false)}
        aria-label="Dismiss"
        className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white/90 transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

export default AnnouncementBanner;
