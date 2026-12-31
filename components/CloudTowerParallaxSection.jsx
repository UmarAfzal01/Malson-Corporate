"use client";

import { useRef, useSyncExternalStore } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useTransform,
} from "framer-motion";

const CLOUD_1 = "/images/parallax/cloud-1.webp";
const CLOUD_2 = "/images/parallax/cloud-2.webp";

/*
 * Each cloud is placed by its centre: `left` is a vw offset from the middle and
 * `bottom` is in svh. `x` (vw) and `y` (svh) are how far it travels by the end.
 * Nearer clouds are bigger and travel further, which is what creates the depth.
 */
const BACK_CLOUDS = [
  { src: CLOUD_1, left: -34, bottom: 56, width: "max(30vw, 34svh)", x: -8, y: -10, opacity: 0.75 },
  { src: CLOUD_2, left: 34, bottom: 44, width: "max(34vw, 38svh)", x: 9, y: -14, opacity: 0.8 },
];

const FRONT_CLOUDS = [
  { src: CLOUD_2, left: -26, bottom: 20, width: "max(62vw, 80svh)", x: -46, y: 6, opacity: 1 },
  { src: CLOUD_1, left: 28, bottom: 18, width: "max(66vw, 84svh)", x: 48, y: 8, opacity: 1 },
  { src: CLOUD_2, left: 2, bottom: 2, width: "max(74vw, 96svh)", x: 5, y: 38, opacity: 1 },
  { src: CLOUD_1, left: -34, bottom: -12, width: "max(76vw, 90svh)", x: -8, y: 9, opacity: 1 },
  { src: CLOUD_2, left: 36, bottom: -16, width: "max(76vw, 90svh)", x: 8, y: 8, opacity: 1 },
];

/*
 * Words cross the sky behind the clouds and tower. `top` is in svh, `seconds` is
 * one full crossing, and `start` (0-1) is how far along it is on page load.
 * Every word has its own row, sized in svh so opposite directions never collide;
 * 38-50svh is left free for the caption. The mix is fixed rather than random so
 * server and browser render the same thing.
 */
const SKY_WORDS = [
  { text: "Governance", top: 14, size: "clamp(24px, 3.6vw, 7svh)", direction: "right", seconds: 46, start: 0.55, opacity: 0.7 },
  { text: "Trust", top: 25, size: "clamp(20px, 2.8vw, 5.5svh)", direction: "left", seconds: 36, start: 0.4, opacity: 0.6 },
  { text: "Resilience", top: 54, size: "clamp(26px, 4vw, 8svh)", direction: "right", seconds: 54, start: 0.12, opacity: 0.85 },
];

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia(REDUCED_QUERY);
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => window.matchMedia(REDUCED_QUERY).matches,
    () => false
  );
}

function Cloud({ cloud, index, progress }) {
  const x = useTransform(progress, [0, 0.8], ["0vw", `${cloud.x}vw`]);
  const y = useTransform(progress, [0, 0.8], ["0svh", `${cloud.y}svh`]);

  return (
    <motion.div
      style={{
        x,
        y,
        left: `calc(50% + ${cloud.left}vw)`,
        bottom: `${cloud.bottom}svh`,
        width: cloud.width,
        opacity: cloud.opacity,
      }}
      className="absolute -translate-x-1/2 will-change-transform"
    >
      {/* Scroll moves the wrapper; the float runs on the image, so they add up. */}
      <img
        src={cloud.src}
        alt=""
        draggable={false}
        style={{
          animation: `cloud-float ${6 + ((index * 5) % 7) * 0.8}s ease-in-out ${index * -2.3}s infinite alternate`,
        }}
        className="cloud-float block h-auto w-full max-w-none select-none"
      />
    </motion.div>
  );
}

function SkyWord({ word }) {
  return (
    <span
      style={{
        top: `${word.top}svh`,
        fontSize: word.size,
        opacity: word.opacity,
        animation: `sky-drift ${word.seconds}s linear ${-word.seconds * word.start}s infinite ${
          word.direction === "left" ? "reverse" : "normal"
        }`,
      }}
      className="sky-word absolute left-0 whitespace-nowrap font-medium leading-none tracking-[-0.03em] text-[#0b4f9e] select-none will-change-transform"
    >
      {word.text}
    </span>
  );
}

export default function CloudTowerParallaxSection({
  towerSrc = "/images/parallax/malson-tower.webp",
  towerAlt = "MALSON tower rising above the clouds",
  eyebrow = "GLOBAL PRESENCE",
  headline = "Built to Rise Above",
  subcopy = "Risk governance, industrial advisory, and institutional brokerage engineered for scale.",
}) {
  const sectionRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const finished = useMotionValue(1);

  // 0 when the section reaches the top of the screen, 1 when it lets go.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const progress = reducedMotion ? finished : scrollYProgress;

  // The headline clears out before the spire reaches it.
  const headlineY = useTransform(progress, [0, 0.3], ["0svh", "-14svh"]);
  const headlineOpacity = useTransform(progress, [0.08, 0.28], [1, 0]);

  // The tower starts hidden behind the front clouds and climbs out of them.
  const towerY = useTransform(progress, [0, 0.75], ["60%", "0%"]);
  // Keeps its lower floors from peeking out under the clouds at the start.
  const towerOpacity = useTransform(progress, [0.04, 0.14], [0, 1]);

  // Words drift in once the headline is on its way out, so they never clash.
  const wordsOpacity = useTransform(progress, [0.2, 0.38], [0, 1]);

  const captionY = useTransform(progress, [0.7, 0.88], ["4svh", "0svh"]);
  const captionOpacity = useTransform(progress, [0.7, 0.88], [0, 1]);

  return (
    <section
      ref={sectionRef}
      className="relative h-[320svh] w-full text-[#233352] motion-reduce:h-svh"
    >
      <div className="sticky top-0 h-svh w-full overflow-hidden bg-gradient-to-b from-[#79aedd] via-[#b9d6ee] to-[#eef5fb]">
        <motion.div
          aria-hidden="true"
          style={{ opacity: wordsOpacity }}
          className="pointer-events-none absolute inset-0"
        >
          {SKY_WORDS.map((word) => (
            <SkyWord key={word.text} word={word} />
          ))}
        </motion.div>

        <div aria-hidden="true" className="absolute inset-0">
          {BACK_CLOUDS.map((cloud, i) => (
            <Cloud key={i} index={i} cloud={cloud} progress={progress} />
          ))}
        </div>

        <motion.div
          style={{ y: headlineY, opacity: headlineOpacity }}
          className="absolute inset-x-0 top-[19svh] px-6 text-center"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em]">
            {eyebrow}
          </p>
          <h2 className="mt-3 text-[44px] font-medium leading-[1.03] tracking-[-0.03em] sm:text-[64px] lg:text-[84px]">
            {headline}
          </h2>
        </motion.div>

        <motion.div
          style={{ y: towerY, opacity: towerOpacity }}
          className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center will-change-transform"
        >
          <img
            src={towerSrc}
            alt={towerAlt}
            draggable={false}
            className="h-[88svh] w-auto max-w-none select-none"
          />
        </motion.div>

        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {FRONT_CLOUDS.map((cloud, i) => (
            <Cloud key={i} index={i} cloud={cloud} progress={progress} />
          ))}
        </div>

        {/* Mist: melts into the white section below, and backs the caption on phones */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[24svh] bg-gradient-to-t from-white via-white/85 to-transparent lg:h-[10svh] lg:via-white/50"
        />

        <motion.p
          style={{ y: captionY, opacity: captionOpacity }}
          className="absolute inset-x-6 bottom-[5svh] mx-auto max-w-[340px] text-center text-[14px] font-medium leading-[1.55] lg:inset-x-auto lg:bottom-auto lg:left-[8vw] lg:top-[38svh] lg:mx-0 lg:max-w-[300px] lg:text-left lg:text-[18px]"
        >
          {subcopy}
        </motion.p>
      </div>
    </section>
  );
}
