'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

const SOLUTIONS = [
  {
    id: 'business-innovations',
    title: 'Business Innovations',
    percent: '40%',
    share: 0.4,
    dotColor: 'var(--brand-accent)',
    arcColor: 'var(--brand-accent)',
    cornerClass: 'top-[16%] right-[1%] sm:right-[2%] text-left',
    dotStyle: { top: '21.5%', right: '17.2%' },
    description:
      'Strategic enterprise modernization, new operating models, and high-leverage growth initiatives tailored to your organization.',
  },
  {
    id: 'collaborative-approach',
    title: 'Collaborative Approach',
    percent: '35%',
    share: 0.35,
    dotColor: 'var(--brand-primary)',
    arcColor: 'var(--brand-primary)',
    cornerClass: 'bottom-[15%] right-[1%] sm:right-[2%] text-left',
    dotStyle: { bottom: '21.5%', right: '17.2%' },
    description:
      'Close alignment with leadership and department heads so every rollout stays practical, transparent, and grounded in real workflows.',
  },
  {
    id: 'technology-integration',
    title: 'Technology Integration',
    percent: '25%',
    share: 0.25,
    dotColor: 'var(--brand-accent-hover)',
    arcColor: 'var(--brand-accent-hover)',
    cornerClass: 'bottom-[15%] left-[1%] sm:left-[2%] text-right',
    dotStyle: { bottom: '21.5%', left: '17.2%' },
    description:
      'Our consultants bring a wealth of industry-specific knowledge and experience to the table. We understand the unique challenges your business faces and tailor our solutions accordingly.',
  },
  {
    id: 'custom-solutions',
    title: 'Custom Solutions',
    percent: '10%',
    share: 0.1,
    dotColor: 'var(--border-color)',
    arcColor: 'var(--border-color)',
    cornerClass: 'top-[16%] left-[1%] sm:left-[2%] text-right',
    dotStyle: { top: '21.5%', left: '17.2%' },
    description:
      'Bespoke systems, specialized procurement structures, and dedicated engineering where off-the-shelf playbooks fall short.',
  },
];

const STATS = [
  {
    id: 'experience',
    target: 10,
    suffix: '',
    labelTop: 'Years of',
    labelBottom: 'Experience',
  },
  {
    id: 'professionals',
    target: 18,
    suffix: '',
    labelTop: 'Skilled',
    labelBottom: 'Professionals',
  },
  {
    id: 'conferences',
    target: 32,
    suffix: '',
    labelTop: 'Visited',
    labelBottom: 'Conferences',
  },
  {
    id: 'projects',
    target: 1,
    suffix: 'K',
    labelTop: 'Projects',
    labelBottom: 'Worldwide',
  },
];

function AnimatedStatNumber({ target, suffix, shouldStart }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!shouldStart) return;

    let frameId;
    const duration = 1100;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * target));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [shouldStart, target]);

  return (
    <span className="text-[64px] sm:text-[82px] md:text-[96px] lg:text-[110px] font-medium leading-none tracking-[-0.04em] text-line select-none">
      {displayValue}
      {suffix}
    </span>
  );
}

export default function SolutionsDonutAndStats() {
  const [activeId, setActiveId] = useState('technology-integration');
  const sectionRef = useRef(null);
  const statsRef = useRef(null);

  const isSectionInView = useInView(sectionRef, {
    once: true,
    amount: 0.2,
  });
  const areStatsInView = useInView(statsRef, {
    once: true,
    amount: 0.3,
  });

  const cx = 210;
  const cy = 210;
  const radius = 112;
  const circumference = 2 * Math.PI * radius;

  let cumulativeShare = 0;
  const segments = SOLUTIONS.map((item) => {
    const startShare = cumulativeShare;
    const lengthShare = item.share;
    cumulativeShare += lengthShare;

    const dashLength = lengthShare * circumference;
    const dashOffset = -startShare * circumference;

    return {
      ...item,
      dashLength,
      dashOffset,
    };
  });

  return (
    <section
      ref={sectionRef}
      id="solutions"
      className="relative bg-white pt-10 pb-16 md:pb-22 overflow-x-clip"
    >
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-12">
        {/* Main Two-Column Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8 xl:gap-12">
          {/* Left Column: Medium-Large Donut + Outer Ring + 4 Corner Callouts */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={isSectionInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative mx-auto w-full max-w-[420px] sm:max-w-[500px] lg:max-w-[540px] aspect-square flex items-center justify-center"
          >
            {/* Outer Orbit Ring */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={isSectionInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="w-[74%] h-[74%] rounded-full border border-line flex items-center justify-center relative"
            >
              {/* Segmented Donut Chart */}
              <svg
                viewBox="0 0 420 420"
                className="w-[76%] h-[76%] -rotate-90 overflow-visible"
                aria-label="Solution allocation donut chart"
              >
                {segments.map((seg, index) => {
                  const isSelected = seg.id === activeId;
                  return (
                    <motion.circle
                      key={seg.id}
                      cx={cx}
                      cy={cy}
                      r={radius}
                      fill="none"
                      stroke={seg.arcColor}
                      strokeWidth={isSelected ? 60 : 54}
                      strokeDasharray={`${seg.dashLength} ${circumference}`}
                      strokeDashoffset={seg.dashOffset}
                      initial={{ strokeDasharray: `0 ${circumference}`, opacity: 0.45 }}
                      animate={
                        isSectionInView
                          ? {
                              strokeDasharray: `${seg.dashLength} ${circumference}`,
                              opacity: isSelected ? 1 : 0.9,
                            }
                          : {}
                      }
                      transition={{
                        duration: 0.9,
                        delay: 0.15 + index * 0.1,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      onClick={() => setActiveId(seg.id)}
                      className="cursor-pointer transition-[stroke-width,opacity] duration-300"
                    />
                  );
                })}
              </svg>
            </motion.div>

            {/* Colored Dots Along the Outer Orbit Ring */}
            {SOLUTIONS.map((item, idx) => {
              const isSelected = item.id === activeId;
              return (
                <motion.button
                  key={`dot-${item.id}`}
                  type="button"
                  aria-label={`Highlight ${item.title}`}
                  onClick={() => setActiveId(item.id)}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={isSectionInView ? { opacity: 1, scale: isSelected ? 1.2 : 1 } : {}}
                  transition={{ duration: 0.45, delay: 0.3 + idx * 0.08 }}
                  style={item.dotStyle}
                  className="hidden sm:flex items-center justify-center absolute z-20 w-3.5 h-3.5 rounded-full cursor-pointer transition-transform duration-300"
                >
                  <span
                    style={{ backgroundColor: item.dotColor }}
                    className="w-2.5 h-2.5 rounded-full block ring-4 ring-white"
                  />
                </motion.button>
              );
            })}

            {/* 4 Corner Percentage Callouts */}
            {SOLUTIONS.map((item, idx) => {
              const isSelected = item.id === activeId;
              const lines = item.title.split(' ');
              return (
                <motion.button
                  key={`callout-${item.id}`}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  initial={{ opacity: 0, y: 10 }}
                  animate={isSectionInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.25 + idx * 0.08 }}
                  className={`absolute z-20 ${item.cornerClass} cursor-pointer group`}
                >
                  <div
                    className={`text-[22px] sm:text-[26px] md:text-[30px] font-medium leading-none tracking-[-0.03em] transition-colors duration-300 ${
                      isSelected ? 'text-brand-accent' : 'text-heading'
                    }`}
                  >
                    {item.percent}
                  </div>
                  <div className="mt-1 text-[11.5px] sm:text-[13px] leading-[1.25] font-normal text-heading group-hover:text-brand-accent transition-colors">
                    {lines.map((word, wIdx) => (
                      <span key={wIdx} className="block">
                        {word}
                      </span>
                    ))}
                  </div>
                </motion.button>
              );
            })}
          </motion.div>

          {/* Right Column: Kicker, Headline, and Interactive Accordion Stack */}
          <div className="lg:col-span-6 lg:pl-4 xl:pl-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isSectionInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-brand-accent">
                WHY CHOOSE US
              </p>
              <h2 className="mt-2.5 text-[32px] sm:text-[40px] md:text-[46px] font-medium tracking-[-0.03em] leading-[1.1] text-heading max-w-[480px]">
                We are Tailor Our <br />
                Solutions Accordingly
              </h2>
            </motion.div>

            {/* Solution Rows */}
            <div className="mt-8 sm:mt-9 space-y-4 sm:space-y-5">
              {SOLUTIONS.map((item, idx) => {
                const isOpen = item.id === activeId;
                const isAboveActive =
                  SOLUTIONS.findIndex((s) => s.id === activeId) > idx;

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={isSectionInView ? { opacity: 1, y: 0 } : {}}
                    transition={{
                      duration: 0.5,
                      delay: 0.18 + idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveId(item.id)}
                      onMouseEnter={() => setActiveId(item.id)}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <span
                        className={`text-[19px] sm:text-[22px] md:text-[24px] font-normal tracking-[-0.02em] leading-[1.25] transition-colors duration-300 ${
                          isOpen
                            ? 'text-heading font-medium'
                            : 'text-body group-hover:text-heading'
                        }`}
                      >
                        {item.title}
                      </span>

                      <span
                        className={`shrink-0 transition-transform duration-300 ${
                          isOpen
                            ? 'text-heading'
                            : 'text-body group-hover:text-heading'
                        }`}
                      >
                        {isOpen ? (
                          <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.75]" />
                        ) : isAboveActive ? (
                          <ArrowDownRight className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.5]" />
                        ) : (
                          <ArrowDownRight className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.5]" />
                        )}
                      </span>
                    </button>

                    {/* Smooth Accordion Body Reveal */}
                    <div
                      className={`grid transition-[grid-template-rows] duration-400 ease-out ${
                        isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p
                          className={`pt-2.5 pr-4 text-[13px] sm:text-[14px] leading-[1.65] max-w-[470px] transition-opacity duration-300 ${
                            isOpen ? 'text-heading opacity-100' : 'opacity-0'
                          }`}
                        >
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Stats Row */}
        <div
          ref={statsRef}
          className="mt-14 sm:mt-16 md:mt-20 pt-2 grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-6 sm:gap-x-8"
        >
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 18 }}
              animate={areStatsInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: idx * 0.09,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative flex items-center justify-center sm:justify-start"
            >
              <AnimatedStatNumber
                target={stat.target}
                suffix={stat.suffix}
                shouldStart={areStatsInView}
              />

              <div className="ml-[-14px] sm:ml-[-20px] md:ml-[-24px] relative z-10 text-[12px] sm:text-[13.5px] md:text-[14px] font-medium leading-[1.25] text-heading">
                <span className="block">{stat.labelTop}</span>
                <span className="block">{stat.labelBottom}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}