"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function BuildingCloudParallaxSection({
  buildingSrc = "/images/parallax/malson-skyscraper0.png",
  buildingAlt = "MALSON modern glass skyscraper",
  cloudSrc = "/images/parallax/cloud-overlay.png",
  eyebrow = "GLOBAL PRESENCE",
  headline = "Built to Rise Above",
  subcopy = "Risk governance, industrial advisory, and institutional brokerage engineered for scale.",
  topSpacingClass = "pt-28 sm:pt-40 lg:pt-56",
  headerTopPaddingClass = "pt-20 sm:pt-28 lg:pt-36",
}) {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Header drifts subtly and fades gently as you scroll past
  const textY = useTransform(scrollYProgress, [0, 0.55, 1], ["-10px", "0px", "36px"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.2, 0.84, 1], [0.4, 1, 1, 0.35]);

  // Layer 1: High/back clouds drift gently across the 300svh arc
  const backCloudX = useTransform(scrollYProgress, [0, 1], ["-4%", "5%"]);
  const backCloudY = useTransform(scrollYProgress, [0, 1], ["-4%", "8%"]);

  // Layer 2: MALSON building stays hidden at 0 scroll, then climbs through the full arc
  const buildingY = useTransform(scrollYProgress, [0, 0.22, 0.72, 1], ["78%", "34%", "4%", "-6%"]);
  const buildingOpacity = useTransform(scrollYProgress, [0, 0.16, 0.38, 1], [0, 0, 1, 1]);
  const buildingScale = useTransform(scrollYProgress, [0, 0.75, 1], [0.94, 1.06, 1.12]);

  // Layer 3: Mid-foreground cloud band crosses the lower/mid facade and parts open
  const midLeftX = useTransform(scrollYProgress, [0, 1], ["-4%", "-34%"]);
  const midRightX = useTransform(scrollYProgress, [0, 1], ["4%", "34%"]);
  const midCloudY = useTransform(scrollYProgress, [0, 1], ["14%", "-12%"]);

  return (
    <section
      ref={containerRef}
      className={`relative h-[300svh] w-full bg-white text-[#233352] ${topSpacingClass}`}
    >
      {/* Sticky 100svh Viewport */}
      <div className="sticky top-0 flex h-[100svh] w-full flex-col overflow-hidden bg-gradient-to-b from-[#c4d9ee] via-[#e3ecf5] to-[#f4f2ee]">
        {/* Soft atmospheric sky glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_55%_at_50%_68%,rgba(255,255,255,0.9),transparent_72%)]"
        />

        {/* Layer 1: Back Clouds (behind building) */}
        <motion.div
          style={{ x: backCloudX, y: backCloudY }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[-8%] top-[14%] z-0 flex justify-center opacity-45 [mask-image:linear-gradient(to_bottom,transparent,black_22%,black_78%,transparent)]"
        >
          <img
            src={cloudSrc}
            alt=""
            className="w-[118%] max-w-[1800px] object-contain select-none"
          />
        </motion.div>

        {/* Layer 2: Header (extra top breathing room below fixed navbars) */}
        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          className={`relative z-10 mx-auto max-w-[1200px] px-6 sm:px-10 text-center ${headerTopPaddingClass}`}
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#ff6a3d]">
            {eyebrow}
          </p>
          <h2 className="mt-2 text-[36px] sm:text-[52px] lg:text-[62px] font-medium leading-[1.03] tracking-[-0.03em] text-[#233352]">
            {headline}
          </h2>
          <p className="mx-auto mt-2 max-w-[520px] text-[13px] sm:text-[15px] leading-[1.55] text-[#3f4f68]">
            {subcopy}
          </p>
        </motion.div>

        {/* Layer 3: Full-scale MALSON Building (hidden until scroll begins) */}
        <motion.div
          style={{ y: buildingY, opacity: buildingOpacity, scale: buildingScale }}
          className="pointer-events-none absolute inset-x-0 bottom-[-4%] z-20 flex w-full items-end justify-center origin-bottom"
        >
          <img
            src={buildingSrc}
            alt={buildingAlt}
            className="h-[78svh] sm:h-[86svh] lg:h-[94svh] w-auto max-w-none object-contain object-bottom drop-shadow-[0_24px_60px_rgba(35,51,82,0.2)] select-none"
          />
        </motion.div>

        {/* Layer 4: Foreground Cloud Sandwich (crosses lower/mid wings, parts outward) */}
        <motion.div
          style={{ y: midCloudY }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[0%] z-30 flex items-end justify-between"
        >
          <motion.img
            src={cloudSrc}
            alt=""
            style={{ x: midLeftX }}
            className="w-[60%] max-w-[900px] object-contain opacity-90 select-none [mask-image:linear-gradient(to_top,transparent,black_22%,black_82%,transparent)]"
          />
          <motion.img
            src={cloudSrc}
            alt=""
            style={{ x: midRightX }}
            className="w-[60%] max-w-[900px] object-contain opacity-90 select-none [mask-image:linear-gradient(to_top,transparent,black_22%,black_82%,transparent)]"
          />
        </motion.div>

        {/* Soft white ground haze melting into the next section */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-40 h-20 bg-gradient-to-t from-white via-white/65 to-transparent"
        />
      </div>
    </section>
  );
}