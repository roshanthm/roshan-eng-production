"use client";

import { useEffect, useState } from "react";
import Header from "./Header";
import type { PropertyType } from "@/data/properties";

interface HeroProps {
  onOpenProperties: (filter: "All" | PropertyType) => void;
  onOpenContact: () => void;
}

const HERO_SLIDES = [
  {
    src: "/images/hero/slide-1.jpg",
    alt: "Modern black slatted steel gate entrance",
  },
  {
    src: "/images/hero/slide-2.jpg",
    alt: "Contemporary dark metal gate with twilight sky",
  },
  {
    src: "/images/hero/slide-3.jpg",
    alt: "Modern architectural entrance door with steel frame",
  },
  {
    src: "/images/hero/slide-4.jpg",
    alt: "Black steel-framed French window",
  },
  {
    src: "/images/hero/slide-5.jpg",
    alt: "Tall steel-framed windows and metal roofing",
  },
  {
    src: "/images/hero/slide-6.jpg",
    alt: "Modern steel staircase, handrail, and grill work",
  },
  {
    src: "/images/hero/slide-7.jpg",
    alt: "Steel truss and roofing sheet fabrication",
  },
  {
    src: "/images/hero/slide-8.jpg",
    alt: "Ceramic tile roofing with steel truss structure",
  },
];

export default function Hero({ onOpenProperties, onOpenContact }: HeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full min-h-screen p-1.5 sm:p-2 flex flex-col">
      <section
        id="hero"
        className="relative w-full flex-1 min-h-[calc(100vh-12px)] sm:min-h-[calc(100vh-16px)] rounded-[14px] sm:rounded-[18px] overflow-hidden bg-[#E8E6E3] shadow-[0_12px_40px_-16px_rgba(0,0,0,0.08)]"
      >
        {/* Background Crossfade Slideshow */}
        {HERO_SLIDES.map((slide, index) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            className={`absolute inset-0 w-full h-full object-cover object-[70%_center] sm:object-right scale-[1.01] transition-opacity duration-1000 ease-in-out ${
              index === activeIndex ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        {/* Soft Atmospheric Scrim for Left-Side Text Legibility */}
        <div className="hero-scrim absolute inset-0 pointer-events-none" />

        {/* Inverted-Notch Top Header */}
        <Header
          onOpenProperties={onOpenProperties}
          onOpenContact={onOpenContact}
        />

        {/* Hero Main Content */}
        <div className="relative z-20 flex flex-col justify-center h-[calc(100%-96px)] min-h-[480px] sm:min-h-[540px] px-7 sm:px-14 lg:px-24 pb-16 pt-6 max-w-2xl">
          {/* Eyebrow with Hairline Rule */}
          <div className="flex items-center gap-4 mb-5">
            <span className="text-[11px] sm:text-[11.5px] font-semibold uppercase tracking-[0.2em] text-[#555552]">
              More Than Properties
            </span>
            <span className="w-16 sm:w-20 h-[1px] bg-[#8E8B86]/70" />
          </div>

          {/* Two-Line Editorial Headline */}
          <h1 className="text-[42px] sm:text-[58px] lg:text-[68px] font-extrabold leading-[1.06] tracking-[-0.025em] mb-5">
            <span className="block text-ink">Find a Place</span>
            <span className="block text-bronze">to Call Home</span>
          </h1>

          {/* Concise Subheadline */}
          <p className="text-[15px] sm:text-[17px] leading-[1.55] text-[#454442] font-normal max-w-[390px] mb-9">
            Discover modern homes, premium locations and a lifestyle you
            deserve.
          </p>

          {/* Primary CTA Button */}
          <div>
            <button
              type="button"
              onClick={() => onOpenProperties("All")}
              className="group inline-flex items-center gap-4 bg-olive hover:bg-olive-hover text-white pl-7 pr-2 py-2 rounded-full transition-all duration-300 shadow-[0_12px_28px_-8px_rgba(47,49,36,0.45)] hover:-translate-y-0.5 focus:outline-none cursor-pointer"
            >
              <span className="text-[13.5px] sm:text-[14px] font-medium tracking-wide">
                Explore Properties
              </span>
              <span className="w-10 h-10 rounded-full bg-white text-olive flex items-center justify-center shrink-0">
                <svg
                  className="w-4 h-4 cta-arrow"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
