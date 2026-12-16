'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, X } from 'lucide-react';
import Navbar from '@/components/Navbar';
import EngagementModelsAndFooter from '@/components/EngagementModelsAndFooter';

const COMPANIES = [
  {
    id: 'all',
    code: '00',
    name: 'All Group Work',
    sector: 'Diversified Industrial & Trading Portfolio',
    location: 'Pakistan & UAE',
    summary:
      'A unified view of infrastructure supply, turnkey engineering, HVAC distribution, international trade, and structural steel operations across MALSON group companies.',
    images: [
      {
        src: '/images/work/01.jpeg',
        caption: 'Pakistan Railways Supply & Contracting',
        company: 'Maqsood Brothers',
        span: 'md:col-span-7 md:row-span-2 min-h-[340px] md:min-h-[540px]',
      },
      {
        src: '/images/work/02.jpeg',
        caption: 'Turnkey Industrial Engineering & Fabrication',
        company: 'FM Enterprises',
        span: 'md:col-span-5 md:row-span-1 min-h-[250px]',
      },
      {
        src: '/images/work/03.jpeg',
        caption: 'Commercial HVAC & Refrigeration Systems',
        company: 'Usman Enterprises',
        span: 'md:col-span-5 md:row-span-1 min-h-[250px]',
      },
      {
        src: '/images/work/04.jpeg',
        caption: 'Cross-Border Trade & Financial Structuring',
        company: 'Malik & Malik Trading DWC LLC',
        span: 'md:col-span-4 md:row-span-1 min-h-[280px]',
      },
      {
        src: '/images/work/05.jpeg',
        caption: 'Structural Steel & Raw Material Processing',
        company: 'Najum Iron & Steel Trading Co.',
        span: 'md:col-span-4 md:row-span-1 min-h-[280px]',
      },
      {
        src: '/images/work/06.jpeg',
        caption: 'Heavy Equipment & Rolling Stock Components',
        company: 'Maqsood Brothers',
        span: 'md:col-span-4 md:row-span-1 min-h-[280px]',
      },
    ],
  },
  {
    id: 'usman-enterprises',
    code: '01',
    name: 'Usman Enterprises',
    sector: 'Industrial HVAC & Refrigeration Distribution',
    location: 'Lahore & Nationwide',
    summary:
      'Specialized distribution of industrial HVAC units, cold-chain refrigeration systems, and precision engineering components for commercial and manufacturing facilities.',
    images: [
      {
        src: '/images/work/01.jpeg',
        caption: 'Industrial Chiller & Air Handling Installations',
        company: 'Usman Enterprises',
        span: 'md:col-span-8 md:row-span-2 min-h-[340px] md:min-h-[520px]',
      },
      {
        src: '/images/work/02.jpeg',
        caption: 'Cold-Chain & Refrigeration Distribution',
        company: 'Usman Enterprises',
        span: 'md:col-span-4 md:row-span-1 min-h-[250px]',
      },
      {
        src: '/images/work/03.jpeg',
        caption: 'Precision Engineering & Airflow Components',
        company: 'Usman Enterprises',
        span: 'md:col-span-4 md:row-span-1 min-h-[250px]',
      },
      {
        src: '/images/work/04.jpeg',
        caption: 'Facility Commissioning & Technical Support',
        company: 'Usman Enterprises',
        span: 'md:col-span-12 md:row-span-1 min-h-[260px] md:min-h-[320px]',
      },
    ],
  },
  {
    id: 'najum-iron-steel',
    code: '02',
    name: 'Najum Iron & Steel Trading Co.',
    sector: 'Structural Steel, Sheet Imports & Processing',
    location: 'Pakistan',
    summary:
      'High-grade structural steel sourcing, heavy sheet imports, and custom raw material processing engineered for large-scale construction and industrial fabrication.',
    images: [
      {
        src: '/images/work/05.jpeg',
        caption: 'Structural Steel Beams & Heavy Plate Inventory',
        company: 'Najum Iron & Steel Trading Co.',
        span: 'md:col-span-6 md:row-span-2 min-h-[340px] md:min-h-[520px]',
      },
      {
        src: '/images/work/06.jpeg',
        caption: 'Coil & Sheet Import Logistics',
        company: 'Najum Iron & Steel Trading Co.',
        span: 'md:col-span-6 md:row-span-1 min-h-[250px]',
      },
      {
        src: '/images/work/07.jpeg',
        caption: 'Precision Cutting & Raw Material Processing',
        company: 'Najum Iron & Steel Trading Co.',
        span: 'md:col-span-3 md:row-span-1 min-h-[250px]',
      },
      {
        src: '/images/work/08.jpeg',
        caption: 'Industrial Grade Metallurgy & Testing',
        company: 'Najum Iron & Steel Trading Co.',
        span: 'md:col-span-3 md:row-span-1 min-h-[250px]',
      },
    ],
  },
  {
    id: 'maqsood-brothers',
    code: '03',
    name: 'Maqsood Brothers',
    sector: 'Government Supply, Contracting & Pakistan Railways',
    location: 'Pakistan',
    summary:
      'Long-standing public-sector contracting and certified technical supply partner supporting Pakistan Railways infrastructure, rolling stock, and track modernization.',
    images: [
      {
        src: '/images/work/07.jpeg',
        caption: 'Pakistan Railways Rolling Stock & Track Supply',
        company: 'Maqsood Brothers',
        span: 'md:col-span-7 md:row-span-2 min-h-[340px] md:min-h-[520px]',
      },
      {
        src: '/images/work/08.jpeg',
        caption: 'Public Infrastructure & Government Contracting',
        company: 'Maqsood Brothers',
        span: 'md:col-span-5 md:row-span-1 min-h-[250px]',
      },
      {
        src: '/images/work/01.jpeg',
        caption: 'Heavy Railway Engineering Assemblies',
        company: 'Maqsood Brothers',
        span: 'md:col-span-5 md:row-span-1 min-h-[250px]',
      },
    ],
  },
  {
    id: 'fm-enterprises',
    code: '04',
    name: 'FM Enterprises',
    sector: 'Turnkey Engineering, Manufacturing & Maintenance',
    location: 'Pakistan',
    summary:
      'End-to-end turnkey mechanical engineering, custom industrial manufacturing, and preventive plant maintenance for high-output operations.',
    images: [
      {
        src: '/images/work/02.jpeg',
        caption: 'Turnkey Plant Engineering & Assembly',
        company: 'FM Enterprises',
        span: 'md:col-span-5 md:row-span-2 min-h-[340px] md:min-h-[520px]',
      },
      {
        src: '/images/work/03.jpeg',
        caption: 'Custom Industrial Manufacturing Line',
        company: 'FM Enterprises',
        span: 'md:col-span-7 md:row-span-1 min-h-[250px]',
      },
      {
        src: '/images/work/04.jpeg',
        caption: 'Scheduled Industrial Maintenance & Overhaul',
        company: 'FM Enterprises',
        span: 'md:col-span-7 md:row-span-1 min-h-[250px]',
      },
    ],
  },
  {
    id: 'malik-trading-dubai',
    code: '05',
    name: 'Malik & Malik Trading DWC LLC (Dubai)',
    sector: 'International Trade & Offshore Financial Structuring',
    location: 'Dubai South (DWC), UAE',
    summary:
      'Cross-border commodity trading, global procurement corridors, and offshore financial structuring connecting regional industries with international markets.',
    images: [
      {
        src: '/images/work/05.jpeg',
        caption: 'Dubai South Global Logistics & Trade Hub',
        company: 'Malik & Malik Trading DWC LLC (Dubai)',
        span: 'md:col-span-8 md:row-span-2 min-h-[340px] md:min-h-[520px]',
      },
      {
        src: '/images/work/06.jpeg',
        caption: 'International Commodity & Supply Procurement',
        company: 'Malik & Malik Trading DWC LLC (Dubai)',
        span: 'md:col-span-4 md:row-span-1 min-h-[250px]',
      },
      {
        src: '/images/work/07.jpeg',
        caption: 'Offshore Trade & Financial Structuring',
        company: 'Malik & Malik Trading DWC LLC (Dubai)',
        span: 'md:col-span-4 md:row-span-1 min-h-[250px]',
      },
    ],
  },
];

export default function WorkCollagePage() {
  const [selectedId, setSelectedId] = useState('usman-enterprises');
  const [lightboxItem, setLightboxItem] = useState(null);

  const activeCompany =
    COMPANIES.find((c) => c.id === selectedId) || COMPANIES[0];


    return (
        <>
      <Navbar />
<main className="min-h-screen bg-[#F7F8F7] text-[#171B19] pt-24 pb-24">
      <div className="max-w-[1540px] mx-auto px-5 sm:px-8 md:px-12">
        {/* Top Back Link & Section Kicker */}
        {/* <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#163828]/12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.16em] text-[#163828] hover:opacity-70 transition-opacity"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Home
          </Link>

          <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#78807C]">
            MALSON GROUP — SELECTED WORK & OPERATIONS
          </span>
        </div> */}

        {/* Interactive Company Title Selector at the Top */}
        <div className="mt-8 md:mt-10">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#78807C] mb-4">
            SELECT GROUP COMPANY
          </p>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            {COMPANIES.map((company) => {
              const isSelected = company.id === activeCompany.id;
              return (
                <button
                  key={company.id}
                  type="button"
                  onClick={() => setSelectedId(company.id)}
                  className={`group inline-flex items-center gap-2.5 rounded-full px-4 sm:px-5 py-2.5 text-[12px] sm:text-[13px] font-medium transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? 'bg-[#163828] text-white shadow-[0_10px_24px_rgba(22,56,40,0.2)]'
                      : 'bg-white text-[#171B19] border border-[#163828]/15 hover:border-[#163828] hover:text-[#163828]'
                  }`}
                >
                  <span
                    className={`text-[10px] tracking-widest ${
                      isSelected ? 'text-white/75' : 'text-[#78807C]'
                    }`}
                  >
                    {company.code}
                  </span>
                  <span>{company.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Company Editorial Header */}
        <AnimatePresence mode="wait">
          <motion.header
            key={activeCompany.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 md:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end"
          >
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#163828]">
                <span>{activeCompany.sector}</span>
                <span className="text-[#163828]/30">•</span>
                <span className="text-[#78807C]">{activeCompany.location}</span>
              </div>

              <h1 className="mt-3 text-[36px] sm:text-[52px] md:text-[66px] font-medium tracking-[-0.03em] leading-[1.04] text-[#163828]">
                {activeCompany.name}
              </h1>
            </div>

            <div className="lg:col-span-4">
              <p className="text-[14px] sm:text-[15px] leading-[1.68] text-[#4A524E]">
                {activeCompany.summary}
              </p>
            </div>
          </motion.header>
        </AnimatePresence>

        {/* Asymmetrical Editorial Photo Collage */}
        <AnimatePresence mode="wait">
          <motion.section
            key={`collage-${activeCompany.id}`}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            aria-label={`${activeCompany.name} work collage`}
            className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-12 gap-3.5 sm:gap-4"
          >
            {activeCompany.images.map((item, index) => (
              <motion.figure
                key={`${activeCompany.id}-${item.src}-${index}`}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                onClick={() => setLightboxItem(item)}
                className={`group relative overflow-hidden rounded-2xl bg-[#E4E8E5] cursor-zoom-in ${item.span}`}
              >
                <img
                  src={item.src}
                  alt={item.caption}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Subtle Hover Scrim & Caption */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-85 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 text-[#163828] flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <ArrowUpRight className="w-4 h-4" />
                </div>

                <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4 text-white">
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-white/75">
                      {item.company}
                    </span>
                    <span className="mt-1 block text-[15px] sm:text-[17px] font-medium leading-snug">
                      {item.caption}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-white/70">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </figcaption>
              </motion.figure>
            ))}
          </motion.section>
        </AnimatePresence>
      </div>

      {/* Fullscreen Lightbox Modal on Image Click */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full bg-[#111513] rounded-2xl overflow-hidden shadow-2xl border border-white/10"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close preview"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 text-white hover:bg-[#163828] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <img
                src={lightboxItem.src}
                alt={lightboxItem.caption}
                className="w-full max-h-[75svh] object-contain bg-black"
              />

              <div className="px-6 py-4 flex flex-wrap items-center justify-between gap-2 text-white">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-white/65">
                    {lightboxItem.company}
                  </p>
                  <p className="text-[15px] font-medium mt-0.5">
                    {lightboxItem.caption}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
    <EngagementModelsAndFooter/>
 </>
  );
}