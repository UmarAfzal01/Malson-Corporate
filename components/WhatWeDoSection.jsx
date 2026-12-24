"use client";

import { useState } from "react";

const TEAM = [
  {
    id: "peter",
    name: "Peter Bowman",
    role: "Chief engineer",
    quote:
      "Metalwork, craftsmanship, and equipment parts forged with passion, precision, expertise and care.",
    highlight: "care.",
    image:
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=900&q=80",
    alt: "Peter Bowman, Chief engineer in hard hat",
    socials: [
      { label: "Facebook", glyph: "f", href: "#contact" },
      { label: "X", glyph: "X", href: "#contact" },
      { label: "Dribbble", glyph: "●", href: "#contact" },
      { label: "Instagram", glyph: "◎", href: "#contact" },
    ],
  },
  {
    id: "natalie",
    name: "Natalie Jones",
    role: "Blacksmith",
    quote:
      "Metalwork, craftsmanship, and equipment parts forged with passion, precision, expertise and care.",
    highlight: "care.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80",
    alt: "Natalie Jones, Blacksmith",
    socials: [
      { label: "Facebook", glyph: "f", href: "#contact" },
      { label: "X", glyph: "X", href: "#contact" },
      { label: "Dribbble", glyph: "●", href: "#contact" },
      { label: "Instagram", glyph: "◎", href: "#contact" },
    ],
  },
  {
    id: "marcus",
    name: "Marcus Reid",
    role: "Lead fabricator",
    quote:
      "Metalwork, craftsmanship, and equipment parts forged with passion, precision, expertise and care.",
    highlight: "care.",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=80",
    alt: "Marcus Reid, Lead fabricator",
    socials: [
      { label: "Facebook", glyph: "f", href: "#contact" },
      { label: "X", glyph: "X", href: "#contact" },
      { label: "Dribbble", glyph: "●", href: "#contact" },
      { label: "Instagram", glyph: "◎", href: "#contact" },
    ],
  },
];

export default function WhatWeDoSection() {
  const [activeIndex, setActiveIndex] = useState(1);
  const activeMember = TEAM[activeIndex];

  const beforeHighlight = activeMember.quote.replace(activeMember.highlight, "");

  return (
    <section className="bg-brand-primary pt-24 pb-20 text-white sm:pt-28 sm:pb-24">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-[44px]">
        <div className="mx-auto max-w-[820px] text-center">
          <p className="text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.22em] text-white/80">
            What we do
          </p>
          <h2 className="mt-5 text-[34px] sm:text-[50px] lg:text-[56px] font-bold leading-[1.12] tracking-tight text-white">
            {beforeHighlight}
            <span className="border-b-[3px] border-brand-accent pb-0.5 text-white">
              {activeMember.highlight}
            </span>
          </h2>
          <p className="mt-7 text-[15px] sm:text-[16px] font-semibold text-white">
            {activeMember.name}
          </p>
          <p className="mt-1 text-[13px] sm:text-[14px] text-white/60">
            {activeMember.role}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TEAM.map((member, index) => {
            const isActive = index === activeIndex;

            return (
              <button
                key={member.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                onMouseEnter={() => setActiveIndex(index)}
                className="group relative aspect-[4/3.55] w-full overflow-hidden bg-brand-primary text-left focus:outline-none"
              >
                <img
                  src={member.image}
                  alt={member.alt}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />

                {/* Blue gradient overlay on the active/hovered card */}
                <div
                  className={`absolute inset-0 transition-opacity duration-300 ${
                    isActive
                      ? "bg-gradient-to-t from-brand-accent/95 via-brand-accent/45 to-transparent opacity-100"
                      : "bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-70 group-hover:opacity-90"
                  }`}
                />

                {/* Bottom-left member details + social row */}
                <div
                  className={`absolute inset-x-0 bottom-0 p-6 sm:p-7 transition-all duration-300 ${
                    isActive
                      ? "translate-y-0 opacity-100"
                      : "translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100"
                  }`}
                >
                  <p className="text-[18px] sm:text-[20px] font-bold text-white">
                    {member.name}
                  </p>
                  <p className="mt-0.5 text-[13px] text-white/85">
                    {member.role}
                  </p>
                  <div className="mt-4 flex items-center gap-4 text-[13px] font-semibold text-white/95">
                    {member.socials.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        aria-label={`${member.name} on ${item.label}`}
                        onClick={(e) => e.stopPropagation()}
                        className="transition-opacity hover:opacity-70"
                      >
                        {item.glyph}
                      </a>
                    ))}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}