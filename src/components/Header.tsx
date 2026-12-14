import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import vascoLogo from "@/assets/logos/vsc.png";
import skfLogo from "@/assets/logos/grm.png";
import getLastDateOfMonth from "@/lib/getDate";
import { Camera } from "lucide-react";

const PHOTOS_URL = "https://ifinish.in/photos/SKF-GOA-RIVER-MARATHON-2026";

const navItems = [
  { link: "/", label: "Home" },
  { link: "/categories", label: "Categories" },
  { link: "/partners", label: "Partners" },
  { link: "/memories", label: "Gallery" },
  { link: "/contact-us", label: "Contact Us" },
  { link: "/prizes", label: "Prizes" },
  // { link: "/results", label: "Results" },
  { link: "/getting-there", label: "Getting There" },
  { link: "/faq", label: "FAQ" },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(true);
  const { daysRemaining } = getLastDateOfMonth();
  const location = useLocation();

  return (
    <header className="fixed font-['Montserrat'] top-0 left-0 right-0 z-[500] flex flex-col bg-[rgba(11,30,61,0.96)] backdrop-blur-[20px] border-b border-white/10 overflow-visible">

      {/* ── Photos announcement strip ── */}
      {bannerVisible && (
        <div className="relative w-full bg-[#0B1E3D] border-b border-[#1A6FB4]/30 py-2 px-4">
          <div className="max-w-[1600px] mx-auto flex items-center justify-center gap-2 pr-6">
            <Camera className="w-3.5 h-3.5 text-[#5BB8F5] shrink-0" />
            <span className="font-['Montserrat'] text-[0.75rem] font-semibold text-white/85">
              <span className="text-[#5BB8F5] font-bold">📸 GRM 2026 Race Photos are NOW LIVE!</span>
              <span className="hidden sm:inline"> Relive every moment from the 16th edition.</span>
            </span>
            <a
              href={PHOTOS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-1 bg-[#1A6FB4] hover:bg-[#2E8FD8] text-white font-['Montserrat'] text-[0.65rem] font-bold tracking-[0.08em] uppercase px-2.5 py-1 rounded-[5px] transition-colors"
            >
              View Photos →
            </a>
          </div>
          <button
            onClick={() => setBannerVisible(false)}
            aria-label="Dismiss"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/80 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* ── Main nav row ── */}
      <div className="w-full md:h-[130px] h-[72px] flex items-center">
        {/* Nav inner */}
        <div className="w-full max-w-[1600px] mx-auto px-[5vw] xl:px-8 flex items-center justify-between gap-4 pointer-events-none">
          {/* Left: SKF Logo & Text */}
          <Link
            to="/"
            className="flex items-center gap-[0.9rem] shrink-0 relative pointer-events-auto"
          >
            <img
              src={skfLogo}
              alt="GRM 2027"
              className="w-[60px] md:w-[110px] object-contain mt-3 md:mt-14 drop-shadow-[0_8px_16px_rgba(0,0,0,0.5)]"
            />

            <div className="hidden md:block font-['Montserrat'] leading-[1.25]">
              <p className="text-[0.65rem] font-semibold tracking-[0.14em] uppercase text-[#5BB8F5]">
                SKF Presents
              </p>
              <p className="text-[0.95rem] font-extrabold text-white">
                Goa River Marathon
              </p>
            </div>
          </Link>

          {/* Center: Desktop nav links */}
          <nav className="hidden lg:flex items-center gap-[0.3rem] list-none pointer-events-auto">
            {navItems.map((item) => {
              const isActive = location.pathname === item.link;
              return (
                <Link
                  key={item.link}
                  to={item.link}
                  className={`
                    font-['Montserrat'] text-[0.75rem] font-semibold
                    tracking-[0.08em] uppercase px-[0.85rem] py-[0.5rem]
                    rounded-[5px] transition-all duration-150
                    ${
                      isActive
                        ? "text-white bg-white/[0.07]"
                        : "text-white/65 hover:text-white hover:bg-white/[0.07]"
                    }
                  `}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Register button, Vasco Logo, Hamburger */}
          <div className="flex items-center gap-[1rem] shrink-0 pointer-events-auto">
            <div className="hidden lg:block">
              <a
                href="https://ifinish.in/running/skf_2027"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center bg-[#F47B20] text-[0.92rem] font-bold tracking-[0.06em] uppercase px-[1.8rem] py-[1rem] rounded-[8px] text-white hover:bg-[#F47B20]/90 transition-all duration-150"
              >
                Register 2027
              </a>
            </div>

            <img
              src={vascoLogo}
              alt="Vasco Logo"
              className="w-[70px] p-2 rounded md:w-[90px] object-contain"
            />

            <button
              className="lg:hidden p-2 rounded-md text-white/70 hover:text-white hover:bg-white/[0.07] transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      {isMenuOpen && (
        <nav className="lg:hidden w-full bg-[rgba(11,30,61,0.98)] border-b border-white/10 px-[5vw] py-4 shadow-2xl">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.link;
              return (
                <Link
                  key={item.link}
                  to={item.link}
                  onClick={() => setIsMenuOpen(false)}
                  className={`
                    font-['Montserrat'] text-[0.85rem] font-semibold
                    tracking-[0.08em] uppercase px-[0.85rem] py-[0.8rem]
                    rounded-[5px] transition-all duration-150
                    ${
                      isActive
                        ? "text-white bg-white/[0.07]"
                        : "text-white/65 hover:text-white hover:bg-white/[0.07]"
                    }
                  `}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="mt-4 pt-4 border-t border-white/10 flex justify-center">
              <a
                href="https://ifinish.in/running/skf_2027"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)}
                className="w-full flex items-center justify-center bg-[#F47B20] text-[0.92rem] font-bold tracking-[0.06em] uppercase px-[1.8rem] py-[1rem] rounded-[8px] text-white hover:bg-[#F47B20]/90 transition-all duration-150"
              >
                Register 2027
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
