function ForgeStar({ className = "h-12 w-12 sm:h-16 sm:w-16 text-brand-accent" }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="currentColor"
      aria-hidden="true"
      className={`shrink-0 animate-star-spin ${className}`}
    >
      <path d="M24 2c1.8 11.4 8.6 18.2 20 20-11.4 1.8-18.2 8.6-20 20-1.8-11.4-8.6-18.2-20-20 11.4-1.8 18.2-8.6 20-20Z" />
    </svg>
  );
}

function MarqueeTrack({ label, textClassName, starClassName }) {
  const items = Array.from({ length: 6 });

  return (
    <div className="flex shrink-0 items-center">
      {items.map((_, idx) => (
        <div key={idx} className="flex items-center">
          <span
            className={`px-7 sm:px-11 text-[72px] sm:text-[116px] lg:text-[140px] font-medium uppercase leading-none tracking-tight ${textClassName}`}
          >
            {label}
          </span>
          <ForgeStar className={starClassName} />
        </div>
      ))}
    </div>
  );
}

export default function ForgeMarquee() {
  return (
    <section className="overflow-hidden border-y border-black/5 bg-white py-12 sm:py-16 select-none">
      {/* Row 1: Right -> Left */}
      <div className="overflow-hidden">
        <div className="animate-marquee-left hover:[animation-play-state:paused]">
          <MarqueeTrack
            label="METAL"
            textClassName="text-brand-accent"
            starClassName="h-11 w-11 sm:h-16 sm:w-16 text-brand-accent"
          />
          <MarqueeTrack
            label="METAL"
            textClassName="text-brand-accent"
            starClassName="h-11 w-11 sm:h-16 sm:w-16 text-brand-accent"
          />
        </div>
      </div>

      {/* Row 2: Left -> Right */}
      <div className="mt-3 sm:mt-5 overflow-hidden">
        <div className="animate-marquee-right hover:[animation-play-state:paused]">
          <MarqueeTrack
            label="MASTERY"
            textClassName="text-heading"
            starClassName="h-11 w-11 sm:h-16 sm:w-16 text-brand-accent"
          />
          <MarqueeTrack
            label="MASTERY"
            textClassName="text-heading"
            starClassName="h-11 w-11 sm:h-16 sm:w-16 text-brand-accent"
          />
        </div>
      </div>
    </section>
  );
}