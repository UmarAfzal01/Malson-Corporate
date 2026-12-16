'use client';

import { useRef, useEffect, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
} from 'framer-motion';

const HERO_BG_IMAGE_URL =
  'https://images.unsplash.com/photo-1636705303058-a7d407b2cdf6?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D';

const TRAIN_PNG_URL = '/images/train.png';
const LETTERS = ['M', 'A', 'L', 'S', 'O', 'N'];

export default function Hero() {
  const stageRef = useRef(null);
  const buttonRef = useRef(null);

  // Smooth spring pull toward cursor when approaching "Get In Touch"
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 210, damping: 18, mass: 0.45 });
  const springY = useSpring(rawY, { stiffness: 210, damping: 18, mass: 0.45 });
  const [isNear, setIsNear] = useState(false);

  // Subtle 3D tilt across the wordmark stage
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const tiltX = useSpring(rawTiltX, { stiffness: 170, damping: 22, mass: 0.5 });
  const tiltY = useSpring(rawTiltY, { stiffness: 170, damping: 22, mass: 0.5 });

  // Magnetic pull for "Get In Touch" + subtle 3D stage tilt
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
        rawTiltY.set(normX * 4);
        rawTiltX.set(-normY * 3);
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
      className="relative h-[100svh] w-full flex flex-col justify-between text-white pt-20 pb-7 md:pt-24 md:pb-9 overflow-hidden"
    >
      {/* Background Image */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 z-0 overflow-hidden"
      >
        <img
          src={HERO_BG_IMAGE_URL}
          alt=""
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Main Hero Display: Solid White Wordmark + Overlapping Sub-Hero */}
      <div ref={stageRef} className="my-auto w-full relative z-20 pb-8 md:pb-12">
        <div style={{ perspective: 1100 }} className="w-full">
          <motion.div
            style={{
              rotateX: tiltX,
              rotateY: tiltY,
              transformStyle: 'preserve-3d',
            }}
            className="select-none pt-2 pb-3 w-full px-3 sm:px-6 will-change-transform"
          >
            <h1
              style={{ fontSize: 'clamp(48px, 21.5vw, 390px)' }}
              className="font-bold uppercase whitespace-nowrap tracking-[-0.05em] leading-[0.92] text-center w-full text-white"
            >
              {LETTERS.map((char, index) => (
                <span
                  key={`${char}-${index}`}
                  className="inline-block text-white"
                >
                  {char}
                </span>
              ))}
            </h1>
          </motion.div>
        </div>

        {/* Sub-Hero Block + Proximity-Attracted "Get In Touch" Circle */}
        <div className="relative -mt-[2.2vw] sm:-mt-[2vw] md:-mt-[1.8vw] grid grid-cols-1 md:grid-cols-12 items-start max-w-[1640px] mx-auto px-4 sm:px-8 md:px-10">
          <div className="md:col-span-6 md:pl-12 lg:pl-20 z-20">
            <h2 className="text-[40px] sm:text-[50px] md:text-[58px] font-medium tracking-[-0.025em] leading-[1.08] text-white">
              Solutions for <br />
              Your Business
            </h2>

            <p className="mt-4 text-[13px] sm:text-[14px] font-normal text-white/90 max-w-[380px] leading-[1.65]">
              We are a professional organization that offers specialized
              expertise, advice, and solutions to businesses.
            </p>
          </div>

          <div className="md:col-span-6 flex justify-start md:justify-start md:ml-12 lg:ml-24 mt-6 md:mt-0 z-20">
            <motion.a
              ref={buttonRef}
              href="#contact"
              style={{ x: springX, y: springY }}
              animate={{ scale: isNear ? 1.08 : 1 }}
              transition={{
                scale: { type: 'spring', stiffness: 280, damping: 20 },
              }}
              className="w-[122px] h-[122px] sm:w-[136px] sm:h-[136px] rounded-full bg-[#163828] text-white flex items-center justify-center text-[12px] font-normal tracking-wide shadow-[0_16px_34px_rgba(0,0,0,0.3)] hover:bg-[#181B19] transition-colors duration-300"
            >
              Get In Touch
            </motion.a>
          </div>
        </div>
      </div>

      {/* Smaller Looping Train Sticking to the Bottom Edge of the Hero Section */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 bottom-0 z-10 overflow-hidden"
      >
        <motion.img
          src={TRAIN_PNG_URL}
          alt=""
          initial={{ x: '100vw' }}
          animate={{ x: '-130vw' }}
          transition={{
            repeat: Infinity,
            repeatType: 'loop',
            duration: 16,
            ease: 'linear',
          }}
          className="block w-[115vw] sm:w-[95vw] md:w-[80vw] max-w-none h-auto max-h-[18svh] md:max-h-[22svh] object-contain object-bottom will-change-transform"
        />
      </div>

      {/* Bottom Viewport Bar: Social Icons & Contact Info */}
      <div className="w-full max-w-[1640px] mx-auto px-5 sm:px-8 md:px-12 pt-4 flex flex-wrap items-center justify-between gap-4 text-[12px] text-white/90 relative z-20">
        <div className="flex items-center gap-5 text-white/90">
          <a
            href="#contact"
            aria-label="Twitter / X"
            className="hover:opacity-75 transition-opacity font-semibold"
          >
            𝕏
          </a>
          <a
            href="#contact"
            aria-label="Facebook"
            className="hover:opacity-75 transition-opacity font-semibold"
          >
            f
          </a>
          <a
            href="#contact"
            aria-label="LinkedIn"
            className="hover:opacity-75 transition-opacity font-semibold"
          >
            in
          </a>
          <a
            href="#contact"
            aria-label="Instagram"
            className="hover:opacity-75 transition-opacity font-semibold"
          >
            ◎
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-6 sm:gap-10 text-[12px] font-normal text-white/90">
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