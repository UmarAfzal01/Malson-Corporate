"use client";

import { motion } from "framer-motion";

const DEFAULT_CARDS = [
  {
    id: "risk-governance",
    eyebrow: "01 / GOVERNANCE",
    title: "Industrial Risk & Compliance",
    description:
      "Structured audit readiness, safety frameworks, and operational controls built for multi-site manufacturing.",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=85",
    alt: "Engineer inspecting precision industrial hardware",
  },
  {
    id: "supply-intelligence",
    eyebrow: "02 / INTELLIGENCE",
    title: "Granular Telemetry & Forecasting",
    description:
      "Real-time throughput monitoring, supplier exposure mapping, and predictive variance modeling across corridors.",
    image:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=85",
    alt: "Leadership briefing with operations metrics",
  },
  {
    id: "capital-advisory",
    eyebrow: "03 / ADVISORY",
    title: "Institutional Brokerage & Scale",
    description:
      "Cross-border contract structuring, capital allocation, and executive execution for enterprise expansion.",
    image:
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=85",
    alt: "Executive strategy review in modern boardroom",
  },
];

function HoverDetailCard({ card, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      tabIndex={0}
      className="group relative aspect-[3/3.5] w-full overflow-hidden bg-[#233352] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff6a3d]"
    >
      {/* Pure Full-Bleed Image at Rest */}
      <img
        src={card.image}
        alt={card.alt}
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 group-focus-visible:scale-105"
      />

      {/* Flush Edge-to-Edge White Details Panel on Hover / Focus */}
      <div className="min-h-[250px] pointer-events-none absolute inset-x-0 bottom-0 z-20 translate-y-full border-t border-[#dcd5c9] bg-white p-6 sm:p-8 text-[#233352] transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-focus-visible:translate-y-0">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#ff6a3d]">
            {card.eyebrow}
          </span>
          <span aria-hidden="true" className="h-[2px] w-6 bg-[#233352]" />
        </div>

        <h3 className="mt-3 text-[22px] sm:text-[25px] font-medium leading-[1.15] tracking-[-0.025em] text-[#233352]">
          {card.title}
        </h3>

        <p className="mt-3 text-[13px] sm:text-[14px] leading-[1.6] text-[#4c5564]">
          {card.description}
        </p>
      </div>
    </motion.article>
  );
}

export default function CapabilitiesCardsSection({
  eyebrow = "CAPABILITIES",
  heading = "Engineered for measurable execution.",
  cards = DEFAULT_CARDS,
}) {
  return (
    <section className="w-full bg-white text-[#233352]">
      {/* Section Header */}
      <div className="mx-auto max-w-[1360px] px-6 py-16 sm:px-10 sm:py-20">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#ff6a3d]">
          {eyebrow}
        </p>
        <h2 className="mt-3 text-[34px] sm:text-[48px] lg:text-[54px] font-medium leading-[1.06] tracking-[-0.03em] text-[#233352]">
          {heading}
        </h2>
      </div>

      {/* Edge-to-Edge 3-Column Grid with Minimal Seam */}
      <div className="grid w-full grid-cols-1 gap-[2px] bg-[#f4f2ee] md:grid-cols-3 sm:gap-1">
        {cards.slice(0, 3).map((card, index) => (
          <HoverDetailCard key={card.id || card.title} card={card} index={index} />
        ))}
      </div>
    </section>
  );
}