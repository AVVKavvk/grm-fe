import React from "react";
import {
  IdCard,
  Timer,
  ParkingCircle,
  Bus,
  Construction,
  Luggage,
  Download,
  AlertTriangle,
} from "lucide-react";
import { ATHLETE_GUIDE_URL } from "./RaceDayBanner";

const flagOffs = [
  { race: "42K Full Marathon", flagOff: "4:00 AM", cutOff: "5 hrs 30 min" },
  { race: "32K", flagOff: "4:30 AM", cutOff: "5 hrs" },
  { race: "21K Half Marathon", flagOff: "5:30 AM", cutOff: "3 hrs 30 min" },
  { race: "10K", flagOff: "6:15 AM", cutOff: "90 min" },
  { race: "5K School Event", flagOff: "8:30 AM", cutOff: "–" },
  { race: "5K Fun Run", flagOff: "8:35 AM", cutOff: "–" },
];

const cardClass =
  "bg-white border-[2px] border-[#e8edf5] rounded-[16px] p-6 flex flex-col";
const iconWrap =
  "w-10 h-10 rounded-full bg-[#1A6FB4]/10 text-[#1A6FB4] flex items-center justify-center mb-4";
const cardTitle =
  "font-head text-base font-extrabold text-[#0B1E3D] mb-3 leading-snug";
const bodyText = "text-[0.88rem] leading-[1.65] text-[#556677]";

const RaceWeekInfo = () => {
  return (
    <section className="bg-[#F4F7FB] py-14 md:py-20" id="race-week">
      <div className="w-full max-w-[1400px] mx-auto px-[5vw] xl:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-block font-head text-[0.68rem] font-bold tracking-[0.22em] uppercase text-[#F47B20] mb-3">
            Sunday, 13 December 2026
          </span>
          <h2 className="font-head text-[clamp(1.8rem,3.5vw,2.8rem)] font-extrabold leading-[1.15] text-[#0B1E3D]">
            Race Week Information
          </h2>
          <div className="w-[48px] h-[3px] bg-[#F47B20] rounded-[2px] mx-auto my-5"></div>
        </div>

        {/* Bib collection — featured */}
        <div className="bg-[#0B1E3D] border-[2px] border-[#1A6FB4] rounded-[16px] p-6 md:p-8 mb-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-[#F47B20]/20 text-[#FF9748] flex items-center justify-center shrink-0">
              <IdCard className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h3 className="font-head text-xl md:text-2xl font-extrabold text-white">
                Bib Collection
              </h3>
              <p className="text-white/70 text-[0.92rem] mt-1">
                Expo at Chicalim Panchayat Ground
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
                <div className="rounded-[12px] bg-white/5 border border-white/10 p-4">
                  <div className="font-head text-[0.68rem] font-bold tracking-[0.14em] uppercase text-[#5BB8F5]">
                    Friday, 11 Dec
                  </div>
                  <div className="font-head text-lg font-extrabold text-white mt-1">
                    2 PM – 6 PM
                  </div>
                </div>
                <div className="rounded-[12px] bg-white/5 border border-white/10 p-4">
                  <div className="font-head text-[0.68rem] font-bold tracking-[0.14em] uppercase text-[#5BB8F5]">
                    Saturday, 12 Dec
                  </div>
                  <div className="font-head text-lg font-extrabold text-white mt-1">
                    10 AM – 6 PM
                  </div>
                </div>
              </div>

              <div className="mt-5 inline-flex items-center gap-2 bg-[#F47B20] text-white font-head text-[0.72rem] md:text-[0.8rem] font-bold tracking-[0.08em] uppercase px-4 py-2 rounded-[8px]">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                No bibs will be given out on race day
              </div>
            </div>
          </div>
        </div>

        {/* Flag-off table */}
        <div className={`${cardClass} mb-6`}>
          <div className="flex items-center gap-3 mb-4">
            <div className={`${iconWrap} mb-0`}>
              <Timer className="w-5 h-5" />
            </div>
            <h3 className="font-head text-base font-extrabold text-[#0B1E3D]">
              Flag-off Times{" "}
              <span className="font-semibold text-[#8899aa]">
                (Sunday, 13 Dec)
              </span>
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[420px] text-left border-collapse">
              <thead>
                <tr className="border-b-[2px] border-[#e8edf5]">
                  <th className="font-head text-[0.68rem] font-bold tracking-[0.14em] uppercase text-[#8899aa] py-2 pr-4">
                    Race
                  </th>
                  <th className="font-head text-[0.68rem] font-bold tracking-[0.14em] uppercase text-[#8899aa] py-2 pr-4">
                    Flag-off
                  </th>
                  <th className="font-head text-[0.68rem] font-bold tracking-[0.14em] uppercase text-[#8899aa] py-2">
                    Cut-off
                  </th>
                </tr>
              </thead>
              <tbody>
                {flagOffs.map((row) => (
                  <tr
                    key={row.race}
                    className="border-b border-[#e8edf5] last:border-b-0"
                  >
                    <td className="py-3 pr-4 text-[0.9rem] font-semibold text-[#0B1E3D]">
                      {row.race}
                    </td>
                    <td className="py-3 pr-4 text-[0.9rem] font-bold text-[#1A6FB4]">
                      {row.flagOff}
                    </td>
                    <td className="py-3 text-[0.9rem] text-[#556677]">
                      {row.cutOff}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-[0.85rem] leading-[1.6] text-[#0B1E3D]">
            <strong>Report 30 minutes before your flag-off</strong>, and wear
            your bib on your chest throughout the race.
          </p>
        </div>

        {/* Info cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {/* Parking */}
          <div className={cardClass}>
            <div className={iconWrap}>
              <ParkingCircle className="w-5 h-5" />
            </div>
            <h3 className={cardTitle}>Parking</h3>
            <p className={bodyText}>
              Parking is at <strong>Regina Mundi School Ground</strong>, about a
              20-minute walk from the start. There's no parking near the
              start/finish line, so plan to arrive early.
            </p>
          </div>

          {/* Shuttle */}
          <div className={cardClass}>
            <div className={iconWrap}>
              <Bus className="w-5 h-5" />
            </div>
            <h3 className={cardTitle}>Free Shuttle Bus (13 Dec)</h3>
            <ul className={`${bodyText} list-disc pl-4 space-y-1`}>
              <li>Runs from Vasco Railway Station to the race venue</li>
              <li>Every 10–15 minutes, first bus 3:00 AM, last bus 5:30 AM</li>
              <li>Return buses run from 8:00 AM</li>
            </ul>
          </div>

          {/* Road closure */}
          <div className={cardClass}>
            <div className={iconWrap}>
              <Construction className="w-5 h-5" />
            </div>
            <h3 className={cardTitle}>Road Closure</h3>
            <p className={bodyText}>
              The road from <strong>Chicalim Circle to Cortalim</strong> will be
              closed to all traffic. If you're coming from that side, reach the
              venue via <strong>Verna</strong>.
            </p>
          </div>

          {/* Baggage */}
          <div className={cardClass}>
            <div className={iconWrap}>
              <Luggage className="w-5 h-5" />
            </div>
            <h3 className={cardTitle}>Baggage Counter</h3>
            <p className={bodyText}>
              You can drop a bag before your race. Use the official baggage tag,
              and show your bib to collect it. Don't leave cash, phones or other
              valuables in it. Bags are kept at the owner's risk.
            </p>
          </div>
        </div>

        {/* Guide CTA */}
        <div className="text-center mt-10">
          <a
            href={ATHLETE_GUIDE_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#F47B20] hover:bg-[#FF9748] text-white font-head text-[0.75rem] font-bold tracking-[0.1em] uppercase px-6 py-3 rounded-[8px] transition-colors"
          >
            <Download className="w-4 h-4" />
            Download the full Athlete Guide (PDF)
          </a>
          <p className="mt-3 text-[0.82rem] text-[#556677]">
            Route maps, hydration points and bib instructions.
          </p>
        </div>
      </div>
    </section>
  );
};

export default RaceWeekInfo;
