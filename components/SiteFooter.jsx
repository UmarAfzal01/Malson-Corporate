"use client";

import Link from "next/link";
import { motion } from "framer-motion";

function MalsonLogoMark() {
  return (
    <div className="flex items-center gap-2.5 text-[#f4f2ee]">
      <svg
        viewBox="0 0 48 48"
        className="h-10 w-10 shrink-0"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="24" cy="24" r="21" stroke="currentColor" strokeWidth="2.2" />
        <path
          d="M12 31C16 21 24 15 35 12C30 18 28 24 29 33C25 28 21 27 16 33L12 31Z"
          fill="currentColor"
        />
      </svg>
      <span className="text-[16px] font-semibold tracking-[0.18em]">
        MALSON
      </span>
    </div>
  );
}

export default function SiteFooter({
  ctaHeading = "Protect What Matters Most Today and Tomorrow",
  ctaDescription = "From personal coverage to business risks, we help you secure the right insurance with clarity and confidence.",
  ctaLabel = "Contact us",
  ctaHref = "/contact",
  ctaImageSrc = "/images/person.avif",
  ctaImageAlt = "Person holding umbrella for protection",
  tagline = "Providing reliable and personalized insurance solutions.",
  mainPages = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Solutions", href: "/solutions" },
  ],
  supportPages = [
    { label: "Contact Us", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy-policy" },
  ],
  contact = {
    email: "info@malsonintl.com",
    phone: "+66 2 661 5757",
    addressLines: [
      "Vibulthani Bldg, 10th Floor,",
      "3195/15 Rama IV Rd,",
      "Khlong Tan, Khlong Toei,",
      "Bangkok 10110",
    ],
  },
  copyright = "© 2026 Malson Group. All rights reserved.",
}) {
  return (
    <footer className="w-full bg-[#233352] text-[#f4f2ee]">
      <div className="mx-auto max-w-[1280px] px-6 pt-12 pb-10 sm:px-10 sm:pt-16">
        {/* Floating Rounded White/Parchment CTA Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[22px] border border-[#dcd5c9] bg-[#f4f2ee] text-[#233352] shadow-[0_24px_60px_rgba(12,20,36,0.28)]"
        >
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            {/* Left Copy & CTA */}
            <div className="z-10 flex flex-col justify-center px-7 py-10 sm:px-12 sm:py-12 lg:col-span-7 lg:px-16 lg:py-14">
              <h2 className="max-w-[540px] text-[32px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#233352] sm:text-[44px] lg:text-[48px]">
                {ctaHeading}
              </h2>
              <p className="mt-4 max-w-[440px] text-[14px] leading-[1.6] text-[#4b586e] sm:text-[15px]">
                {ctaDescription}
              </p>
              <div className="mt-7">
                <Link
                  href={ctaHref}
                  className="inline-flex items-center justify-center rounded-[8px] bg-[#ff6a3d] px-6 py-3 text-[13px] font-medium text-white transition-colors duration-200 hover:bg-[#233352] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff6a3d]"
                >
                  {ctaLabel}
                </Link>
              </div>
            </div>

            {/* Right Visual (flush to bottom edge & scaled up) */}
            <div className="flex items-end justify-center pt-4 lg:col-span-5 lg:justify-end lg:pt-0 lg:pr-6">
              {ctaImageSrc ? (
                <img
                  src={ctaImageSrc}
                  alt={ctaImageAlt}
                  className="h-[310px] w-auto max-w-none self-end object-cover object-bottom select-none sm:h-[380px] lg:h-[430px] lg:origin-bottom lg:scale-105"
                />
              ) : null}
            </div>
          </div>
        </motion.div>

        {/* Footer Links & Contact Grid */}
        <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <MalsonLogoMark />
            <p className="mt-5 max-w-[260px] text-[13px] leading-[1.65] text-[#dcd5c9]">
              {tagline}
            </p>
          </div>

          {/* Main Pages */}
          <div className="lg:col-span-2">
            <h3 className="text-[13px] font-medium text-[#dcd5c9]/75">
              Main Pages
            </h3>
            <ul className="mt-4 space-y-3 text-[13px]">
              {mainPages.map((item) => (
                <li key={item.href + item.label}>
                  <Link
                    href={item.href}
                    className="text-[#f4f2ee] transition-colors hover:text-[#ff6a3d]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Pages */}
          <div className="lg:col-span-3">
            <h3 className="text-[13px] font-medium text-[#dcd5c9]/75">
              Support Pages
            </h3>
            <ul className="mt-4 space-y-3 text-[13px]">
              {supportPages.map((item) => (
                <li key={item.href + item.label}>
                  <Link
                    href={item.href}
                    className="text-[#f4f2ee] transition-colors hover:text-[#ff6a3d]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="text-[13px] font-medium text-[#dcd5c9]/75">
              Contact Info
            </h3>
            <div className="mt-4 space-y-4 text-[13px] leading-[1.55]">
              <div>
                <p className="text-[#dcd5c9]/75">Email:</p>
                <a
                  href={`mailto:${contact.email}`}
                  className="text-[#f4f2ee] hover:text-[#ff6a3d] hover:underline"
                >
                  {contact.email}
                </a>
              </div>
              <div>
                <p className="text-[#dcd5c9]/75">Phone:</p>
                <a
                  href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                  className="text-[#f4f2ee] hover:text-[#ff6a3d] hover:underline"
                >
                  {contact.phone}
                </a>
              </div>
              <div>
                <p className="text-[#dcd5c9]/75">Address:</p>
                <address className="not-italic text-[#f4f2ee]">
                  {contact.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-14 border-t border-[#dcd5c9]/15 pt-6 text-center text-[12px] text-[#dcd5c9]/85">
          {copyright}
        </div>
      </div>
    </footer>
  );
}