'use client';

import { useRef, useEffect, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from 'framer-motion';

// High-speed bullet train (Shinkansen / high-speed rail)
const BULLET_TRAIN_URL =
  'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=2200&q=85';

export default function Hero() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const buttonRef = useRef(null);

  // Smooth spring pull toward cursor when approaching "Get In Touch"
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 210, damping: 18, mass: 0.45 });
  const springY = useSpring(rawY, { stiffness: 210, damping: 18, mass: 0.45 });
  const [isNear, setIsNear] = useState(false);

  // Subtle 3D tilt for the clipped train text stage
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const tiltX = useSpring(rawTiltX, { stiffness: 170, damping: 22, mass: 0.5 });
  const tiltY = useSpring(rawTiltY, { stiffness: 170, damping: 22, mass: 0.5 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Gentle parallax + bullet train panning inside the clipped MALSON text on scroll
  const wordParallaxY = useTransform(scrollYProgress, [0, 1], [0, 24]);
  const clipBgPosition = useTransform(
    scrollYProgress,
    [0, 1],
    ['25% 50%', '75% 50%']
  );
  const headlineParallaxY = useTransform(scrollYProgress, [0, 1], [0, -14]);
  const chartParallaxY = useTransform(scrollYProgress, [0, 1], [0, 18]);

  useEffect(() => {
    const proximityRadius = 250;
    const maxOffset = 46;

    const onPointerMove = (e) => {
      const btn = buttonRef.current;
      if (btn) {
        const rect = btn.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const dx = e.clientX - centerX;
        const dy = e.clientY - centerY;
        const distance = Math.hypot(dx, dy);

        if (distance < proximityRadius) {
          const strength = (1 - distance / proximityRadius) * 0.7;
          const pullX = Math.max(-maxOffset, Math.min(maxOffset, dx * strength));
          const pullY = Math.max(-maxOffset, Math.min(maxOffset, dy * strength));

          rawX.set(pullX);
          rawY.set(pullY);
          setIsNear(true);
        } else {
          rawX.set(0);
          rawY.set(0);
          setIsNear(false);
        }
      }

      const stage = stageRef.current;
      if (stage) {
        const sRect = stage.getBoundingClientRect();
        const normX = (e.clientX - sRect.left) / sRect.width - 0.5;
        const normY = (e.clientY - sRect.top) / sRect.height - 0.5;
        rawTiltY.set(normX * 6);
        rawTiltX.set(-normY * 4);
      }
    };

    const onPointerLeaveWindow = () => {
      rawX.set(0);
      rawY.set(0);
      setIsNear(false);
      rawTiltX.set(0);
      rawTiltY.set(0);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeaveWindow);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeaveWindow);
    };
  }, [rawX, rawY, rawTiltX, rawTiltY]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[96svh] flex flex-col justify-between bg-white pt-20 pb-7 md:pt-24 md:pb-9 overflow-x-clip"
    >
      {/* Bottom-Right Subtle Candlestick Chart Watermark */}
      <motion.div
        style={{ y: chartParallaxY }}
        aria-hidden="true"
        className="pointer-events-none select-none absolute bottom-12 right-[3%] md:right-[6%] opacity-85"
      >
        <svg
          width="400"
          height="190"
          viewBox="0 0 400 190"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {[
            { x: 20, top: 130, bot: 178, body: 144, h: 20 },
            { x: 54, top: 110, bot: 172, body: 126, h: 26 },
            { x: 88, top: 96, bot: 164, body: 112, h: 28 },
            { x: 122, top: 82, bot: 156, body: 98, h: 32 },
            { x: 156, top: 68, bot: 146, body: 84, h: 34 },
            { x: 190, top: 52, bot: 136, body: 68, h: 38 },
            { x: 224, top: 64, bot: 144, body: 78, h: 28 },
            { x: 258, top: 40, bot: 128, body: 56, h: 40 },
            { x: 292, top: 24, bot: 114, body: 40, h: 42 },
            { x: 326, top: 34, bot: 122, body: 50, h: 34 },
            { x: 360, top: 12, bot: 102, body: 26, h: 46 },
          ].map((c, idx) => (
            <g key={idx}>
              <line
                x1={c.x + 5}
                y1={c.top}
                x2={c.x + 5}
                y2={c.bot}
                stroke="#DCE0DE"
                strokeWidth="1.6"
              />
              <rect
                x={c.x}
                y={c.body}
                width="10"
                height={c.h}
                fill="#E6EAE8"
              />
            </g>
          ))}
        </svg>
      </motion.div>

      {/* Main Hero Display + Bullet Train Clipped Inside MALSON Text */}
      <div ref={stageRef} className="my-auto w-full relative">
        <div
          style={{ perspective: 1100 }}
          className="relative w-full flex items-center justify-center"
        >
          <motion.div
            style={{
              y: wordParallaxY,
              rotateX: tiltX,
              rotateY: tiltY,
              transformStyle: 'preserve-3d',
            }}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="select-none pt-2 pb-3 w-full px-2 sm:px-4 z-10 will-change-transform"
          >
            <motion.h1
              style={{
                fontSize: 'clamp(76px, 27vw, 420px)',
                backgroundImage: `linear-gradient(135deg, rgba(22,56,40,0.28), rgba(23,27,25,0.22)), url("${BULLET_TRAIN_URL}")`,
                backgroundSize: '135% auto',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: clipBgPosition,
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }}
              className="font-bold uppercase tracking-[-0.06em] leading-[0.92] text-center w-full"
            >
              MALSON
            </motion.h1>
          </motion.div>
        </div>

        {/* Sub-Hero Block Overlapping ~10% of MALSON Base + Proximity "Get In Touch" Circle */}
        <div className="relative -mt-[2.2vw] sm:-mt-[2vw] md:-mt-[1.8vw] grid grid-cols-1 md:grid-cols-12 items-start max-w-[1640px] mx-auto px-4 sm:px-8 md:px-10">
          <motion.div
            style={{ y: headlineParallaxY }}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="md:col-span-6 md:pl-12 lg:pl-20 z-20"
          >
            <h2 className="text-[40px] sm:text-[50px] md:text-[58px] font-medium tracking-[-0.025em] leading-[1.08] text-[#171B19]">
              Solutions for <br />
              Your Business
            </h2>

            <p className="mt-4 text-[13px] sm:text-[14px] font-normal text-[#68706C] max-w-[380px] leading-[1.65]">
              We are a professional organization that offers specialized
              expertise, advice, and solutions to businesses.
            </p>
          </motion.div>

          <div className="md:col-span-6 flex justify-start md:justify-start md:ml-12 lg:ml-24 mt-6 md:mt-0 z-20">
            <motion.a
              ref={buttonRef}
              href="#contact"
              style={{ x: springX, y: springY }}
              animate={{ scale: isNear ? 1.08 : 1 }}
              transition={{ scale: { type: 'spring', stiffness: 280, damping: 20 } }}
              className="w-[122px] h-[122px] sm:w-[136px] sm:h-[136px] rounded-full bg-[#181B19] text-white flex items-center justify-center text-[12px] font-normal tracking-wide shadow-[0_16px_34px_rgba(0,0,0,0.18)] hover:bg-[#163828] transition-colors duration-300"
            >
              Get In Touch
            </motion.a>
          </div>
        </div>
      </div>

      {/* Bottom Viewport Bar: Social Icons & Contact Info */}
      <div className="w-full max-w-[1640px] mx-auto px-5 sm:px-8 md:px-12 pt-4 flex flex-wrap items-center justify-between gap-4 text-[12px] text-[#78807C] relative z-10">
        <div className="flex items-center gap-5 text-[#A5ACA8]">
          <a
            href="#contact"
            aria-label="Twitter / X"
            className="hover:text-[#163828] transition-colors font-semibold"
          >
            𝕏
          </a>
          <a
            href="#contact"
            aria-label="Facebook"
            className="hover:text-[#163828] transition-colors font-semibold"
          >
            f
          </a>
          <a
            href="#contact"
            aria-label="LinkedIn"
            className="hover:text-[#163828] transition-colors font-semibold"
          >
            in
          </a>
          <a
            href="#contact"
            aria-label="Instagram"
            className="hover:text-[#163828] transition-colors font-semibold"
          >
            ◎
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-6 sm:gap-10 text-[12px] font-normal text-[#666E6A]">
          <span>+1 800 123 456 789</span>
          <a
            href="mailto:malson@mail.com"
            className="hover:text-[#163828] transition-colors"
          >
            malson@mail.com
          </a>
        </div>
      </div>
    </section>
  );
}