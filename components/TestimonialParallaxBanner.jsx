'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowUp, ArrowDown } from 'lucide-react';

const TESTIMONIALS = [
  {
    id: 'marina-williams',
    quote:
      '“Their strategic insights and data-driven approach helped us identify untapped opportunities.”',
    name: 'Marina Williams',
    role: 'Company CEO',
    avatar:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=85',
    bgImage:
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=2000&q=85',
  },
  {
    id: 'david-kessler',
    quote:
      '“Every milestone moved with precision—from governance structure to large-scale operational execution.”',
    name: 'David Kessler',
    role: 'Managing Partner',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=85',
    bgImage:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=85',
  },
  {
    id: 'nadia-benali',
    quote:
      '“They turned fragmented supply workflows into a predictable system that scaled effortlessly across regions.”',
    name: 'Nadia Benali',
    role: 'VP of Operations',
    avatar:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=85',
    bgImage:
      'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=2000&q=85',
  },
];

export default function TestimonialParallaxBanner() {
  const [activeIndex, setActiveIndex] = useState(0);
  // Default to +1 so incoming slides rise from the bottom (`y: 64 -> 0`)
  const [direction, setDirection] = useState(1);

  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Subtle vertical parallax on the full-bleed background
  const bgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.1]);

  const total = TESTIMONIALS.length;
  const current = TESTIMONIALS[activeIndex];

  const goNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const goPrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      aria-label="Client Testimonials"
      className="relative w-full min-h-[420px] sm:min-h-[480px] md:min-h-[540px] flex items-center justify-center overflow-hidden bg-brand-primary"
    >
      {/* Parallax Background Layer */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 pointer-events-none will-change-transform"
      >
        <img
          src={current.bgImage}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center"
        />
        {/* Forest-tinted & dark editorial scrim for crisp white typography */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-primary/70 via-black/45 to-black/35" />
        <div className="absolute inset-0 bg-black/20" />
      </motion.div>

      {/* Left Edge Vertical Up / Down Controls */}
      <div className="hidden sm:flex flex-col items-center gap-3 absolute left-6 md:left-10 top-1/2 -translate-y-1/2 z-20">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous testimonial"
          className="p-1.5 text-white/80 hover:text-white transition-colors cursor-pointer"
        >
          <ArrowUp className="w-4 h-4 stroke-[1.5]" />
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Next testimonial"
          className="p-1.5 text-white/80 hover:text-white transition-colors cursor-pointer"
        >
          <ArrowDown className="w-4 h-4 stroke-[1.5]" />
        </button>
      </div>

      {/* Centered Testimonial Stack Entering from Bottom */}
      <div className="relative z-10 w-full max-w-[820px] mx-auto px-6 sm:px-14 py-16 text-center text-white">
        <p className="text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.26em] text-white/90">
          CLIENTS TESTIMONIALS
        </p>

        <div className="mt-5 relative min-h-[190px] sm:min-h-[210px] flex items-center justify-center">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current.id}
              custom={direction}
              initial={{ opacity: 0, y: direction >= 0 ? 56 : -56 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: direction >= 0 ? -40 : 40 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="w-full flex flex-col items-center will-change-transform"
            >
              <blockquote className="text-[24px] sm:text-[32px] md:text-[38px] font-medium tracking-[-0.025em] leading-[1.22] text-white max-w-[720px] drop-shadow-[0_2px_10px_rgba(0,0,0,0.3)]">
                {current.quote}
              </blockquote>

              {/* Avatar + Name + Pill Role */}
              <div className="mt-7 flex items-center justify-center gap-3.5 text-left">
                <img
                  src={current.avatar}
                  alt={current.name}
                  className="w-11 h-11 sm:w-12 sm:h-12 rounded-full object-cover object-top border border-white/40 shrink-0"
                />
                <div>
                  <div className="text-[13.5px] sm:text-[14px] font-medium text-white leading-tight">
                    {current.name}
                  </div>
                  <span className="mt-1 inline-block rounded-full border border-white/50 bg-black/25 px-3 py-0.5 text-[10.5px] font-normal text-white/90 leading-tight">
                    {current.role}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Mobile Up / Down Controls */}
        <div className="mt-6 flex sm:hidden items-center justify-center gap-6">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous testimonial"
            className="p-2 rounded-full border border-white/30 text-white/85 hover:text-white cursor-pointer"
          >
            <ArrowUp className="w-4 h-4 stroke-[1.5]" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next testimonial"
            className="p-2 rounded-full border border-white/30 text-white/85 hover:text-white cursor-pointer"
          >
            <ArrowDown className="w-4 h-4 stroke-[1.5]" />
          </button>
        </div>
      </div>
    </section>
  );
}