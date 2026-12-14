'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const TICKER_ITEMS = [
  'Planning',
  'Management',
  'Consulting',
  'Analysis',
];

export default function About() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Top line shifts left-to-right; bottom line shifts right-to-left on scroll
  const topTrackX = useTransform(scrollYProgress, [0, 1], ['-18%', '10%']);
  const bottomTrackX = useTransform(scrollYProgress, [0, 1], ['10%', '-22%']);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-[#EFECE6] pt-20 md:pt-28 pb-12 md:pb-16 overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        {/* Top Kicker & Centered Headline */}
        <div className="max-w-[820px] mx-auto text-center">
          <p className="text-[10px] md:text-[11px] font-medium uppercase tracking-[0.22em] text-[#7D7972]">
            MEASURING SUCCESS IN YOUR PROJECTS
          </p>

          <h2 className="mt-4 text-[26px] sm:text-[34px] md:text-[42px] font-medium tracking-[-0.025em] leading-[1.2] text-[#171B19]">
            We are Experts with In-depth Knowledge &amp; Experience in Areas such
            as Management, Finance, Information Technology, Marketing, Human
            Resources, &amp; More
          </h2>
        </div>

        {/* Staggered Editorial Photo & Stats Layout */}
        <div className="mt-14 md:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-start">
          {/* Left Large Image */}
          <div className="lg:col-span-5">
            <div className="aspect-[4/4.3] w-full overflow-hidden bg-[#DDD8CE]">
              <img
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=85"
                alt="Business advisors collaborating on strategy"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* Center-Right Copy, Stats, CTA & Lower Inset Image */}
          <div className="lg:col-span-4 lg:pl-4 flex flex-col justify-between">
            <div>
              <p className="text-[12.5px] md:text-[13px] leading-[1.7] text-[#5F6561] max-w-[310px]">
                These agencies are typically staffed with professionals who have
                specialized knowledge, skills, and experience in specific
                fields, and they offer their expertise to help clients solve
                problems.
              </p>

              {/* Metrics */}
              <div className="mt-7 grid grid-cols-2 gap-6 max-w-[320px]">
                <div>
                  <div className="text-[28px] md:text-[32px] font-medium tracking-[-0.03em] text-[#171B19] leading-none">
                    345+
                  </div>
                  <div className="mt-2 text-[11px] text-[#6E7470]">
                    Successful Cases
                  </div>
                </div>

                <div>
                  <div className="text-[28px] md:text-[32px] font-medium tracking-[-0.03em] text-[#171B19] leading-none">
                    278
                  </div>
                  <div className="mt-2 text-[11px] text-[#6E7470]">
                    Trusted Clients
                  </div>
                </div>
              </div>

              {/* Circular Arrow CTA */}
              <div className="mt-7 flex items-center gap-3.5">
                <a
                  href="#companies"
                  aria-label="More About Company"
                  className="w-10 h-10 rounded-full bg-[#C8A27A] hover:bg-[#163828] text-white flex items-center justify-center transition-colors duration-300 shrink-0"
                >
                  <ArrowRight className="w-4 h-4 stroke-[1.75]" />
                </a>
                <a
                  href="#companies"
                  className="text-[11px] font-medium text-[#2A2F2C] hover:text-[#163828] transition-colors"
                >
                  More About Company
                </a>
              </div>
            </div>

            {/* Smaller Secondary Inset Image */}
            <div className="mt-10 lg:mt-14 lg:ml-14 w-[210px] sm:w-[235px] aspect-[4/3] overflow-hidden bg-[#DDD8CE]">
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=85"
                alt="Team reviewing project documentation"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Far-Right Architectural Frame */}
          <div className="lg:col-span-3 lg:mt-24">
            <div className="aspect-[3/3.6] w-full overflow-hidden bg-[#D5D9D6]">
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85"
                alt="Modern corporate architecture"
                className="w-full h-full object-cover grayscale contrast-110"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll-Driven Dual Ticker Tracks */}
      <div className="mt-16 md:mt-24 select-none space-y-1">
        {/* Upper Track: Moves Left -> Right on Scroll */}
        <motion.div
          style={{ x: topTrackX }}
          className="flex items-center whitespace-nowrap will-change-transform"
        >
          {Array.from({ length: 4 }).map((_, repeatIdx) =>
            TICKER_ITEMS.map((item, idx) => (
              <span
                key={`top-${repeatIdx}-${idx}`}
                className="inline-flex items-center text-[42px] sm:text-[58px] md:text-[72px] font-normal tracking-[-0.03em] leading-[1.05] text-[#CBC7BE]"
              >
                <span>{item}</span>
                <span className="mx-4 md:mx-6 text-[#D5D1C8]">–</span>
              </span>
            ))
          )}
        </motion.div>

        {/* Lower Track: Moves Right -> Left on Scroll in Deep Forest Green */}
        <motion.div
          style={{ x: bottomTrackX }}
          className="flex items-center whitespace-nowrap will-change-transform -ml-24"
        >
          {Array.from({ length: 4 }).map((_, repeatIdx) =>
            TICKER_ITEMS.map((item, idx) => (
              <span
                key={`bot-${repeatIdx}-${idx}`}
                className="inline-flex items-center text-[42px] sm:text-[58px] md:text-[72px] font-normal tracking-[-0.03em] leading-[1.05] text-[#163828]"
              >
                <span>{item}</span>
                <span className="mx-4 md:mx-6 text-[#163828]/70">–</span>
              </span>
            ))
          )}
        </motion.div>
      </div>
    </section>
  );
}