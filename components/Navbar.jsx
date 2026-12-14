'use client';

import { useState, useEffect } from 'react';
import { ChevronDown, ShoppingBag, Search, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const menuItems = [
    { label: 'Home', href: '#home', hasCaret: true },
    { label: 'About', href: '#about', hasCaret: true },
    { label: 'Companies', href: '#companies', hasCaret: true },
    { label: 'Sectors', href: '#sectors', hasCaret: true },
    { label: 'Advisory', href: '#advisory', hasCaret: true },
    { label: 'Contacts', href: '#contact', hasCaret: false },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_1px_12px_rgba(0,0,0,0.05)] py-4 md:py-5'
          : 'bg-white/85 backdrop-blur-[2px] py-6 md:py-7'
      }`}
    >
      <div className="max-w-[1520px] mx-auto px-6 md:px-10 flex items-center justify-between gap-6">
        {/* Left Brand Mark + Larger MALSON Wordmark */}
        <a href="#home" className="flex items-center gap-3.5 group shrink-0">
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            className="text-[#161A18] group-hover:text-[#163828] transition-colors shrink-0"
          >
            <path
              d="M12 21L3.5 12.5C1.5 10.5 1.5 7.2 3.5 5.2C5.5 3.2 8.8 3.2 10.8 5.2L12 6.4L13.2 5.2C15.2 3.2 18.5 3.2 20.5 5.2C22.5 7.2 22.5 10.5 20.5 12.5L12 21Z"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
          </svg>
          <span className="text-[17px] md:text-[19px] font-semibold tracking-[0.22em] uppercase text-[#161A18]">
            MALSON
          </span>
        </a>

        {/* Center Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-11 text-[15px] lg:text-[16px] font-medium text-[#232825]">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="inline-flex items-center gap-1.5 hover:text-[#163828] transition-colors whitespace-nowrap"
            >
              <span>{item.label}</span>
              {item.hasCaret && (
                <ChevronDown className="w-4 h-4 text-[#7D8580] mt-[1px]" />
              )}
            </a>
          ))}
        </nav>

        {/* Right Utility Icons */}
        <div className="flex items-center gap-5 md:gap-7 text-[#1A1F1C] shrink-0">
          <a
            href="#companies"
            aria-label="Group Portfolio"
            className="hover:text-[#163828] transition-colors"
          >
            <ShoppingBag className="w-[22px] h-[22px] md:w-[23px] md:h-[23px] stroke-[1.65]" />
          </a>
          <button
            type="button"
            aria-label="Search"
            className="hover:text-[#163828] transition-colors"
          >
            <Search className="w-[22px] h-[22px] md:w-[23px] md:h-[23px] stroke-[1.65]" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
            className="hover:text-[#163828] transition-colors"
          >
            {mobileOpen ? (
              <X className="w-[24px] h-[24px] md:w-[26px] md:h-[26px] stroke-[1.75]" />
            ) : (
              <Menu className="w-[24px] h-[24px] md:w-[26px] md:h-[26px] stroke-[1.75]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile / Drawer Nav */}
      {mobileOpen && (
        <div className="bg-white border-t border-black/[0.06] px-6 md:px-10 py-6 flex flex-col gap-4 text-[16px] font-medium text-[#1A1F1C]">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="hover:text-[#163828] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}