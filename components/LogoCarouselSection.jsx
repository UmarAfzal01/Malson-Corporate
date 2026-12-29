"use client";

import { useState } from "react";
import { motion } from "framer-motion";

function KellerMark() {
  return (
    <svg viewBox="0 0 28 28" className="h-9 w-9 sm:h-11 sm:w-11 shrink-0" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="10" height="24" fill="currentColor" />
      <polygon points="14,14 26,2 26,9 19,14 26,19 26,26" fill="#ff6a3d" />
    </svg>
  );
}

function NordicMark() {
  return (
    <svg viewBox="0 0 28 28" className="h-9 w-9 sm:h-11 sm:w-11 shrink-0" fill="none" aria-hidden="true">
      <circle cx="14" cy="14" r="11" stroke="currentColor" strokeWidth="2.5" />
      <path d="M8 18L14 8L20 18H8Z" fill="currentColor" />
    </svg>
  );
}

function AtlasMark() {
  return (
    <svg viewBox="0 0 28 28" className="h-9 w-9 sm:h-11 sm:w-11 shrink-0" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="22" height="4" fill="currentColor" />
      <rect x="3" y="12" width="15" height="4" fill="#ff6a3d" />
      <rect x="3" y="19" width="22" height="4" fill="currentColor" />
    </svg>
  );
}

function MeridianMark() {
  return (
    <svg viewBox="0 0 28 28" className="h-9 w-9 sm:h-11 sm:w-11 shrink-0" fill="none" aria-hidden="true">
      <path d="M14 2L25 14L14 26L3 14L14 2Z" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="14" cy="14" r="4" fill="#ff6a3d" />
    </svg>
  );
}

function VanguardMark() {
  return (
    <svg viewBox="0 0 28 28" className="h-9 w-9 sm:h-11 sm:w-11 shrink-0" fill="none" aria-hidden="true">
      <path d="M4 5L14 24L24 5H18.5L14 14.5L9.5 5H4Z" fill="currentColor" />
    </svg>
  );
}

function HeliosMark() {
  return (
    <svg viewBox="0 0 28 28" className="h-9 w-9 sm:h-11 sm:w-11 shrink-0" fill="none" aria-hidden="true">
      <circle cx="14" cy="14" r="6" fill="#ff6a3d" />
      <path
        d="M14 2V6M14 22V26M2 14H6M22 14H26M5.5 5.5L8.3 8.3M19.7 19.7L22.5 22.5M22.5 5.5L19.7 8.3M8.3 19.7L5.5 22.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SovereignMark() {
  return (
    <svg viewBox="0 0 28 28" className="h-9 w-9 sm:h-11 sm:w-11 shrink-0" fill="none" aria-hidden="true">
      <path d="M3 23V9L14 4L25 9V23H19V14H9V23H3Z" fill="currentColor" />
    </svg>
  );
}

function BramwellMark() {
  return (
    <svg viewBox="0 0 28 28" className="h-9 w-9 sm:h-11 sm:w-11 shrink-0" fill="none" aria-hidden="true">
      <rect x="3" y="4" width="22" height="20" rx="2" stroke="currentColor" strokeWidth="2.2" />
      <path d="M9 14H19M14 9V19" stroke="#ff6a3d" strokeWidth="2.2" />
    </svg>
  );
}

const DEFAULT_LOGOS = [
  { name: "KELLER PRECISION", Mark: KellerMark },
  { name: "NORDIC STEELWORKS", Mark: NordicMark },
  { name: "ATLAS FREIGHT", Mark: AtlasMark },
  { name: "MERIDIAN ENERGY", Mark: MeridianMark },
  { name: "VANGUARD LOGISTICS", Mark: VanguardMark },
  { name: "HELIOS AUTOMATION", Mark: HeliosMark },
  { name: "SOVEREIGN INDUSTRIAL", Mark: SovereignMark },
  { name: "BRAMWELL GROUP", Mark: BramwellMark },
];

function LogoItem({ logo }) {
  const Mark = logo.Mark;

  return (
    <div className="flex shrink-0 items-center gap-4 px-12 sm:px-16 text-[#233352]/70 transition-colors duration-300 hover:text-[#233352]">
      {logo.src ? (
        <img
          src={logo.src}
          alt={logo.name}
          className="h-11 sm:h-14 w-auto max-w-[210px] object-contain grayscale opacity-75 transition-all duration-300 hover:opacity-100 hover:grayscale-0"
        />
      ) : (
        Mark && <Mark />
      )}
      <span className="whitespace-nowrap text-[18px] sm:text-[22px] font-semibold tracking-[0.12em]">
        {logo.name}
      </span>
    </div>
  );
}

export default function LogoCarouselSection({
  logos = DEFAULT_LOGOS,
  speedSeconds = 28,
  pauseOnHover = true,
}) {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section className="w-full overflow-hidden border-y border-[#dcd5c9]/80 bg-white py-12 sm:py-16 text-[#1e232b]">
      {/* Infinite Left-to-Right Track */}
      <div
        onMouseEnter={() => pauseOnHover && setIsPaused(true)}
        onMouseLeave={() => pauseOnHover && setIsPaused(false)}
        className="relative flex w-full overflow-hidden select-none"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28 bg-gradient-to-r from-white to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28 bg-gradient-to-l from-white to-transparent"
        />

        <motion.div
          className="flex shrink-0 items-center"
          initial={{ x: "-50%" }}
          animate={{ x: isPaused ? undefined : "0%" }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: speedSeconds,
              ease: "linear",
            },
          }}
        >
          <div className="flex shrink-0 items-center">
            {logos.map((logo, idx) => (
              <LogoItem key={`set1-${logo.name}-${idx}`} logo={logo} />
            ))}
          </div>
          <div className="flex shrink-0 items-center" aria-hidden="true">
            {logos.map((logo, idx) => (
              <LogoItem key={`set2-${logo.name}-${idx}`} logo={logo} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}