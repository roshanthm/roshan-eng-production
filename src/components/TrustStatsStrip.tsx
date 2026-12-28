"use client";

import { useEffect, useRef, useState } from "react";

interface StatItem {
  target?: number;
  suffix?: string;
  textValue?: string;
  label: string;
  sub: string;
}

const STATS: StatItem[] = [
  {
    target: 15,
    suffix: "+",
    label: "YEARS EXPERIENCE",
    sub: "Trusted fabrication",
  },
  {
    target: 500,
    suffix: "+",
    label: "PROJECTS COMPLETED",
    sub: "Homes & commercial",
  },
  {
    target: 100,
    suffix: "%",
    label: "CUSTOM DESIGNS",
    sub: "Built to exact size",
  },
  {
    textValue: "Kappadu",
    label: "SERVICE AREA",
    sub: "Across Kerala",
  },
];

export default function TrustStatsStrip() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [counts, setCounts] = useState<number[]>([0, 0, 0, 0]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasEntered) return;

    const duration = 1400;
    const startTime = performance.now();
    let frameId = 0;

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic curve
      const eased = 1 - Math.pow(1 - progress, 3);

      setCounts(
        STATS.map((stat) =>
          stat.target !== undefined ? Math.round(stat.target * eased) : 0
        )
      );

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      }
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [hasEntered]);

  return (
    <section
      ref={sectionRef}
      aria-label="Workshop highlights"
      className={`max-w-7xl mx-auto px-4 sm:px-6 -mt-8 sm:-mt-10 relative z-30 transition-all duration-700 ease-out ${
        hasEntered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 rounded-2xl sm:rounded-3xl overflow-hidden bg-white/70 backdrop-blur-xl border border-white/80 ring-1 ring-[#2B2E24]/5 shadow-[0_20px_50px_-20px_rgba(20,20,18,0.18)]">
        {STATS.map((stat, idx) => {
          const isTopRowMobile = idx < 2;
          return (
            <div
              key={stat.label}
              className={`group px-4 sm:px-6 py-6 sm:py-8 text-center flex flex-col items-center justify-center transition-colors duration-300 hover:bg-white/50 border-[#2B2E24]/10 border-r even:border-r-0 lg:even:border-r lg:last:border-r-0 ${
                isTopRowMobile ? "border-b lg:border-b-0" : ""
              }`}
            >
              <div className="text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight tabular-nums text-[#1C1E17] transition-colors duration-300 group-hover:text-[#4E4032] leading-none">
                {stat.textValue ? (
                  stat.textValue
                ) : (
                  <>
                    {counts[idx]}
                    <span className="text-[#8A7158]">{stat.suffix}</span>
                  </>
                )}
              </div>

              <div className="mt-2.5 flex items-center justify-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="w-1 h-1 rounded-full bg-[#C8B59B]"
                />
                <span className="text-[11px] sm:text-xs tracking-[0.14em] uppercase text-[#5A5A52] font-medium">
                  {stat.label}
                </span>
              </div>

              <p className="mt-1 text-[11px] text-[#7A7A70]">{stat.sub}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
