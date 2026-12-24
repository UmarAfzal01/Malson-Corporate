"use client";

import { useMemo, useState } from "react";

const PINS = [
  { id: "us-west", label: "North America West", x: 185, y: 175 },
  { id: "us-central", label: "North America Central", x: 255, y: 132 },
  { id: "brazil", label: "South America", x: 312, y: 278 },
  { id: "africa", label: "North Africa", x: 422, y: 196 },
  { id: "europe", label: "Europe", x: 468, y: 146 },
  { id: "asia", label: "East Asia", x: 645, y: 168 },
];

// Simplified continent bounding polygons in SVG space (900 x 420) for dot sampling
const CONTINENTS = [
  // North America
  [
    [70, 55], [260, 45], [350, 95], [315, 165], [250, 210], [185, 195], [115, 130],
  ],
  // Central America / Caribbean
  [
    [205, 198], [265, 215], [295, 242], [255, 246],
  ],
  // South America
  [
    [275, 245], [365, 255], [405, 305], [355, 395], [308, 405], [285, 320],
  ],
  // Greenland
  [
    [335, 25], [425, 22], [405, 78], [348, 76],
  ],
  // Europe
  [
    [420, 145], [455, 82], [545, 76], [575, 128], [520, 162], [440, 162],
  ],
  // Africa
  [
    [412, 174], [525, 172], [585, 232], [552, 345], [495, 355], [452, 275], [402, 225],
  ],
  // Asia
  [
    [545, 72], [755, 65], [845, 125], [815, 215], [735, 255], [655, 242], [585, 190],
  ],
  // Southeast Asia / Maritime
  [
    [715, 245], [815, 265], [805, 315], [725, 302],
  ],
  // Australia
  [
    [725, 318], [835, 315], [855, 378], [765, 392], [718, 362],
  ],
];

function pointInPolygon(x, y, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0];
    const yi = poly[i][1];
    const xj = poly[j][0];
    const yj = poly[j][1];
    const intersect =
      yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function MapPin({ active, onClick, label, x, y }) {
  return (
    <g
      transform={`translate(${x}, ${y})`}
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label={label}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
      className="cursor-pointer transition-transform duration-200"
    >
      <path
        d="M0 -30C-8.5 -30 -15 -23.5 -15 -15C-15 -4.5 0 4 0 4C0 4 15 -4.5 15 -15C15 -23.5 8.5 -30 0 -30Z"
        fill={active ? "var(--brand-accent)" : "#ffffff"}
      />
      <circle cx="0" cy="-15" r="5.2" fill="var(--brand-primary)" />
    </g>
  );
}

export default function ContactMapSection() {
  const [selectedPin, setSelectedPin] = useState("europe");
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });

  const dots = useMemo(() => {
    const coords = [];
    const step = 11;
    for (let y = 24; y <= 405; y += step) {
      for (let x = 55; x <= 865; x += step) {
        if (CONTINENTS.some((poly) => pointInPolygon(x, y, poly))) {
          coords.push([x, y]);
        }
      }
    }
    return coords;
  }, []);

  const handleChange = (field) => (e) => {
    setSubmitted(false);
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!agreed) return;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="bg-brand-primary py-20 text-white sm:py-28"
    >
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-14 px-6 sm:px-[44px] lg:grid-cols-12 lg:gap-10">
        {/* Left: Dotted World Map & Pins */}
        <div className="lg:col-span-7">
          <svg
            viewBox="0 0 900 420"
            className="h-auto w-full select-none overflow-visible"
            aria-label="Global offices map"
          >
            <g fill="var(--text-body)" opacity="0.55">
              {dots.map(([x, y]) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r="1.8" />
              ))}
            </g>

            {PINS.map((pin) => (
              <MapPin
                key={pin.id}
                x={pin.x}
                y={pin.y}
                label={pin.label}
                active={pin.id === selectedPin}
                onClick={() => setSelectedPin(pin.id)}
              />
            ))}
          </svg>
        </div>

        {/* Right: Seamless Dark Contact Form */}
        <div className="lg:col-span-5 lg:pl-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/75">
            Contact us
          </p>
          <h2 className="mt-4 text-[36px] sm:text-[48px] font-bold leading-[1.08] tracking-tight text-white">
            Have questions?
            <br />
            Get in touch!
          </h2>

          <form onSubmit={handleSubmit} className="mt-10 space-y-7">
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 sm:gap-8">
              <input
                type="text"
                required
                placeholder="Name"
                value={form.name}
                onChange={handleChange("name")}
                className="w-full border-b border-white/25 bg-transparent pb-2.5 text-[13px] text-white placeholder:text-white/45 focus:border-brand-accent focus:outline-none"
              />
              <input
                type="text"
                required
                placeholder="Last Name"
                value={form.lastName}
                onChange={handleChange("lastName")}
                className="w-full border-b border-white/25 bg-transparent pb-2.5 text-[13px] text-white placeholder:text-white/45 focus:border-brand-accent focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 sm:gap-8">
              <input
                type="email"
                required
                placeholder="Email"
                value={form.email}
                onChange={handleChange("email")}
                className="w-full border-b border-white/25 bg-transparent pb-2.5 text-[13px] text-white placeholder:text-white/45 focus:border-brand-accent focus:outline-none"
              />
              <input
                type="tel"
                placeholder="Phone"
                value={form.phone}
                onChange={handleChange("phone")}
                className="w-full border-b border-white/25 bg-transparent pb-2.5 text-[13px] text-white placeholder:text-white/45 focus:border-brand-accent focus:outline-none"
              />
            </div>

            <input
              type="text"
              required
              placeholder="Message"
              value={form.message}
              onChange={handleChange("message")}
              className="w-full border-b border-white/25 bg-transparent pb-2.5 text-[13px] text-white placeholder:text-white/45 focus:border-brand-accent focus:outline-none"
            />

            <div className="flex flex-wrap items-center gap-7 pt-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2.5 text-[13px] font-semibold text-white transition-colors hover:text-white/70"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <path d="M22 2 11 13" />
                  <path d="m22 2-7 20-4-9-9-4 20-7z" />
                </svg>
                Get In Touch
              </button>

              <label className="flex cursor-pointer items-center gap-2.5 text-[12px] text-white/65">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  required
                  className="h-3.5 w-3.5 rounded-none border border-white/60 bg-white accent-brand-accent"
                />
                <span>
                  I agree that my data is{" "}
                  <a href="#contact" className="underline hover:text-white">
                    collected.
                  </a>
                </span>
              </label>
            </div>

            {submitted && (
              <p className="text-[13px] text-white">
                Sent for {PINS.find((p) => p.id === selectedPin)?.label}.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}