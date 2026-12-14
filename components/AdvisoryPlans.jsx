'use client';

import { motion } from 'framer-motion';

const SERVICE_COLUMNS = [
  {
    id: 'supply-chain',
    title: 'Supply Chain',
    description:
      'These agencies are typically staffed with professionals who have specialized knowledge, skills, and experience',
    href: '#contact',
    icon: (
      <svg
        width="54"
        height="54"
        viewBox="0 0 56 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-[#B89672]"
      >
        {/* Pie / Sector Chart Icon */}
        <circle cx="28" cy="28" r="17" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M28 11V28L40 40"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M28 28L12.5 34"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    description:
      'These agencies are typically staffed with professionals who have specialized knowledge, skills, and experience',
    href: '#contact',
    icon: (
      <svg
        width="54"
        height="54"
        viewBox="0 0 56 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-[#B89672]"
      >
        {/* Bar + Trend Line Icon */}
        <path
          d="M12 42H44"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <rect x="15" y="31" width="4" height="11" stroke="currentColor" strokeWidth="1.4" />
        <rect x="23" y="25" width="4" height="17" stroke="currentColor" strokeWidth="1.4" />
        <rect x="31" y="28" width="4" height="14" stroke="currentColor" strokeWidth="1.4" />
        <rect x="39" y="21" width="4" height="21" stroke="currentColor" strokeWidth="1.4" />
        <path
          d="M17 24L25 17L33 21L41 13"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="17" cy="24" r="2" fill="currentColor" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="25" cy="17" r="2" fill="currentColor" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="33" cy="21" r="2" fill="currentColor" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="41" cy="13" r="2" fill="currentColor" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    ),
  },
  {
    id: 'sales-consulting',
    title: 'Sales Consulting',
    description:
      'These agencies are typically staffed with professionals who have specialized knowledge, skills, and experience',
    href: '#contact',
    icon: (
      <svg
        width="54"
        height="54"
        viewBox="0 0 56 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-[#B89672]"
      >
        {/* Target / Growth Rings with Nodes */}
        <circle cx="29" cy="29" r="14" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="29" cy="29" r="9.5" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="29" cy="29" r="4.5" stroke="currentColor" strokeWidth="1.4" />
        <path
          d="M15 15L25.5 25.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="19" cy="19" r="2.2" fill="currentColor" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="39" cy="19" r="2.2" fill="currentColor" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="19" cy="41" r="2.2" fill="currentColor" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    ),
  },
];

export default function AdvisoryPlans() {
  return (
    <section
      id="advisory"
      className="relative bg-white py-5 overflow-x-clip"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        {/* Centered Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-[560px] mx-auto"
        >
          <p className="text-[10.5px] md:text-[11px] font-medium uppercase tracking-[0.24em] text-[#B89672]">
            OUR PRICING PLANS
          </p>
          <h2 className="mt-4 text-[34px] sm:text-[44px] md:text-[50px] font-medium tracking-[-0.03em] leading-[1.12] text-[#171B19]">
            Choose the Plan that <br />
            Works for You
          </h2>
        </motion.div>

        {/* Three-Column Hoverable Card Grid */}
        <div className="mt-16 md:mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {SERVICE_COLUMNS.map((col, idx) => (
            <motion.div
              key={col.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group bg-white hover:bg-[#ECE8E0] transition-colors duration-300 px-8 py-12 sm:px-10 sm:py-14 flex flex-col items-center text-center"
            >
              <div className="h-[60px] flex items-center justify-center">
                {col.icon}
              </div>

              <h3 className="mt-6 text-[22px] sm:text-[24px] font-medium tracking-[-0.02em] text-[#171B19]">
                {col.title}
              </h3>

              <p className="mt-4 text-[13px] sm:text-[13.5px] leading-[1.7] text-[#4E5450] max-w-[260px]">
                {col.description}
              </p>

              <a
                href={col.href}
                className="mt-7 inline-flex items-center justify-center rounded-full border border-[#171B19]/60 px-5 py-2 text-[11.5px] font-medium text-[#171B19] group-hover:border-[#171B19] hover:bg-[#171B19] hover:text-white transition-colors duration-300"
              >
                Read More
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}