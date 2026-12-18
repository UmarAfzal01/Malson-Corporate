// app/page.jsx  (Next.js App Router, Tailwind CSS)

import ContactMapSection from "./ContactMapSection";
import ForgeMarquee from "./ForgeMarquee";
import ForgeVideoSection from "./ForgeVideoSection";
import WhatWeDoSection from "./WhatWeDoSection";

const PH =
  "data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%274%27%20height=%274%27%3E%3Crect%20width=%274%27%20height=%274%27%20fill=%27%233a3a40%27/%3E%3C/svg%3E";

const unsplash = (id, w = 1600) =>
  id ? `https://unsplash.com/photos/${id}/download?force=true&w=${w}` : PH;

const IMG = {
  hero: unsplash("Ph91BWtr3mI", 2000),
  forgeA: unsplash("Z0VMf1Hozbw", 1200),
  forgeB: unsplash("nhtXRn7TN8s", 1200),
  video: unsplash("2mbXuLbudI8", 2000),
  fab1: unsplash("j6BxDdWqyTo", 1200),
  fab2: unsplash("SVfXlChg9HI", 1200),
  team1: unsplash("zWOgsj3j0wA", 1000),
  team2: unsplash("YMmVfc0zpnY", 1000),
  team3: unsplash("eVvPWiXZr0Y", 1000),
  map: PH,
};

const products = [
  {
    title: "Metal sheets",
    desc: "Sed do eiusm od tempor",
    icon: (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-14 w-14"
      >
        <ellipse cx="26" cy="34" rx="11" ry="15" transform="rotate(15 26 34)" />
        <ellipse cx="26" cy="34" rx="6" ry="9" transform="rotate(15 26 34)" />
        <path d="M29 19.5c8 2.2 12 9.5 10 17.5s-9 13-16 11" />
        <path d="M35 21.5L47 25c6 2 8 9 6 16s-8 10.5-14 9l-12-3.5" />
        <path d="M24 48.5l22-1 9-10" />
      </svg>
    ),
  },
  {
    title: "Metal pipes",
    desc: "Sed do eiusm od tempor",
    icon: (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-14 w-14"
      >
        <rect
          x="14"
          y="29"
          width="26"
          height="6"
          rx="3"
          transform="rotate(-45 14 29)"
        />
        <circle cx="16.5" cy="28.5" r="2.5" />
        <rect
          x="20"
          y="37"
          width="28"
          height="6"
          rx="3"
          transform="rotate(-45 20 37)"
        />
        <circle cx="22.5" cy="36.5" r="2.5" />
        <rect
          x="28"
          y="45"
          width="24"
          height="6"
          rx="3"
          transform="rotate(-45 28 45)"
        />
        <circle cx="30.5" cy="44.5" r="2.5" />
        <path d="M18 46l18-18M27 51l20-20" />
      </svg>
    ),
  },
  {
    title: "Building materials",
    desc: "Sed do eiusm od tempor",
    icon: (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-14 w-14"
      >
        {/* Top left beam */}
        <path d="M16 26l14-12h8v8L24 34h-8z" />
        <path d="M16 26h8v8M24 26l14-12" />
        {/* Top right beam */}
        <path d="M28 28l14-12h8v8L36 36h-8z" />
        <path d="M28 28h8v8M36 28l14-12" />
        {/* Bottom left beam */}
        <path d="M14 40l14-12h8v8L22 48h-8z" />
        <path d="M14 40h8v8M22 40l14-12" />
        {/* Bottom right beam */}
        <path d="M28 40l14-12h8v8L36 48h-8z" />
        <path d="M28 40h8v8M36 40l14-12" />
      </svg>
    ),
  },
  {
    title: "Spare parts",
    desc: "Sed do eiusm od tempor",
    icon: (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-14 w-14"
      >
        <path d="M20 44c-4-4-2-10 4-13s12-1 14 4-2 10-8 11-11-3-10-9 6-12 12-13 11 2 11 7-4 10-10 11-11-2-10-8 5-12 11-13 10 1 11 6" />
        <path d="M16 42l4 4M44 18l4 4" />
      </svg>
    ),
  },
];

const skills = [
  { name: "Tools", value: 80 },
  { name: "Parts", value: 90 },
  { name: "Decor", value: 85 },
];

const partners = [
  {
    name: "Siemens",
    desc: "Adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    logo: (
      <span className="text-[28px] font-extrabold tracking-tight">SIEMENS</span>
    ),
  },
  {
    name: "Shell",
    desc: "Adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    logo: (
      <svg
        viewBox="0 0 64 56"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-12 w-12"
        aria-hidden="true"
      >
        <path d="M32 6c-12 0-22 9-22 21 0 9 5 17 12 21l2 4h16l2-4c7-4 12-12 12-21 0-12-10-21-22-21z" />
        <path d="M32 52V10M24 51L17 18M40 51l7-33M18 44L10 27M46 44l8-17" />
      </svg>
    ),
  },
  {
    name: "Schneider",
    desc: "Adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    logo: (
      <div className="flex flex-col leading-none">
        <span className="text-[24px] font-extrabold tracking-tight">
          Schneider
        </span>
        <span className="mt-0.5 pl-9 text-[12px] font-bold tracking-wide">
          Electric
        </span>
      </div>
    ),
  },
];

const team = [IMG.team1, IMG.team2, IMG.team3];

const Eyebrow = ({ children, className = "" }) => (
  <p
    style={{ fontSize: "clamp(14px, 1.15vw, 18px)" }}
    className={`font-semibold uppercase tracking-[0.2em] ${className}`}
  >
    {children}
  </p>
);

export default function MetalworkPage() {
  return (
    <main className="overflow-x-hidden bg-[#1c1c20] font-sans text-white">
      <style>{`
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .marquee-track { animation: marquee 25s linear infinite; }
      `}</style>

      {/* ================= HERO (100svh) ================= */}
      <section className="relative h-[100svh] min-h-[600px] w-full overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${IMG.hero})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-[#1c1c20]" />

        <div className="relative z-10 flex h-full w-full flex-col justify-end px-6 sm:px-[48px] pb-12 sm:pb-[88px]">
          <div className="w-full max-w-[1140px]">
            <h1
              style={{ fontSize: "clamp(48px, 6.6vw, 98px)" }}
              className="font-semibold uppercase leading-[1.05] tracking-tight"
            >
              Metalwork masters:
              <br />
              crafting excellence
            </h1>

            <div className="mt-7 flex items-start gap-6 sm:gap-8 sm:pl-[28px]">
              <span
                style={{ fontSize: "clamp(28px, 2.6vw, 40px)" }}
                className="mt-0.5 font-light leading-none"
              >
                ↓
              </span>
              <p
                style={{ fontSize: "clamp(16px, 1.3vw, 20px)" }}
                className="max-w-[480px] leading-[1.6] text-white/90"
              >
                Dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas
                sit aspernatur aut odit aut fugit sed quia.
              </p>
            </div>

            <button
              type="button"
              style={{ fontSize: "clamp(15px, 1.15vw, 18px)" }}
              className="sm:ml-[60px] mt-8 bg-[#ff6a3d] px-8 py-4 font-semibold text-white"
            >
              Explore Now
            </button>
          </div>
        </div>
      </section>

      {/* ================= FORGING INNOVATION (100svh) ================= */}
      <section className="relative mx-auto flex min-h-[680px] h-[100svh] max-w-[1320px] flex-col lg:flex-row items-center justify-center gap-3 lg:gap-4 px-5 sm:px-8 py-6">
        {/* Left: Balanced "1995", Aligned "START IN", and Overlapping Images */}
        <div className="relative h-[620px] sm:h-[680px] w-full max-w-[660px] shrink-0">
          {/* Grouped 1995 + Start in — right-aligned flush with forgeB's right edge */}
          <div className="absolute left-0 top-0 z-10 flex w-[430px] sm:w-[580px] flex-col items-end">
            <h2 className="text-[84px] sm:text-[108px] font-semibold leading-none tracking-tight text-[#ff6a3d]">
              1995
            </h2>
            <span className="mt-1 text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.18em] text-[#ff6a3d]">
              Start in
            </span>
          </div>

          <img
            src={IMG.forgeA}
            alt="Glowing hot metal on anvil in forge"
            className="absolute left-0 top-[96px] sm:top-[106px] h-[315px] sm:h-[360px] w-[300px] sm:w-[390px] object-cover brightness-125"
          />
          <img
            src={IMG.forgeB}
            alt="Blacksmith forging metal on anvil"
            className="absolute left-[140px] sm:left-[195px] top-[220px] sm:top-[245px] h-[370px] sm:h-[420px] w-[290px] sm:w-[385px] object-cover"
          />
        </div>

        {/* Right: Larger Typography with Minimal Gap */}
        <div className="w-full max-w-[460px]">
          <p className="text-[13px] sm:text-[15px] font-semibold uppercase tracking-[0.2em] text-white">
            Forging innovation
          </p>
          <h3 className="mt-2 text-[42px] sm:text-[52px] font-semibold leading-[1.08] text-white">
            From raw metal to
            <br />
            masterpieces
          </h3>
          <p className="mt-3 text-[16px] sm:text-[18px] leading-[1.5] text-white/80">
            Sed ut perspiciatis unde omnis iste natus ut perspic iatis unde
            omnis iste perspiciatis ut perspiciatis unde omnis iste natus.
          </p>
          <p className="mt-3.5 text-[13px] sm:text-[15px] font-semibold uppercase tracking-wide text-white">
            MON-FRI 9 AM – 22 PM
          </p>
          <p className="mt-1 text-[13px] sm:text-[15px] font-semibold uppercase tracking-wide text-white">
            SATURDAY 9 AM – 20 PM
          </p>
          <button
            type="button"
            className="mt-4 bg-[#3d5afe] px-7 py-3.5 text-[14px] sm:text-[15px] font-semibold text-white"
          >
            About Us
          </button>
        </div>
      </section>

      {/* ================= PRODUCTS & SKILLS ================= */}
      <section className="bg-white py-[96px] text-[#1c1c20]">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-[44px]">
          <div className="mx-auto max-w-[700px] text-center">
            <p className="text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.2em] text-[#1c1c20]">
              Our products
            </p>
            <h2 className="mt-4 text-[36px] sm:text-[50px] font-bold leading-[1.12] tracking-tight text-[#1c1c20]">
              Shaping metal for
              <br />
              endless possibilities
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((p) => (
              <div
                key={p.title}
                className="group flex aspect-square flex-col items-center justify-center bg-[#f4f6f9] px-6 text-center transition-colors hover:bg-[#ebeff4]"
              >
                <span className="text-[#ff6a3d] transition-transform duration-300 group-hover:-translate-y-1">
                  {p.icon}
                </span>
                <h4 className="mt-6 text-[20px] font-bold tracking-tight text-[#1c1c20]">
                  {p.title}
                </h4>
                <p className="mt-2 text-[14px] text-[#6b7280]">{p.desc}</p>
                <div className="mt-6 flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#c9cfd8]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#c9cfd8]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#c9cfd8]" />
                </div>
              </div>
            ))}
          </div>

          {/* About us / skills */}
          <div className="mt-28 grid grid-cols-1 items-end gap-14 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.2em] text-[#4b5563]">
                About us
              </p>
              <h3 className="mt-4 text-[40px] sm:text-[54px] font-bold leading-[1.08] tracking-tight text-[#1c1c20]">
                Strength skill
              </h3>
              <p className="mt-6 max-w-[490px] text-[15px] sm:text-[16px] leading-[1.7] text-[#6b7280]">
                Sed ut perspiciatis unde omnis iste natus ut perspic iatis unde
                omnis iste perspiciatis ut perspiciatis unde omnis iste natus.
              </p>

              <div className="mt-12 flex items-center gap-4">
                <a
                  href="mailto:info@example.com"
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f4f6f9] text-[#1c1c20] transition-colors hover:bg-[#e7ebf0]"
                  aria-label="Email info@example.com"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                </a>
                <a
                  href="mailto:info@example.com"
                  className="text-[16px] font-medium text-[#1c1c20] hover:underline"
                >
                  info@example.com
                </a>
              </div>
            </div>

            <div className="space-y-9 lg:pb-2">
              {skills.map((s) => (
                <div key={s.name}>
                  <div className="relative mb-3 flex items-center text-[16px] font-bold text-[#1c1c20]">
                    <span>{s.name}</span>
                    <span
                      className="absolute -translate-x-full tabular-nums"
                      style={{ left: `${s.value}%` }}
                    >
                      {s.value}%
                    </span>
                  </div>
                  <div className="h-[5px] w-full overflow-hidden rounded-full bg-[#e6ecf2]">
                    <div
                      className="h-full rounded-full bg-[#2f55ff]"
                      style={{ width: `${s.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= VIDEO ================= */}
      <ForgeVideoSection
        src="https://videos.pexels.com/video-files/2715412/2715412-hd_1920_1080_30fps.mp4"
        poster={IMG.video}
      />

      {/* ================= PARTNERS / COOPERATION ================= */}
      <section className="bg-white py-[96px] text-[#1c1c20]">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-[44px]">
          <p className="text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.2em] text-[#4b5563]">
            Cooperation
          </p>
          <h2 className="mt-4 max-w-[540px] text-[40px] sm:text-[56px] font-bold leading-[1.08] tracking-tight text-[#1c1c20]">
            Check our best
            <br />
            clients &amp; partners
          </h2>

          <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-10">
            {partners.map((partner) => (
              <div key={partner.name} className="group flex flex-col">
                <div className="flex h-14 items-end text-[#c9cfd8] transition-colors duration-200 group-hover:text-[#1c1c20]">
                  {partner.logo}
                </div>
                <h3 className="mt-5 text-[24px] font-bold tracking-tight text-[#1c1c20]">
                  {partner.name}
                </h3>
                <p className="mt-3 max-w-[330px] text-[15px] leading-[1.6] text-[#6b7280]">
                  {partner.desc}
                </p>
                <a
                  href="#contact"
                  aria-label={`Learn more about ${partner.name}`}
                  className="mt-6 inline-flex w-fit items-center text-[#1c1c20] transition-transform duration-200 group-hover:translate-x-1"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                  >
                    <path d="M5 12h14" />
                    <path d="m13 6 6 6-6 6" />
                  </svg>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= MARQUEE ================= */}
      <ForgeMarquee />

      {/* ================= MODERN APPROACH ================= */}
      <section className="bg-white py-20 sm:py-[100px] text-[#1c1c20]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-12 px-6 sm:px-[44px] lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Tall Welder Photo */}
          <div className="lg:col-span-6">
            <img
              src={IMG.fab1}
              alt="Welder working on metal with bright sparks"
              className="aspect-[4/5] w-full max-w-[500px] object-cover"
            />
          </div>

          {/* Right Column: Copy + Bottom Grinder Photo */}
          <div className="flex flex-col lg:col-span-6 lg:pl-4">
            <p className="text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.2em] text-[#4b5563]">
              Modern approach
            </p>
            <h2 className="mt-4 text-[38px] sm:text-[52px] font-bold leading-[1.08] tracking-tight text-[#1c1c20]">
              Innovative solutions
              <br />
              in metal fabrication
            </h2>
            <p className="mt-5 max-w-[460px] text-[15px] sm:text-[16px] leading-[1.65] text-[#6b7280]">
              Sed ut perspiciatis unde omnis iste natus ut perspic iatis unde
              omnis iste perspiciatis ut perspiciatis unde omnis iste natus.
            </p>

            <div className="mt-16 sm:mt-24">
              <img
                src={IMG.fab2}
                alt="Angle grinder smoothing welded metal tubing"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================= WHAT WE DO ================= */}
      <WhatWeDoSection />

      {/* ================= CONTACT ================= */}
      <ContactMapSection />
    </main>
  );
}
