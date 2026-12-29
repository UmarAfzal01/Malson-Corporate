"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const DEFAULT_ROWS = [
  {
    id: "row-1",
    pattern: ["stat", "image", "stat", "image"], // content - image - content - image
    intervalMs: 4200,
    pairs: [
      {
        id: "cases",
        stat: {
          eyebrow: "CASES",
          value: "200+",
          description:
            "Successfully resolved over 200 cases, demonstrating our expertise and effectiveness.",
          tone: "navy",
        },
        image: {
          src: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=85",
          alt: "Executive leader in manufacturing operations",
          objectPosition: "object-top",
        },
      },
      {
        id: "clients",
        stat: {
          eyebrow: "CLIENTS",
          value: "100+",
          description:
            "Served the needs of 100+ clients, providing personalized solutions and dedicated support.",
          tone: "navy",
        },
        image: {
          src: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1200&q=85",
          alt: "Industrial director reviewing strategy",
          objectPosition: "object-top",
        },
      },
      {
        id: "throughput",
        stat: {
          eyebrow: "THROUGHPUT",
          value: "99.4%",
          description:
            "Automated line availability maintained across multi-shift industrial deployments.",
          tone: "navy",
        },
        image: {
          src: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=85",
          alt: "Engineer inspecting precision hardware",
          objectPosition: "object-center",
        },
      },
      {
        id: "retention",
        stat: {
          eyebrow: "RETENTION",
          value: "96%",
          description:
            "Long-term enterprise partners renewing annual governance and plant programs.",
          tone: "navy",
        },
        image: {
          src: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=1200&q=85",
          alt: "Operations lead in glass-walled office",
          objectPosition: "object-top",
        },
      },
    ],
  },
  {
    id: "row-2",
    pattern: ["image", "stat", "image", "stat"], // image - content - image - content
    intervalMs: 4800,
    pairs: [
      {
        id: "commitment",
        stat: {
          eyebrow: "COMMITMENT",
          value: "110%",
          description:
            "Our team is dedicated to going above and beyond, ensuring 110% commitment to every client and their unique needs.",
          tone: "stone",
        },
        image: {
          src: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85",
          alt: "Engineering and leadership team collaborating",
          objectPosition: "object-center",
        },
      },
      {
        id: "results",
        stat: {
          eyebrow: "RESULTS",
          value: "100%",
          description:
            "With a focus on excellence, we consistently deliver 100% results, providing peace of mind and successful outcomes.",
          tone: "stone",
        },
        image: {
          src: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1200&q=85",
          alt: "Operations specialist in formal attire",
          objectPosition: "object-top",
        },
      },
      {
        id: "audits",
        stat: {
          eyebrow: "AUDITS",
          value: "40+",
          description:
            "ISO, safety, and compliance readiness reviews completed without critical findings.",
          tone: "stone",
        },
        image: {
          src: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=85",
          alt: "Advisory briefing with plant leadership",
          objectPosition: "object-[50%_22%]",
        },
      },
      {
        id: "uptime",
        stat: {
          eyebrow: "UPTIME",
          value: "24/7",
          description:
            "Continuous advisory coverage for mission-critical production and risk desks.",
          tone: "stone",
        },
        image: {
          src: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=85",
          alt: "Cross-functional review session",
          objectPosition: "object-top",
        },
      },
    ],
  },
];

const TONE_STYLES = {
  navy: {
    card: "bg-[#233352] text-white",
    eyebrow: "text-[#c8cfd9]",
    copy: "text-[#d5dae2]",
    rule: "bg-[#ff6a3d]",
  },
  stone: {
    card: "bg-[#dcd5c9] text-[#1e232b]",
    eyebrow: "text-[#5b5852]",
    copy: "text-[#3d4148]",
    rule: "bg-[#233352]",
  },
};

function StatCube({ stat }) {
  const tone = TONE_STYLES[stat.tone] || TONE_STYLES.navy;

  return (
    <div
      className={`flex h-full w-full flex-col justify-between p-7 sm:p-9 lg:p-10 ${tone.card}`}
    >
      <div className="flex items-center justify-between border-b border-current/15 pb-4">
        <span
          className={`text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] ${tone.eyebrow}`}
        >
          {stat.eyebrow}
        </span>
        <span aria-hidden="true" className={`h-[2px] w-5 ${tone.rule}`} />
      </div>

      <div>
        <p className="text-[44px] sm:text-[52px] xl:text-[60px] font-light leading-none tracking-[-0.03em] tabular-nums">
          {stat.value}
        </p>
        <p
          className={`mt-4 max-w-[260px] text-[12px] sm:text-[13px] leading-[1.58] ${tone.copy}`}
        >
          {stat.description}
        </p>
      </div>
    </div>
  );
}

function ImageCube({ image }) {
  return (
    <div className="group relative h-full w-full overflow-hidden bg-[#233352]">
      <img
        src={image.src}
        alt={image.alt}
        className={`h-full w-full object-cover ${
          image.objectPosition || "object-center"
        } transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
      />
      <div className="pointer-events-none absolute inset-0 bg-[#233352]/10 mix-blend-multiply" />
    </div>
  );
}

function reflectKind(kind) {
  return kind === "stat" ? "image" : "stat";
}

function CheckerboardRow({ row, paused }) {
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduced) return;
    }

    const timer = window.setInterval(() => {
      if (pausedRef.current) return;
      setCycle((c) => c + 1);
    }, row.intervalMs || 4200);

    return () => window.clearInterval(timer);
  }, [row.intervalMs]);

  const isReflected = cycle % 2 === 1;
  const pairOffset = Math.floor(cycle / 2) * 4;
  const pairs = row.pairs;

  const cubes = row.pattern.map((baseKind, colIdx) => {
    const kind = isReflected ? reflectKind(baseKind) : baseKind;
    const pair = pairs[(colIdx + pairOffset) % pairs.length];

    return {
      colIdx,
      kind,
      data: kind === "stat" ? pair.stat : pair.image,
      key: `${row.id}-col-${colIdx}-cycle-${cycle}-${kind}-${pair.id}`,
    };
  });

  return (
    <div className="grid w-full grid-cols-1 bg-white sm:grid-cols-2 lg:grid-cols-4">
      {cubes.map((cube) => (
        <div
          key={cube.colIdx}
          className="relative aspect-[4/3] lg:aspect-square w-full overflow-hidden bg-white"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={cube.key}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full"
            >
              {cube.kind === "stat" ? (
                <StatCube stat={cube.data} />
              ) : (
                <ImageCube image={cube.data} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

export default function AboutCheckerboardSection({
  eyebrow = "ABOUT",
  headingLines = ["Leading with", "Passion & Purpose."],
  subcopy = "Experience our passion for service and dedication to purpose as we lead with integrity and excellence in everything we do.",
  rows = DEFAULT_ROWS,
  pauseOnHover = true,
}) {
  const [paused, setPaused] = useState(false);

  return (
    <section
      id="about"
      onMouseEnter={() => pauseOnHover && setPaused(true)}
      onMouseLeave={() => pauseOnHover && setPaused(false)}
      className="w-full overflow-hidden bg-white text-[#1e232b]"
    >
      {/* Top Editorial Header */}
      <div className="mx-auto max-w-[1360px] px-6 pt-16 pb-12 sm:px-10 sm:pt-24 sm:pb-16">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ff6a3d]">
          {eyebrow}
        </p>

        <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="text-[40px] sm:text-[56px] lg:text-[64px] font-medium leading-[1.05] tracking-[-0.03em] text-[#1e232b]"
          >
            {headingLines.map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
            className="max-w-[340px] text-[13px] sm:text-[14px] leading-[1.6] text-[#5b5852]"
          >
            {subcopy}
          </motion.p>
        </div>
      </div>

      {/* Infinite Reflected Checkerboard Rows */}
      <div className="flex w-full flex-col bg-white">
        {rows.map((row) => (
          <CheckerboardRow key={row.id} row={row} paused={paused} />
        ))}
      </div>
    </section>
  );
}