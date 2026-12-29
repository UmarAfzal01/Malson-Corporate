"use client";

import { motion } from "framer-motion";

export default function AdvisoryBannerSection({
  eyebrow = "ADVISORY",
  headingLines = ["Expert industrial counsel,", "tailored for your plant"],
  description = "Protecting your operations with trusted engineering guidance and unwavering commitment. From compliance and supply governance to plant scaling, we're here to help.",
  imageSrc = "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=2000&q=85",
  imageAlt = "Industrial counsel and operations directors reviewing plant documentation",
  ctaLabel = "Schedule a review",
  ctaHref = "#contact",
  objectPosition = "object-[50%_22%]",
}) {
  return (
    <section
      id="advisory"
      className="w-full bg-white text-[#1c1c20] overflow-hidden"
    >
      {/* Top Split Editorial Header */}
      <div className="mx-auto max-w-[1280px] px-6 pt-16 pb-12 sm:px-[44px] sm:pt-24 sm:pb-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start md:gap-12">
          <div className="md:col-span-6">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ff6a3d]">
              {eyebrow}
            </p>
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="text-[36px] sm:text-[48px] lg:text-[54px] font-normal leading-[1.08] tracking-[-0.025em] text-[#1f2124]"
            >
              {headingLines.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
            className="md:col-span-5 md:col-start-8 md:pt-7"
          >
            <p className="max-w-[420px] text-[14px] sm:text-[15px] leading-[1.65] text-[#4b5058]">
              {description}
            </p>

            {ctaLabel && ctaHref && (
              <a
                href={ctaHref}
                className="mt-5 inline-flex items-center gap-2 text-[13px] font-medium text-[#1c1c20] transition-colors hover:text-[#ff6a3d]"
              >
                <span>{ctaLabel}</span>
                <span aria-hidden="true" className="text-[#ff6a3d]">
                  -&gt;
                </span>
              </a>
            )}
          </motion.div>
        </div>
      </div>

      {/* Full-Width Consultation Banner */}
      <div className="group relative h-[320px] sm:h-[440px] lg:h-[540px] w-full overflow-hidden bg-[#181b20]">
        <img
          src={imageSrc}
          alt={imageAlt}
          className={`h-full w-full object-cover ${objectPosition} transition-transform duration-700 ease-out group-hover:scale-[1.02]`}
        />

        {/* Subtle editorial vignette to keep the bottom edge grounded */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/35 via-black/10 to-transparent"
        />
      </div>
    </section>
  );
}