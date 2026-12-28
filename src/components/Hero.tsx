"use client";

import { useEffect, useRef, useState, type TouchEvent } from "react";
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
    src: "/images/hero/slide-4.jpg",
    alt: "Black steel-framed French window",
  },
  {
    src: "/images/hero/slide-6.jpg",
    alt: "Modern steel staircase, handrail, and grill work",
  },
  {
    src: "/images/hero/unwatermarked_2.png",
    alt: "Roshan Engineering Works custom metalwork",
  },
  {
    src: "/images/hero/unwatermarked_3.png",
    alt: "Roshan Engineering Works fabrication",
  },
  {
    src: "/images/hero/unwatermarked_4.png",
    alt: "Roshan Engineering Works doors and windows",
  },
  {
    src: "/images/hero/unwatermarked_5.png",
    alt: "Roshan Engineering Works gates and grills",
  },
  {
    src: "/images/hero/unwatermarked_nn.png",
    alt: "Roshan Engineering Works steel and roofing",
  },
];

export default function Hero({ onOpenProperties, onOpenContact }: HeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const touchStartX = useRef<number | null>(null);

  // Pause auto-slide when browser tab is inactive
  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsTabVisible(!document.hidden);
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  // Preload the next slide image to prevent blank flashes
  useEffect(() => {
    const nextIndex = (activeIndex + 1) % HERO_SLIDES.length;
    const img = new window.Image();
    img.src = HERO_SLIDES[nextIndex].src;
  }, [activeIndex]);

  // Auto-advance every 5 seconds unless paused or tab is hidden
  useEffect(() => {
    if (isPaused || !isTabVisible) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused, isTabVisible]);

  const handleTouchStart = (e: TouchEvent<HTMLElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
      } else {
        setActiveIndex(
          (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
        );
      }
    }
    touchStartX.current = null;
  };

  return (
    <div className="w-full min-h-screen p-1.5 sm:p-2 flex flex-col">
      <section
        id="hero"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative w-full flex-1 min-h-[calc(100vh-12px)] sm:min-h-[calc(100vh-16px)] rounded-[14px] sm:rounded-[18px] overflow-hidden bg-[#E8E6E3] shadow-[0_12px_40px_-16px_rgba(0,0,0,0.08)]"
      >
        {/* Background Crossfade + Ken Burns Slideshow */}
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <img
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              className={`absolute inset-0 w-full h-full object-cover object-[70%_center] sm:object-right transition-[opacity,transform] ${
                isActive
                  ? "opacity-100 scale-[1.06] duration-[1200ms,6000ms] ease-in-out z-0"
                  : "opacity-0 scale-100 duration-[1200ms,1200ms] ease-in-out z-0"
              }`}
            />
          );
        })}

        {/* Soft Dark Gradient Overlay for Crisp Headline Readability */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none bg-gradient-to-r from-black/55 via-black/25 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-32 pointer-events-none bg-gradient-to-t from-black/35 to-transparent"
        />

        {/* Soft Atmospheric Scrim for Left-Side Text Legibility */}
        <div className="hero-scrim absolute inset-0 pointer-events-none" />

        {/* Inverted-Notch Top Header */}
        <Header
          onOpenProperties={onOpenProperties}
          onOpenContact={onOpenContact}
        />

        {/* Hero Main Content */}
        <div className="relative z-20 flex flex-col justify-end h-[calc(100%-96px)] min-h-[480px] sm:min-h-[540px] px-7 sm:px-14 lg:px-20 pb-12 sm:pb-16 lg:pb-20 pt-10 max-w-2xl">
          {/* Eyebrow with Hairline Rule */}
          <div className="flex items-center gap-4 mb-5">
            <span className="text-[11px] sm:text-[11.5px] font-semibold uppercase tracking-[0.22em] text-white/90 drop-shadow-[0_1px_6px_rgba(0,0,0,0.6)]">
              Roshan Engineering Works
            </span>
            <span className="w-16 sm:w-20 h-[1px] bg-white/60" />
          </div>

          {/* Two-Line Editorial Headline */}
          <h1 className="text-[42px] sm:text-[58px] lg:text-[68px] font-extrabold leading-[1.06] tracking-[-0.025em] mb-5 drop-shadow-[0_4px_18px_rgba(0,0,0,0.55)]">
            <span className="block text-white">Precision Steel</span>
            <span className="block text-[#E6D5B8]">Built to Last</span>
          </h1>

          {/* Concise Subheadline */}
          <p className="text-[15px] sm:text-[17px] leading-[1.55] text-white/90 font-normal max-w-[430px] mb-9 drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
            Custom steel doors, windows, gates, handrails, shutters, and roofing
            crafted for strength and modern living.
          </p>

          {/* Primary CTA Button */}
          <div>
            <button
              type="button"
              onClick={() => onOpenProperties("All")}
              className="group inline-flex items-center gap-4 bg-olive hover:bg-olive-hover text-white pl-7 pr-2 py-2 rounded-full transition-all duration-300 shadow-[0_12px_28px_-8px_rgba(0,0,0,0.55)] hover:-translate-y-0.5 focus:outline-none cursor-pointer border border-white/15"
            >
              <span className="text-[13.5px] sm:text-[14px] font-medium tracking-wide">
                Explore Our Work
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

        {/* Minimal Glassmorphic Progress Dots */}
        <div
          role="tablist"
          aria-label="Hero slide navigation"
          className="absolute bottom-5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/25 backdrop-blur-md border border-white/15"
        >
          {HERO_SLIDES.map((slide, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={slide.src}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Go to slide ${index + 1}`}
                onClick={() => setActiveIndex(index)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "w-6 bg-white"
                    : "w-1.5 bg-white/45 hover:bg-white/75"
                }`}
              />
            );
          })}
        </div>
      </section>
    </div>
  );
}
