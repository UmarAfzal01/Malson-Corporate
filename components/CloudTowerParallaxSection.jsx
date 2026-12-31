"use client";

import { useRef, useSyncExternalStore } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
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
 * Words fly out of the distance and past the camera as the page scrolls.
 * All start at the exact centre of the screen; `x` and `y` are the direction they
 * spread in (vw and svh), and `range` is the stretch of scroll progress each trip takes.
 */
const FLY_WORDS = [
  { text: "Governance", x: 23, y: -12, range: [0.1, 0.5] },
  { text: "Trust", x: -23, y: -6, range: [0.27, 0.65] },
  { text: "Resilience", x: 24, y: 3, range: [0.43, 0.82] },
];

// Distance from the camera: 1 is normal size, 4 is a quarter, 0.3 is over triple.
const FAR = 4;
const NEAR = 0.3;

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

function FlyWord({ word, progress }) {
  // Dividing by the same factor each step makes the approach feel steady.
  const depth = useTransform(progress, (p) => {
    const [start, end] = word.range;
    const t = Math.min(Math.max((p - start) / (end - start), 0), 1);
    return FAR * (NEAR / FAR) ** t;
  });

  // Perspective: the closer the word, the bigger and further from the centre.
  // Subtracting the starting distance puts every word dead centre at first.
  const transform = useTransform(depth, (d) => {
    const spread = 1 / d - 1 / FAR;
    const side = word.x < 0 ? -1 : 1;
    return `translate(-50%, -50%) translate(calc(${side} * max(${Math.abs(word.x)}vw, 14svh) * ${spread}), ${word.y * spread}svh) scale(${NEAR / d})`;
  });
  const opacity = useTransform(depth, [NEAR, 0.55, 2.4, FAR], [0, 0.9, 0.8, 0]);

  return (
    <motion.span
      aria-hidden="true"
      style={{
        transform,
        opacity,
        // Drawn at its largest and scaled down, so it stays sharp up close.
        fontSize: `calc(max(3.4vw, 20px) / ${NEAR})`,
      }}
      className="pointer-events-none absolute left-1/2 top-1/2 z-[4] whitespace-nowrap font-medium leading-none tracking-[-0.03em] text-[#0b4f9e] select-none"
    >
      {word.text}
    </motion.span>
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
  // Glides after the scroll position, which evens out jumpy wheel and touch steps.
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 24,
    mass: 0.6,
    restDelta: 0.0005,
  });
  const progress = reducedMotion ? finished : smoothProgress;

  // The headline clears out before the spire reaches it.
  const headlineY = useTransform(progress, [0, 0.3], ["0svh", "-14svh"]);
  const headlineOpacity = useTransform(progress, [0.08, 0.28], [1, 0]);

  // The tower starts hidden behind the front clouds and climbs out of them.
  const towerY = useTransform(progress, [0, 0.75], ["60%", "0%"]);
  // Keeps its lower floors from peeking out under the clouds at the start.
  const towerOpacity = useTransform(progress, [0.04, 0.14], [0, 1]);

  const captionY = useTransform(progress, [0.7, 0.88], ["4svh", "0svh"]);
  const captionOpacity = useTransform(progress, [0.7, 0.88], [0, 1]);

  return (
    <section
      ref={sectionRef}
      className="relative h-[380svh] w-full text-[#233352] motion-reduce:h-svh"
    >
      <div className="sticky top-0 h-svh w-full overflow-hidden bg-gradient-to-b from-[#79aedd] via-[#b9d6ee] to-[#eef5fb]">
        <div aria-hidden="true" className="absolute inset-0">
          {BACK_CLOUDS.map((cloud, i) => (
            <Cloud key={i} index={i} cloud={cloud} progress={progress} />
          ))}
        </div>

        {FLY_WORDS.map((word) => (
          <FlyWord key={word.text} word={word} progress={progress} />
        ))}

        <motion.div
          style={{ y: headlineY, opacity: headlineOpacity }}
          className="absolute inset-x-0 top-[19svh] z-[1] px-6 text-center"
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
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] flex justify-center will-change-transform"
        >
          <img
            src={towerSrc}
            alt={towerAlt}
            draggable={false}
            className="h-[88svh] w-auto max-w-none select-none"
          />
        </motion.div>

        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[3]">
          {FRONT_CLOUDS.map((cloud, i) => (
            <Cloud key={i} index={i} cloud={cloud} progress={progress} />
          ))}
        </div>

        {/* Mist: melts into the white section below, and backs the caption on phones */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-[24svh] bg-gradient-to-t from-white via-white/85 to-transparent lg:h-[10svh] lg:via-white/50"
        />

        <motion.p
          style={{ y: captionY, opacity: captionOpacity }}
          className="absolute inset-x-6 bottom-[5svh] z-[5] mx-auto max-w-[340px] text-center text-[14px] font-medium leading-[1.55] lg:inset-x-auto lg:bottom-auto lg:left-[8vw] lg:top-[38svh] lg:mx-0 lg:max-w-[300px] lg:text-left lg:text-[18px]"
        >
          {subcopy}
        </motion.p>
      </div>
    </section>
  );
}
