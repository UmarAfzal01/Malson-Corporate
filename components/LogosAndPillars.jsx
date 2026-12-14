'use client';

import { motion } from 'framer-motion';
import {
  Building2,
  Cog,
  Globe,
  ShieldCheck,
  Layers,
  Award,
  ArrowRight,
} from 'lucide-react';

export default function LogosAndPillars() {
  const brandIcons = [
    { Icon: Building2, label: 'Railways' },
    { Icon: Cog, label: 'Engineering' },
    { Icon: Globe, label: 'Dubai DWC' },
    { Icon: ShieldCheck, label: 'Gov Supply' },
    { Icon: Layers, label: 'Steel' },
    { Icon: Award, label: 'ISO Quality' },
  ];

  const pillars = [
    {
      Icon: ShieldCheck,
      title: 'Public Contracting',
      description:
        'Trusted government supply and infrastructure execution for Pakistan Railways and state agencies.',
    },
    {
      Icon: Cog,
      title: 'Industrial Systems',
      description:
        'Turnkey engineering, manufacturing, industrial HVAC distribution, and structural steel processing.',
    },
    {
      Icon: Globe,
      title: 'Global Structuring',
      description:
        'International trade, raw material imports, and offshore financial structuring via Dubai DWC.',
    },
  ];

  return (
    <section id="sectors" className="pb-20 bg-white">
      <div className="max-w-[1160px] mx-auto px-6 md:px-10">
        {/* 6 Minimal Monochrome Logo Icons */}
        <div className="py-8 border-b border-black/[0.07] grid grid-cols-3 sm:grid-cols-6 gap-6 items-center justify-items-center text-[#9BA19D]">
          {brandIcons.map(({ Icon, label }) => (
            <div
              key={label}
              className="flex flex-col items-center gap-1.5 hover:text-[#163828] transition-colors"
            >
              <Icon className="w-5 h-5 stroke-[1.5]" />
              <span className="text-[9px] uppercase tracking-[0.18em] font-medium">
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* Centered Section Header */}
        <div className="mt-20 text-center max-w-md mx-auto">
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6E7671]">
            Core Sectors
          </span>
          <h2 className="mt-2 text-[26px] sm:text-[32px] font-medium tracking-[-0.02em] leading-[1.2] text-[#141917]">
            Choose the Plan that <br />
            Works for You
          </h2>
        </div>

        {/* 3-Column Feature Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-black/[0.08]">
          {pillars.map(({ Icon, title, description }, idx) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className="px-6 py-10 text-center flex flex-col items-center group"
            >
              <Icon className="w-6 h-6 text-[#163828] stroke-[1.5]" />
              <h3 className="mt-4 text-[16px] font-semibold text-[#141917]">
                {title}
              </h3>
              <p className="mt-2.5 text-[12px] text-[#6A726E] leading-[1.65] max-w-[250px]">
                {description}
              </p>
              <a
                href="#companies"
                aria-label={title}
                className="mt-6 w-8 h-8 rounded-full border border-[#163828]/25 flex items-center justify-center text-[#163828] group-hover:bg-[#163828] group-hover:text-white transition-all"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}