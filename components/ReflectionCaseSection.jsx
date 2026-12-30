"use client";

import { useEffect, useRef } from "react";
import { animate, motion, useInView } from "framer-motion";
import StretchCurtainOverlay from "@/components/StretchCurtainOverlay";

const DEFAULT_METRICS = [
  {
    label: "Clients Served",
    value: "2000+",
    caption: "Average time an employee spends multitasking digitally",
  },
  {
    label: "Policy Renewal Rate",
    value: "92%",
    caption: "Of test participants reported improved focus within 2 weeks",
  },
];

function AnimatedCounter({ value }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });

  const match = String(value).match(/^(\d+(?:\.\d+)?)(.*)$/);
  const numericTarget = match ? parseFloat(match[1]) : 0;
  const suffix = match ? match[2] : "";
  const hasDecimal = match ? match[1].includes(".") : false;

  useEffect(() => {
    const node = ref.current;
    if (!node || !isInView || !match) return;

    const controls = animate(0, numericTarget, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        node.textContent = hasDecimal
          ? `${latest.toFixed(1)}${suffix}`
          : `${Math.round(latest)}${suffix}`;
      },
    });

    return () => controls.stop();
  }, [isInView, numericTarget, suffix, hasDecimal, match]);

  return (
    <span ref={ref}>
      {match ? `0${suffix}` : value}
    </span>
  );
}

export default function ReflectionCaseSection({
  imageSrc = "/images/hero/hero-banner.jpeg",
  imageAlt = "Automated manufacturing facility with subtle white curtain reflection",
  titleLines = ["Experiences.", "You Can Trust"],
  description = "Established in 2003, Malson International Services Co., Ltd. provides comprehensive risk management and insurance brokerage services across life and general insurance.",
  metrics = DEFAULT_METRICS,
  mode = "white", // "white" | "color"
  opacity = 0.14,
  speed = 1,
}) {
  return (
    <section className="flex w-full flex-col overflow-hidden bg-[#f4f3f1] text-[#1c1c20]">
      {/* Fixed Image Banner Height (unchanged) */}
      <div className="group relative h-[34svh] sm:h-[38svh] w-full shrink-0 overflow-hidden bg-[#1c1c20]">
        <img
          src={imageSrc}
          alt={imageAlt}
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
        />

        <StretchCurtainOverlay
          mode={mode}
          opacity={opacity}
          speed={speed}
        />
      </div>

      {/* Editorial Content Section (taller height only here) */}
  {/* Editorial Content Section (slightly reduced height) */}
      <div className="mx-auto flex w-full max-w-[1280px] flex-col justify-center min-h-[360px] sm:min-h-[400px] lg:min-h-[440px] px-6 py-12 sm:px-[44px] sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5 }}
              className="text-[32px] sm:text-[44px] lg:text-[52px] font-medium leading-[1.05] tracking-tight text-[#1f2124]"
            >
              {titleLines.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </motion.h2>
          </div>

          <div className="md:col-span-7 md:pt-1">
            <p className="max-w-[560px] text-[13px] sm:text-[14px] lg:text-[15px] leading-[1.6] text-[#4b5058]">
              {description}
            </p>
          </div>
        </div>

        {/* Metrics Row */}
        <div className="mt-8 sm:mt-11 grid grid-cols-2 gap-6 sm:grid-cols-3 sm:gap-10 md:pl-[41.666%]">
          {metrics.map((item) => (
            <div key={item.label}>
              <p className="text-[11px] sm:text-[12px] font-medium text-[#8a8f98]">
                {item.label}
              </p>
              <p className="mt-2 text-[34px] sm:text-[46px] lg:text-[52px] font-normal leading-none tracking-tight text-[#1f2124] tabular-nums">
                <AnimatedCounter value={item.value} />
              </p>
              <p className="mt-2 max-w-[200px] text-[11px] leading-[1.4] text-[#5c626b]">
                {item.caption}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}