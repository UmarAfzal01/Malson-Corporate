"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

export default function AdvisoryBannerSection({
  eyebrow = "ADVISORY",
  heading = "Expert industrial counsel, tailored for your plant",
  description = "Protecting your operations with trusted engineering guidance and unwavering commitment. From compliance and supply governance to plant scaling, we're here to help.",
  ctaLabel = "Schedule a review",
  ctaHref = "/contact",
  videoSrc = "/videos/gas-and-oil-and-energy.mp4",
  posterSrc = "/images/hero/hero-banner.jpeg",
  videoAlt = "Gas, oil, and energy operations video",
}) {
  return (
    <section className="w-full bg-white text-[#233352]">
      {/* Top Split Editorial Header */}
      <div className="mx-auto max-w-[1280px] px-6 pt-16 pb-10 sm:px-10 sm:pt-20 sm:pb-12">
        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#ff6a3d]">
          {eyebrow}
        </p>

        <div className="mt-3 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-start md:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-6"
          >
            <h2 className="max-w-[540px] text-[34px] font-medium leading-[1.08] tracking-[-0.03em] text-[#233352] sm:text-[46px] lg:text-[52px]">
              {heading}
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-6 md:pt-1"
          >
            <p className="max-w-[440px] text-[13px] leading-[1.6] text-[#4b5563] sm:text-[14px]">
              {description}
            </p>

            <Link
              href={ctaHref}
              className="group mt-4 inline-flex items-center gap-1 text-[12px] font-medium text-[#233352] transition-colors hover:text-[#ff6a3d]"
            >
              <span>{ctaLabel}</span>
              <ChevronRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Full-Bleed Widescreen Video Strip */}
      <div className="relative h-[44svh] w-full overflow-hidden border-y border-[#dcd5c9]/60 bg-[#233352] sm:h-[54svh] lg:h-[62svh]">
        <video
          aria-label={videoAlt}
          className="h-full w-full object-cover object-center"
          src={videoSrc}
          poster={posterSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
      </div>
    </section>
  );
}