'use client';

import { Suspense, useRef, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from 'framer-motion';

const TurbineEngineCanvas = dynamic(() => import('./TurbineEngineCanvas'), {
  ssr: false,
});

const LETTERS = ['M', 'A', 'L', 'S', 'O', 'N'];

function RevealLetter({ char, index, scrollYProgress }) {
  const start = index * 0.06;
  const end = Math.min(0.68, start + 0.24);

  const y = useTransform(scrollYProgress, [start, end], ['110%', '0%']);
  const opacity = useTransform(scrollYProgress, [start, end], [0, 1]);

  return (
    <span className="inline-block overflow-hidden align-bottom">
      <motion.span
        style={{ y, opacity }}
        className="inline-block text-white will-change-transform"
      >
        {char}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const scrollTrackRef = useRef(null);
  const buttonRef = useRef(null);
  const scrollProgressRef = useRef(0);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 210, damping: 18, mass: 0.45 });
  const springY = useSpring(rawY, { stiffness: 210, damping: 18, mass: 0.45 });
  const [isNear, setIsNear] = useState(false);

  const { scrollYProgress } = useScroll({
    target: scrollTrackRef,
    offset: ['start start', 'end end'],
  });

  // Sync scroll progress to a ref so Three.js rotates, moves, and scales smoothly
  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      scrollProgressRef.current = latest;
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  // Sub-headline, copy, and CTA scroll reveals
  const subheadY = useTransform(scrollYProgress, [0.22, 0.58], [28, 0]);
  const subheadOpacity = useTransform(scrollYProgress, [0.22, 0.58], [0, 1]);
  const copyY = useTransform(scrollYProgress, [0.34, 0.72], [22, 0]);
  const copyOpacity = useTransform(scrollYProgress, [0.34, 0.72], [0, 1]);
  const ctaScale = useTransform(scrollYProgress, [0.3, 0.68], [0.85, 1]);
  const ctaOpacity = useTransform(scrollYProgress, [0.3, 0.68], [0, 1]);

  // Magnetic pull for "Get In Touch"
  useEffect(() => {
    const proximityRadius = 250;
    const maxOffset = 46;

    const onPointerMove = (e) => {
      const btn = buttonRef.current;
      if (!btn) return;

      const rect = btn.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const distance = Math.hypot(dx, dy);

      if (distance < proximityRadius) {
        const strength = (1 - distance / proximityRadius) * 0.7;
        rawX.set(Math.max(-maxOffset, Math.min(maxOffset, dx * strength)));
        rawY.set(Math.max(-maxOffset, Math.min(maxOffset, dy * strength)));
        setIsNear(true);
      } else {
        rawX.set(0);
        rawY.set(0);
        setIsNear(false);
      }
    };

    const onPointerLeaveWindow = () => {
      rawX.set(0);
      rawY.set(0);
      setIsNear(false);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeaveWindow);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeaveWindow);
    };
  }, [rawX, rawY]);

  return (
    <section
      id="home"
      ref={scrollTrackRef}
      className="relative h-[220svh] bg-black overflow-x-clip"
    >
      {/* Sticky 100svh Editorial Stage */}
      <div className="sticky top-0 h-[100svh] w-full flex flex-col justify-between pt-16 pb-7 md:pt-20 md:pb-9 overflow-hidden bg-black">
        {/* Gray Color Rising From Bottom of Section */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 bottom-0 h-[55%] z-[5] bg-gradient-to-t from-neutral-500/35 via-neutral-600/15 to-transparent"
        />

        {/* 3D Engine Canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 z-10"
        >
          <Suspense fallback={null}>
            <TurbineEngineCanvas scrollProgressRef={scrollProgressRef} />
          </Suspense>
        </div>

        {/* Top spacer to balance vertical centering */}
        <div aria-hidden="true" className="h-2 shrink-0" />

        {/* Vertically Centered Editorial Stack (MALSON + H2 + Copy + CTA) */}
        <div className="my-auto w-full relative z-20 flex flex-col gap-6 sm:gap-8">
          <div className="w-full px-4 sm:px-8 md:px-10">
            <h1
              style={{ fontSize: 'clamp(38px, 13.5vw, 220px)' }}
              className="font-bold uppercase whitespace-nowrap tracking-[-0.04em] leading-[0.94] text-left w-full select-none"
            >
              {LETTERS.map((char, index) => (
                <RevealLetter
                  key={`${char}-${index}`}
                  char={char}
                  index={index}
                  scrollYProgress={scrollYProgress}
                />
              ))}
            </h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 items-start max-w-[1640px] w-full px-4 sm:px-8 md:px-10">
            <div className="md:col-span-7">
              <div className="overflow-hidden">
                <motion.h2
                  style={{ y: subheadY, opacity: subheadOpacity }}
                  className="text-[34px] sm:text-[44px] md:text-[52px] font-medium tracking-[-0.025em] leading-[1.08] text-white will-change-transform"
                >
                  Precision Engineering <br />
                  &amp; Industrial Systems
                </motion.h2>
              </div>

              <div className="overflow-hidden">
                <motion.p
                  style={{ y: copyY, opacity: copyOpacity }}
                  className="mt-4 text-[13px] sm:text-[14px] font-normal text-white/85 max-w-[380px] leading-[1.65] will-change-transform"
                >
                  Scroll to inspect the 3D assembly as the headline and core
                  capabilities reveal across the viewport.
                </motion.p>
              </div>
            </div>

            <div className="md:col-span-5 flex justify-start md:justify-end mt-6 md:mt-0">
              <motion.div
                style={{ scale: ctaScale, opacity: ctaOpacity }}
                className="will-change-transform"
              >
                <motion.a
                  ref={buttonRef}
                  href="#contact"
                  style={{ x: springX, y: springY }}
                  animate={{ scale: isNear ? 1.08 : 1 }}
                  transition={{
                    scale: { type: 'spring', stiffness: 280, damping: 20 },
                  }}
                  className="w-[122px] h-[122px] sm:w-[136px] sm:h-[136px] rounded-full bg-brand-accent text-white flex items-center justify-center text-[12px] font-normal tracking-wide shadow-[0_16px_34px_rgba(0,0,0,0.6)] hover:bg-white hover:text-black transition-colors duration-300"
                >
                  Get In Touch
                </motion.a>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom Viewport Bar */}
        <div className="w-full px-4 sm:px-8 md:px-10 pt-4 flex flex-wrap items-center justify-between gap-4 text-[12px] text-white/80 relative z-20">
          <span>+1 800 123 456 789</span>
          <a
            href="mailto:malson@mail.com"
            className="hover:opacity-75 transition-opacity"
          >
            malson@mail.com
          </a>
        </div>
      </div>
    </section>
  );
}