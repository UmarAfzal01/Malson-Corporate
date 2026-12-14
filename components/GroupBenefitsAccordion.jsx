'use client';

import { useState, useRef } from 'react';
import { ArrowRight, ArrowUp } from 'lucide-react';

const BENEFIT_CARDS = [
  {
    id: '01',
    title: 'Research',
    description:
      'AI, or artificial intelligence, refers to the simulation of human intelligence in machines that are programmed.',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1800&q=85',
    href: '#companies',
  },
  {
    id: '02',
    title: 'Maqsood Brothers',
    description:
      'Large-scale government supply, institutional procurement, and dependable national distribution infrastructure.',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=85',
    href: '#companies',
  },
  {
    id: '03',
    title: 'FM Enterprises',
    description:
      'Turnkey engineering execution, industrial systems integration, and structured project delivery.',
    image:
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1800&q=85',
    href: '#companies',
  },
  {
    id: '04',
    title: 'Advisory & Strategy',
    description:
      'Executive governance, financial structuring, and cross-sector growth planning for enterprise clients.',
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1800&q=85',
    href: '#advisory',
  },
  {
    id: '05',
    title: 'Global Trade & Steel',
    description:
      'Cross-border sourcing, industrial HVAC & steel supply chains, and regional logistics coordination.',
    image:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1800&q=85',
    href: '#sectors',
  },
];

export default function GroupBenefitsAccordion() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState('right'); // 'left' | 'right'
  const prevIndexRef = useRef(0);

  const handleSelect = (idx) => {
    if (idx !== prevIndexRef.current) {
      setDirection(idx > prevIndexRef.current ? 'right' : 'left');
      prevIndexRef.current = idx;
    }
    setActiveIndex(idx);
  };

  return (
    <section
      id="companies"
      className="relative bg-white pt-24 md:pt-32 pb-16 md:pb-20 overflow-x-clip"
    >
      {/* Right ~70% Track (Left ~30% Open on Desktop) */}
      <div className="w-full lg:w-[70vw] lg:ml-auto pr-0">
        {/* Header Row Above Accordion */}
        <div className="px-6 lg:px-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#78807C]">
              OUR BENEFITS
            </p>
            <h2 className="mt-3 text-[36px] sm:text-[46px] md:text-[54px] font-medium tracking-[-0.03em] leading-[1.08] text-[#171B19] max-w-[600px]">
              Empowering Your Vision, <br />
              Every Step of the Way
            </h2>
          </div>

          <a
            href="#about"
            className="inline-flex items-center gap-3.5 group self-start sm:self-auto lg:pr-8"
          >
            <span className="w-11 h-11 rounded-full border border-[#171B19]/20 group-hover:bg-[#163828] group-hover:border-[#163828] group-hover:text-white text-[#171B19] flex items-center justify-center transition-all duration-300">
              <ArrowRight className="w-4 h-4 stroke-[1.75]" />
            </span>
            <span className="text-[12px] font-medium text-[#232825] group-hover:text-[#163828] transition-colors">
              More About Company
            </span>
          </a>
        </div>

        {/* Flush-Right Expanding 5-Card Accordion Track */}
        <div className="mt-10 md:mt-12 pl-6 lg:pl-8 pr-0 flex flex-col lg:flex-row gap-1.5 h-auto lg:h-[520px] xl:h-[580px]">
          {BENEFIT_CARDS.map((card, idx) => {
            const isActive = activeIndex === idx;
            const isBeforeActive = idx < activeIndex;

            // Directional nudge on the number based on selection direction & relative position
            const numberTransform = isActive
              ? direction === 'right'
                ? 'translate-x-1 -rotate-3'
                : '-translate-x-1 rotate-3'
              : isBeforeActive
              ? 'translate-x-0 rotate-0'
              : 'translate-x-0 rotate-0';

            return (
              <div
                key={card.id}
                onClick={() => handleSelect(idx)}
                onMouseEnter={() => handleSelect(idx)}
                style={{
                  transition: 'flex 650ms cubic-bezier(0.25, 1, 0.5, 1)',
                  willChange: 'flex',
                }}
                className={`relative overflow-hidden cursor-pointer select-none min-h-[300px] lg:min-h-0 ${
                  isActive
                    ? 'lg:flex-[3.6]'
                    : 'lg:flex-[0.68] hover:lg:flex-[0.85]'
                }`}
              >
                {/* Unstretched Photo Frame */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover object-center min-w-[700px] sm:min-w-[860px] min-h-[520px] xl:min-h-[580px]"
                  />
                </div>

                {/* Bottom Gradient Scrim */}
                <div
                  style={{
                    transition: 'opacity 500ms cubic-bezier(0.25, 1, 0.5, 1)',
                  }}
                  className={`absolute inset-0 pointer-events-none ${
                    isActive
                      ? 'bg-gradient-to-t from-black/75 via-black/25 to-transparent opacity-100'
                      : 'bg-gradient-to-t from-black/55 via-black/15 to-transparent opacity-90'
                  }`}
                />

                {/* Active Card Bottom-Left Copy & Pill Button */}
                <div
                  style={{
                    transition:
                      'opacity 450ms cubic-bezier(0.25, 1, 0.5, 1), transform 550ms cubic-bezier(0.25, 1, 0.5, 1)',
                  }}
                  className={`relative z-10 h-full p-7 sm:p-9 pr-24 flex flex-col justify-end ${
                    isActive
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-3 pointer-events-none lg:hidden'
                  }`}
                >
                  <div className="max-w-[430px]">
                    <h3 className="text-[24px] sm:text-[28px] font-medium tracking-[-0.02em] text-white leading-tight">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-[13px] sm:text-[14px] leading-[1.6] text-white/90">
                      {card.description}
                    </p>
                    <a
                      href={card.href}
                      onClick={(e) => e.stopPropagation()}
                      className="mt-5 inline-flex items-center justify-center rounded-full border border-white/75 bg-black/20 px-4 py-1.5 text-[11px] font-normal text-white hover:bg-white hover:text-[#171B19] transition-colors"
                    >
                      Read More
                    </a>
                  </div>
                </div>

                {/* Upright-Vertical Number (01 - 05) with Directional Motion */}
                <div
                  aria-hidden="true"
                  style={{
                    transition: 'all 550ms cubic-bezier(0.25, 1, 0.5, 1)',
                    willChange: 'transform, right, bottom, font-size',
                  }}
                  className={`pointer-events-none absolute z-10 bottom-6 text-white font-normal tracking-[0.02em] leading-none [writing-mode:vertical-rl] ${numberTransform} ${
                    isActive
                      ? 'right-5 text-[52px] sm:text-[64px] opacity-95'
                      : 'right-2 sm:right-3 text-[44px] sm:text-[54px] opacity-95'
                  }`}
                >
                  {card.id}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Partner / Subsidiary Mark Strip */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <div className="mt-16 md:mt-20 pt-4 flex flex-wrap items-center justify-between gap-8 text-[#9EA4A0]">
          {/* Mark 1 */}
          <div className="flex items-center gap-1.5 opacity-80 hover:opacity-100 transition-opacity">
            <span className="text-[18px] font-bold tracking-tighter">///</span>
          </div>

          {/* Mark 2: ZIKZAG */}
          <div className="text-[11px] md:text-[12px] font-semibold tracking-[0.28em] uppercase opacity-80 hover:opacity-100 transition-opacity">
            ZIKZAG
          </div>

          {/* Mark 3: Isometric Cube */}
          <div className="opacity-80 hover:opacity-100 transition-opacity">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2.5L20.5 7.2V16.8L12 21.5L3.5 16.8V7.2L12 2.5Z"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M12 21.5V12M12 12L20.5 7.2M12 12L3.5 7.2"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
          </div>

          {/* Mark 4: Monogram */}
          <div className="grid grid-cols-2 gap-x-1.5 gap-y-0.5 text-[9px] font-bold leading-none tracking-widest opacity-80 hover:opacity-100 transition-opacity">
            <span>B</span>
            <span>A</span>
            <span>Z</span>
            <span className="inline-block w-2 h-2 bg-current mt-0.5" />
          </div>

          {/* Mark 5: Split Circle */}
          <div className="opacity-80 hover:opacity-100 transition-opacity">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <circle
                cx="12"
                cy="12"
                r="9"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <path d="M12 3A9 9 0 0 1 12 21V3Z" fill="currentColor" />
            </svg>
          </div>

          {/* Mark 6: GENESIS */}
          <div className="text-[11px] md:text-[12px] font-semibold tracking-[0.26em] uppercase opacity-80 hover:opacity-100 transition-opacity">
            GENESIS
          </div>
        </div>
      </div>

      {/* Right-Edge Back To Top Trigger */}
      <a
        href="#home"
        aria-label="Back To Top"
        className="hidden xl:flex flex-col items-center gap-2 fixed right-3 bottom-8 z-30 text-[10px] tracking-wider text-[#8C928E] hover:text-[#163828] transition-colors [writing-mode:vertical-rl]"
      >
        <span>Back To Top</span>
        <ArrowUp className="w-3 h-3 rotate-90" />
      </a>
    </section>
  );
}