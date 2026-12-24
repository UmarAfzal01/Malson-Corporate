'use client';

import { useState, useRef } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const PLANS = [
  {
    id: 'basic',
    name: 'Basic Plan',
    price: '$10',
    period: '/ per month',
    href: '#get-in-touch',
    features: [
      '200 generations',
      'General commercial terms',
      'Access to member gallery',
      'Optional credit top ups',
      '3 concurrent fast jobs',
    ],
  },
  {
    id: 'ultra',
    name: 'Ultra Plan',
    price: '$25',
    period: '/ per month',
    href: '#get-in-touch',
    features: [
      '15h Fast generations',
      'Unlimited Relaxed generations',
      'General commercial terms',
      'Access to member gallery',
      'Optional credit top ups',
    ],
  },
  {
    id: 'premium',
    name: 'Premium Plan',
    price: '$45',
    period: '/ per month',
    href: '#get-in-touch',
    features: [
      '30h Fast generations',
      'Unlimited Relaxed generations',
      'General commercial terms',
      'Access to member gallery',
      'Optional credit top ups',
    ],
  },
];

const SOCIAL_LINKS = [
  { label: 'Instagram', href: '#instagram' },
  { label: 'Twitter', href: '#twitter' },
  { label: 'Linkedin', href: '#linkedin' },
];

function MagneticLineBadge({ href = 'mailto:hello@malson.com', children }) {
  const badgeRef = useRef(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawTextX = useMotionValue(0);
  const rawTextY = useMotionValue(0);

  const springX = useSpring(rawX, { stiffness: 260, damping: 18, mass: 0.5 });
  const springY = useSpring(rawY, { stiffness: 260, damping: 18, mass: 0.5 });
  const springTextX = useSpring(rawTextX, { stiffness: 320, damping: 20, mass: 0.4 });
  const springTextY = useSpring(rawTextY, { stiffness: 320, damping: 20, mass: 0.4 });

  const handleMouseMove = (e) => {
    const el = badgeRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const dx = e.clientX - centerX;
    const dy = e.clientY - centerY;

    // Pull badge smoothly toward cursor within its magnetic radius
    rawX.set(dx * 0.34);
    rawY.set(dy * 0.34);
    rawTextX.set(dx * 0.14);
    rawTextY.set(dy * 0.14);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
    rawTextX.set(0);
    rawTextY.set(0);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group/badge absolute left-1/2 top-[68%] sm:top-[64%] -translate-x-1/2 -translate-y-1/2 z-20 p-5 sm:p-7 rounded-full cursor-pointer"
    >
      <motion.a
        ref={badgeRef}
        href={href}
        style={{ x: springX, y: springY }}
        whileTap={{ scale: 0.96 }}
        className="relative w-[96px] h-[96px] sm:w-[124px] sm:h-[124px] md:w-[138px] md:h-[138px] rounded-full bg-brand-primary group-hover/badge:bg-brand-accent text-white flex items-center justify-center text-center px-3 shadow-[0_14px_34px_rgba(0,0,0,0.22)] transition-colors duration-300 will-change-transform"
      >
        <motion.span
          style={{ x: springTextX, y: springTextY }}
          className="text-[11.5px] sm:text-[13px] font-normal tracking-[-0.01em] leading-snug block will-change-transform"
        >
          {children}
        </motion.span>
      </motion.a>
    </div>
  );
}

export default function EngagementModelsAndFooter() {
  const [hoveredPlanId, setHoveredPlanId] = useState(null);
  const [selectedPlanId, setSelectedPlanId] = useState('basic');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const sectionRef = useRef(null);
  const ctaRef = useRef(null);

  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });
  const isCtaInView = useInView(ctaRef, { once: true, amount: 0.2 });

  const activeHighlightId = hoveredPlanId ?? selectedPlanId;

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <div ref={sectionRef} id="pricing" className="bg-white text-heading">
      {/* Pricing / Engagement Models Section */}
      <section className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-12 pt-20 sm:pt-24 md:pt-28 pb-16 sm:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6"
        >
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-brand-accent">
              OUR PRICING PLANS
            </p>
            <h2 className="mt-3 text-[36px] sm:text-[46px] md:text-[54px] font-medium tracking-[-0.03em] leading-[1.08] text-heading">
              Choose the Plan that <br />
              Works for You
            </h2>
          </div>

          <a
            href="#get-in-touch"
            className="inline-flex items-center gap-3 self-start sm:self-auto group cursor-pointer"
          >
            <span className="w-11 h-11 rounded-full border border-line flex items-center justify-center text-heading transition-all duration-300 group-hover:border-brand-accent group-hover:bg-brand-accent group-hover:text-white">
              <ArrowRight className="w-4 h-4 stroke-[1.5] transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
            <span className="text-[12.5px] font-normal text-heading transition-colors duration-300 group-hover:text-brand-accent">
              Get In Touch
            </span>
          </a>
        </motion.div>

        {/* 3 Plan Columns with Interactive Hover Highlight */}
        <div
          onMouseLeave={() => setHoveredPlanId(null)}
          className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-3 gap-0"
        >
          {PLANS.map((plan, idx) => {
            const isHighlighted = plan.id === activeHighlightId;

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 22 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: 0.12 + idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onMouseEnter={() => setHoveredPlanId(plan.id)}
                onClick={() => setSelectedPlanId(plan.id)}
                className={`relative px-7 sm:px-9 py-10 sm:py-11 flex flex-col justify-between transition-all duration-400 ease-out cursor-pointer ${
                  isHighlighted
                    ? 'bg-line shadow-[0_12px_32px_rgba(17,17,17,0.06)]'
                    : 'bg-transparent hover:bg-line/70'
                }`}
              >
                <div>
                  <h3 className="text-[20px] sm:text-[22px] font-normal tracking-[-0.02em] text-heading">
                    {plan.name}
                  </h3>

                  <div className="mt-5 flex items-baseline gap-1.5">
                    <span className="text-[42px] sm:text-[48px] font-medium tracking-[-0.03em] leading-none text-brand-accent">
                      {plan.price}
                    </span>
                    <span className="text-[12.5px] font-medium text-heading">
                      {plan.period}
                    </span>
                  </div>

                  <a
                    href={plan.href}
                    onClick={(e) => e.stopPropagation()}
                    className={`mt-7 w-full py-3.5 px-6 rounded-full border text-center text-[13px] font-normal transition-all duration-300 block ${
                      isHighlighted
                        ? 'border-heading bg-transparent text-heading hover:bg-brand-accent hover:border-brand-accent hover:text-white'
                        : 'border-line bg-transparent text-heading hover:border-brand-accent hover:bg-brand-accent hover:text-white'
                    }`}
                  >
                    Choose a Plan
                  </a>

                  <ul className="mt-9 space-y-4">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-3 text-[13px] sm:text-[13.5px] text-heading"
                      >
                        <span
                          className={`w-2.5 h-2.5 rounded-full border shrink-0 transition-colors duration-300 ${
                            isHighlighted
                              ? 'border-brand-accent bg-brand-accent/20'
                              : 'border-brand-accent'
                          }`}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Oversized Stationary-Clipped GET IN TOUCH + Magnetic Drop Us A Line Badge */}
      <section
        ref={ctaRef}
        id="get-in-touch"
        className="relative bg-white pt-10 sm:pt-16 pb-20 sm:pb-28 overflow-hidden"
      >
        <div className="relative w-full flex items-center justify-center px-2 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isCtaInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full text-center select-none"
          >
            <div className="relative inline-block w-full">
              <span
                aria-label="GET IN TOUCH"
                style={{
                  backgroundImage:
                    'linear-gradient(135deg, rgba(17,17,17,0.68), rgba(17,17,17,0.45)), url("https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=85")',
                  backgroundAttachment: 'fixed',
                  backgroundPosition: 'center center',
                  backgroundSize: 'cover',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  color: 'transparent',
                }}
                className="block w-full text-[62px] sm:text-[118px] md:text-[156px] lg:text-[196px] xl:text-[228px] font-bold uppercase tracking-[-0.045em] leading-[0.88]"
              >
                GET IN TOUCH
              </span>

              <MagneticLineBadge href="mailto:hello@malson.com">
                Drop Us A Line
              </MagneticLineBadge>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Deep Forest-Green Editorial Footer */}
      <footer
        id="contact"
        className="relative bg-gradient-to-br from-brand-primary via-brand-primary to-brand-primary text-on-dark py-22 sm:py-28 md:py-32 overflow-hidden"
      >
        <div className="max-w-[1380px] mx-auto px-6 sm:px-12 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-stretch">
            {/* Left Column: Brand Mark, Large Tagline, Get in Touch Button */}
            <div className="lg:col-span-5 lg:pr-14 lg:border-r lg:border-white/15 flex flex-col justify-between">
              <a
                href="#"
                className="inline-flex items-center gap-3 text-white group w-fit"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  className="text-white/95"
                  aria-hidden="true"
                >
                  <path d="M12 21L4.5 11.5C2.8 9.3 4.3 6 7.1 6C9.1 6 10.9 7.1 12 8.8C13.1 7.1 14.9 6 16.9 6C19.7 6 21.2 9.3 19.5 11.5L12 21Z" />
                </svg>
                <span className="text-[16px] sm:text-[17px] font-medium uppercase tracking-[0.28em]">
                  MALSON
                </span>
              </a>

              <div className="mt-10 lg:mt-14">
                <p className="text-[24px] sm:text-[28px] md:text-[32px] font-normal tracking-[-0.025em] leading-[1.3] text-white">
                  Guiding Excellence, <br />
                  Transforming Futures
                </p>

                <a
                  href="#get-in-touch"
                  className="mt-9 inline-flex items-center gap-4 group cursor-pointer"
                >
                  <span className="w-12 h-12 rounded-full bg-brand-accent text-white flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                    <ArrowRight className="w-5 h-5 stroke-[1.6]" />
                  </span>
                  <span className="text-[14px] sm:text-[15px] font-normal text-white/95 group-hover:text-white transition-colors">
                    Get in Touch
                  </span>
                </a>
              </div>
            </div>

            {/* Right Column: Large Heading, Contact Info, Newsletter, Social Pills & Copyright */}
            <div className="lg:col-span-7 lg:pl-10 flex flex-col justify-between">
              <div>
                <a
                  href="#get-in-touch"
                  className="inline-flex items-center gap-3.5 text-[24px] sm:text-[28px] md:text-[32px] font-medium tracking-[-0.025em] text-white hover:text-on-dark/90 transition-colors group"
                >
                  <span>Get In Touch With Us</span>
                  <ArrowRight className="w-5 h-5 stroke-[1.6] text-brand-accent transition-transform duration-300 group-hover:translate-x-1" />
                </a>

                <div className="mt-10 grid grid-cols-1 sm:grid-cols-12 gap-10 sm:gap-8 items-start">
                  <div className="sm:col-span-5 space-y-6 text-[15px] sm:text-[16px] leading-[1.55] text-on-dark/90">
                    <div>
                      <p>27 Division St, New York,</p>
                      <p>NY 10002, USA</p>
                    </div>
                    <p>
                      <a
                        href="tel:+1800123456789"
                        className="hover:text-white transition-colors"
                      >
                        +1 800 123 456 789
                      </a>
                    </p>
                    <p>
                      <a
                        href="mailto:hello@malson.com"
                        className="hover:text-white transition-colors"
                      >
                        hello@malson.com
                      </a>
                    </p>
                  </div>

                  <div className="sm:col-span-7">
                    <form
                      onSubmit={handleSubscribe}
                      className="flex items-center justify-between border-b border-white/25 pb-3.5 focus-within:border-white/75 transition-colors"
                    >
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={
                          subscribed ? 'Subscribed to updates' : 'Get news & updates'
                        }
                        aria-label="Get news and updates email"
                        className="w-full bg-transparent text-[15px] sm:text-[16px] text-white placeholder:text-white/90 focus:outline-none pr-3"
                      />
                      <button
                        type="submit"
                        aria-label="Subscribe with email"
                        className="text-white/90 hover:text-white text-[15px] sm:text-[16px] font-medium shrink-0 cursor-pointer"
                      >
                        @
                      </button>
                    </form>

                    <p className="mt-5 text-[13.5px] sm:text-[14.5px] leading-[1.6] text-on-dark/70 max-w-[380px]">
                      Our expertise, as well as our passion for strategic craft, sets
                      us apart from other advisories.
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-2.5">
                      {SOCIAL_LINKS.map((item) => (
                        <a
                          key={item.label}
                          href={item.href}
                          className="px-4.5 py-1.5 rounded-full border border-white/25 text-[12.5px] sm:text-[13px] text-on-dark/90 hover:border-white/70 hover:text-white hover:bg-white/5 transition-all duration-200"
                        >
                          {item.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-12 sm:mt-14 text-[13px] sm:text-[14px] text-on-dark/75">
                Copyright © 2026 MALSON. All Rights Reserved
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}