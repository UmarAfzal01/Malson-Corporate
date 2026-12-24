'use client';

import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { motion, useMotionValue, animate } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const SHOWCASE_SLIDES = [
  {
    id: 'business-analytics',
    category: 'Economy | Finance',
    title: 'Business Analytics',
    detail:
      'Forecasting models, cohort diagnostics, and executive reporting built to turn raw operational data into clear capital decisions.',
    image:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1800&q=85',
    alt: 'Executive team reviewing financial blueprints and analytics',
    objectPosition: 'object-center',
  },
  {
    id: 'corporate-advisory',
    category: 'Strategy | Governance',
    title: 'Corporate Advisory',
    detail:
      'Structuring multi-entity operations, board governance, and long-term expansion roadmaps across competitive markets.',
    image:
      'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1800&q=85',
    alt: 'Advisory specialist consulting on enterprise growth',
    objectPosition: 'object-top',
  },
  {
    id: 'supply-operations',
    category: 'Logistics | Supply Chain',
    title: 'Supply Operations',
    detail:
      'End-to-end procurement, warehouse orchestration, and resilient distribution workflows engineered for scale.',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1800&q=85',
    alt: 'Operations analytics dashboard and supply chain metrics',
    objectPosition: 'object-center',
  },
  {
    id: 'architectural-hq',
    category: 'Real Estate | Infrastructure',
    title: 'Commercial Infrastructure',
    detail:
      'High-grade commercial developments, turnkey execution, and sustainable industrial assets across core hubs.',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=85',
    alt: 'Modern commercial glass and steel architecture',
    objectPosition: 'object-center',
  },
];

const SLIDE_TRANSITION = {
  duration: 0.62,
  ease: [0.22, 1, 0.36, 1],
};

export default function VisualShowcaseSlider() {
  const realCount = SHOWCASE_SLIDES.length;

  // [4th slide clone, 1st, 2nd, 3rd, 4th, 1st slide clone]
  const loopSlides = useMemo(() => {
    const lastSlide = SHOWCASE_SLIDES[realCount - 1];
    const firstSlide = SHOWCASE_SLIDES[0];
    return [
      { ...lastSlide, loopKey: `clone-before-${lastSlide.id}`, realIndex: realCount - 1 },
      ...SHOWCASE_SLIDES.map((s, i) => ({ ...s, loopKey: `real-${s.id}`, realIndex: i })),
      { ...firstSlide, loopKey: `clone-after-${firstSlide.id}`, realIndex: 0 },
    ];
  }, [realCount]);

  // Starts at index 1 (1st real slide) with 4th slide clone at index 0 on the left
  const [trackIndex, setTrackIndex] = useState(1);
  const [stepPx, setStepPx] = useState(0);
  const [isSnapping, setIsSnapping] = useState(false);

  const trackX = useMotionValue(0);
  const animControlsRef = useRef(null);
  const stageRef = useRef(null);
  const slideRefs = useRef([]);
  const didDragRef = useRef(false);
  const stepPxRef = useRef(0);
  const moveTokenRef = useRef(0);

  const activeRealIndex =
    trackIndex === 0
      ? realCount - 1
      : trackIndex === loopSlides.length - 1
      ? 0
      : trackIndex - 1;

  useEffect(() => {
    const measure = () => {
      const firstSlide = slideRefs.current[0];
      if (!firstSlide || !stageRef.current) return;
      const slideWidth = firstSlide.getBoundingClientRect().width;
      const gapPx = window.innerWidth >= 640 ? 12 : 8;
      const nextStep = slideWidth + gapPx;
      stepPxRef.current = nextStep;
      setStepPx(nextStep);
    };

    measure();
    const observer = new ResizeObserver(measure);
    if (stageRef.current) observer.observe(stageRef.current);
    window.addEventListener('resize', measure);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const slideToIndex = useCallback(
    (targetIdx) => {
      const clamped = Math.max(0, Math.min(targetIdx, loopSlides.length - 1));
      const token = ++moveTokenRef.current;

      setIsSnapping(false);
      setTrackIndex(clamped);

      if (animControlsRef.current) {
        animControlsRef.current.stop();
      }

      const targetPos = -clamped * stepPxRef.current;
      const controls = animate(trackX, targetPos, SLIDE_TRANSITION);
      animControlsRef.current = controls;

      controls.finished.then(() => {
        if (token !== moveTokenRef.current) return;

        if (clamped === loopSlides.length - 1) {
          setIsSnapping(true);
          trackX.set(-1 * stepPxRef.current);
          setTrackIndex(1);
          requestAnimationFrame(() => {
            if (token === moveTokenRef.current) setIsSnapping(false);
          });
        } else if (clamped === 0) {
          setIsSnapping(true);
          trackX.set(-realCount * stepPxRef.current);
          setTrackIndex(realCount);
          requestAnimationFrame(() => {
            if (token === moveTokenRef.current) setIsSnapping(false);
          });
        }
      });
    },
    [loopSlides.length, realCount, trackX]
  );

  useEffect(() => {
    if (!stepPx) return;
    if (animControlsRef.current) {
      animControlsRef.current.stop();
    }
    trackX.set(-trackIndex * stepPx);
  }, [stepPx]); // eslint-disable-line react-hooks/exhaustive-deps

  const goPrev = () => slideToIndex(trackIndex - 1);
  const goNext = () => slideToIndex(trackIndex + 1);
  const goToRealIndex = (realIdx) => slideToIndex(realIdx + 1);

  return (
    <section
      id="sectors"
      aria-label="Portfolio Showcase Slider"
      className="relative bg-white py-10 md:py-14 overflow-x-clip"
    >
      {/* Viewport Stage */}
      <div
        ref={stageRef}
        className="relative w-full h-[360px] sm:h-[460px] md:h-[540px] lg:h-[600px] overflow-hidden"
      >
        {/* Continuous Looping Flex Track */}
        <motion.div
          style={{
            x: trackX,
            paddingLeft: 'calc((100vw - 50vw) / 2)',
          }}
          drag="x"
          dragConstraints={{
            left: -(loopSlides.length - 1) * stepPx - 60,
            right: 60,
          }}
          dragElastic={0.12}
          onDragStart={() => {
            didDragRef.current = true;
            moveTokenRef.current += 1;
            if (animControlsRef.current) animControlsRef.current.stop();
          }}
          onDragEnd={(_, info) => {
            if (info.offset.x < -50) {
              slideToIndex(trackIndex + 1);
            } else if (info.offset.x > 50) {
              slideToIndex(trackIndex - 1);
            } else {
              slideToIndex(trackIndex);
            }
            setTimeout(() => {
              didDragRef.current = false;
            }, 50);
          }}
          className="flex items-stretch h-full gap-2 sm:gap-3 cursor-grab active:cursor-grabbing select-none will-change-transform"
        >
          {loopSlides.map((slide, idx) => {
            const isActive = idx === trackIndex;

            return (
              <div
                key={slide.loopKey}
                ref={(el) => {
                  slideRefs.current[idx] = el;
                }}
                onClick={() => {
                  if (didDragRef.current) return;
                  if (idx < trackIndex) goPrev();
                  else if (idx > trackIndex) goNext();
                }}
                className={`group/slide relative shrink-0 h-full w-[86vw] sm:w-[60vw] md:w-[54vw] lg:w-[50vw] overflow-hidden bg-surface ${
                  !isActive ? 'cursor-pointer' : ''
                }`}
              >
                <img
                  src={slide.image}
                  alt={slide.alt}
                  draggable={false}
                  className={`w-full h-full object-cover ${slide.objectPosition} ${
                    isSnapping
                      ? ''
                      : 'transition-transform duration-700 ease-out group-hover/slide:scale-[1.03]'
                  }`}
                />

                {!isActive && (
                  <div
                    className={`absolute inset-0 bg-black/15 group-hover/slide:bg-black/5 ${
                      isSnapping ? '' : 'transition-colors duration-300'
                    }`}
                  />
                )}

                {/* Frosted Caption Strip + Expandable Hover Detail */}
                <div
                  className={`absolute inset-x-0 bottom-0 px-5 sm:px-7 py-3.5 sm:py-4 bg-white/38 backdrop-blur-md border-t border-white/35 text-white group-hover/slide:bg-brand-primary/82 group-hover/slide:backdrop-blur-lg ${
                    isSnapping ? '' : 'transition-all duration-300'
                  } ${isActive ? 'opacity-100' : 'opacity-75'}`}
                >
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-normal tracking-wide text-white/95 drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]">
                        {slide.category}
                      </p>
                      <h3 className="mt-0.5 text-[21px] sm:text-[26px] md:text-[30px] font-medium tracking-[-0.025em] leading-[1.12] text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.3)]">
                        {slide.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (didDragRef.current) return;
                        goNext();
                      }}
                      className={`hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/45 bg-white/10 px-3.5 py-1.5 text-[11px] font-medium text-white/95 group-hover/slide:border-white group-hover/slide:bg-white group-hover/slide:text-brand-accent shrink-0 cursor-pointer ${
                        isSnapping ? '' : 'transition-colors duration-300'
                      }`}
                    >
                      <span>Next</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Smooth Hover Detail Reveal */}
                  <div
                    className={`grid grid-rows-[0fr] group-hover/slide:grid-rows-[1fr] ${
                      isSnapping ? '' : 'transition-[grid-template-rows] duration-400 ease-out'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pt-2.5 text-[12.5px] sm:text-[13px] leading-[1.55] text-white/90 max-w-[560px]">
                        {slide.detail}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>

      {/* Centered Pagination Dots */}
      <div
        role="tablist"
        aria-label="Choose showcase slide"
        className="mt-5 md:mt-6 flex items-center justify-center gap-3"
      >
        {SHOWCASE_SLIDES.map((slide, idx) => {
          const isCurrent = idx === activeRealIndex;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              aria-label={`Slide ${idx + 1}: ${slide.title}`}
              onClick={() => goToRealIndex(idx)}
              className="p-1 cursor-pointer focus:outline-none group"
            >
              <span
                className={`block rounded-full ${
                  isSnapping ? '' : 'transition-all duration-300'
                } ${
                  isCurrent
                    ? 'w-2.5 h-2.5 border border-heading bg-white scale-110'
                    : 'w-1.5 h-1.5 bg-heading group-hover:bg-brand-accent'
                }`}
              />
            </button>
          );
        })}
      </div>
    </section>
  );
}