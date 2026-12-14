import React from "react";
import { ArrowRight, Tag } from "lucide-react";

const REGISTER_URL_2027 = "https://ifinish.in/running/skf_2027";

const earlyBirdPrices = [
  { dist: "5K", current: "₹800", original: "₹1,600" },
  { dist: "10K", current: "₹1,000", original: "₹2,000" },
  { dist: "21K", current: "₹1,500", original: "₹3,000" },
  { dist: "32K", current: "₹1,750", original: "₹3,500" },
  { dist: "42K", current: "₹2,000", original: "₹4,000" },
];

const Poster2027 = () => {
  return (
    <section className="relative overflow-hidden bg-[#0B1E3D] py-16 md:py-24">
      {/* Decorative background rings */}
      <div
        className="pointer-events-none absolute -right-40 -top-40 w-[600px] h-[600px] rounded-full border border-[#1A6FB4]/20"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-20 -top-20 w-[400px] h-[400px] rounded-full border border-[#1A6FB4]/15"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-40 -bottom-40 w-[500px] h-[500px] rounded-full border border-[#F47B20]/10"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-[5vw] xl:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

          {/* Left — Text block */}
          <div className="flex-1 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-[#F47B20] text-white font-['Montserrat'] text-[0.72rem] font-bold tracking-[0.14em] uppercase px-4 py-1.5 rounded-full mb-6">
              <Tag className="w-3.5 h-3.5" />
              Early Bird · 50% Off
            </div>

            <h2
              className="font-['Montserrat'] font-black text-white leading-[1.1] mb-4"
              style={{ fontSize: "clamp(2.2rem,5vw,3.8rem)" }}
            >
              Register for{" "}
              <span className="text-[#F47B20]">GRM 2027</span>
              <br />
              <span className="text-[#5BB8F5]">Now Open</span>
            </h2>

            <p className="text-white/60 text-[1rem] leading-[1.75] mb-4 max-w-[480px] mx-auto lg:mx-0">
              The 17th edition of Goa's iconic river marathon is now open for
              registration. Early bird slots are limited — lock in your place at
              50% off before prices double.
            </p>

            <div className="inline-flex items-center gap-2 bg-white/[0.06] border border-white/10 rounded-[8px] px-4 py-2 mb-8">
              <span className="text-[0.68rem] font-semibold tracking-[0.14em] uppercase text-white/50">Race Day</span>
              <span className="font-['Montserrat'] text-[0.95rem] font-bold text-[#F47B20]">Sunday, 12 December 2027</span>
            </div>

            <a
              href={REGISTER_URL_2027}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#F47B20] hover:bg-[#FF9748] text-white font-['Montserrat'] text-[0.9rem] font-bold tracking-[0.08em] uppercase px-8 py-4 rounded-[10px] transition-colors shadow-[0_8px_32px_rgba(244,123,32,0.35)]"
            >
              Secure Your Spot — 2027
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>

          {/* Right — Price cards */}
          <div className="w-full lg:w-auto lg:min-w-[360px]">
            <div className="rounded-[20px] border-[2px] border-[#1A6FB4]/40 bg-white/[0.04] p-6 md:p-8">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-['Montserrat'] text-[0.75rem] font-bold tracking-[0.16em] uppercase text-[#5BB8F5]">
                  Early Bird Pricing
                </h3>
                <span className="inline-flex items-center bg-[#F47B20]/20 text-[#FF9748] font-['Montserrat'] text-[0.68rem] font-bold tracking-[0.1em] uppercase px-2.5 py-1 rounded-full">
                  50% Off
                </span>
              </div>

              <div className="space-y-3">
                {earlyBirdPrices.map(({ dist, current, original }) => (
                  <div
                    key={dist}
                    className="flex items-center justify-between py-3 border-b border-white/[0.07] last:border-b-0"
                  >
                    <span className="font-['Montserrat'] text-[0.9rem] font-bold text-white">
                      {dist} Run
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="font-['Montserrat'] text-[0.85rem] text-white/35 line-through">
                        {original}
                      </span>
                      <span className="font-['Montserrat'] text-[1rem] font-extrabold text-[#F47B20]">
                        {current}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <a
                href={REGISTER_URL_2027}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex w-full items-center justify-center gap-2 bg-[#1A6FB4] hover:bg-[#2E8FD8] text-white font-['Montserrat'] text-[0.75rem] font-bold tracking-[0.1em] uppercase py-3 rounded-[8px] transition-colors"
              >
                Register at Early Bird Rate
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Poster2027;
