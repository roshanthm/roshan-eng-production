"use client";

import React, { useEffect, useRef, useState } from "react";

const SERVICES = [
  {
    number: "01",
    title: "Steel Doors, Windows & Multiwood",
    description:
      "Custom-fitted, rust-resistant steel frames and modern doors built for security, airflow, and a clean finish.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=700&q=80",
    tags: [
      "Steel Doors",
      "Windows",
      "Ventilations",
      "Kitchen & French Windows",
      "Multiwood Work",
    ],
  },
  {
    number: "02",
    title: "Gates, Grills & Handrails",
    description:
      "Smooth-gliding gates, protective window grills, and durable stainless steel or iron handrails for homes and commercial spaces.",
    image:
      "https://images.unsplash.com/photo-1558036117-15d82a90b9b1?auto=format&fit=crop&w=700&q=80",
    tags: [
      "Sliding Gates",
      "Open & Mini Gates",
      "Grill Works",
      "SS Handrails",
      "GI Iron Handrails",
    ],
  },
  {
    number: "03",
    title: "Shutters & Roofing Works",
    description:
      "Heavy-duty rolling shutters for shops and weatherproof roofing structures built to handle Kerala's climate.",
    image:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=700&q=80",
    tags: [
      "Hole Lath & Gear Shutters",
      "Centre Lock Shutters",
      "0.35 & Puff Sheet",
      "Roof & Ceramic Tiles",
    ],
  },
  {
    number: "04",
    title: "Custom Welding & Fabrication",
    description:
      "Precision pipe bending, custom steel furniture, and industrial-grade welding crafted to your exact measurements.",
    image:
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=700&q=80",
    tags: [
      "Pipe Bending",
      "Pipe Welding",
      "Steel Tables & Chairs",
      "Sheet Mesh",
      "Coil Sheet Work",
    ],
  },
  {
    number: "05",
    title: "Ladders, Tank Stands & Cages",
    description:
      "Heavy-load water tank stands, sturdy ladders, and ventilated custom cages built for everyday durability.",
    image:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=700&q=80",
    tags: [
      "Ladder Works",
      "Water Tank Stands",
      "Gas Cylinder Cages",
      "Dog, Bird & Rat Cages",
    ],
  },
];

function CountUpStat({
  target,
  suffix = "",
  started,
}: {
  target: number;
  suffix?: string;
  started: boolean;
}) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!started) return;
    let rafId = 0;
    const duration = 1400;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [started, target]);

  return (
    <>
      {val}
      {suffix}
    </>
  );
}

export default function TrustAndServices() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsVisible, setStatsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(2);
  const [isDragging, setIsDragging] = useState(false);
  const [dragDelta, setDragDelta] = useState(0);
  const isHoveredRef = useRef(false);
  const dragStartXRef = useRef<number | null>(null);
  const wheelLockRef = useRef(false);
  const prevActiveRef = useRef(activeIndex);

  useEffect(() => {
    prevActiveRef.current = activeIndex;
  }, [activeIndex]);

  // Scroll-reveal entrance animation (runs once per element)
  useEffect(() => {
    const root = wrapRef.current;
    if (!root) return;

    const targets = root.querySelectorAll<HTMLElement>(".reveal-on-scroll");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Trigger count-up animation when stats grid enters viewport
  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setStatsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const [viewportWidth, setViewportWidth] = useState(1280);
  const isTouchingRef = useRef(false);

  useEffect(() => {
    const check = () => setViewportWidth(window.innerWidth);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % SERVICES.length);
      } else if (e.key === "ArrowLeft") {
        setActiveIndex(
          (prev) => (prev - 1 + SERVICES.length) % SERVICES.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Auto-advance coverflow carousel when not hovered, dragged, or touched
  useEffect(() => {
    const timer = setInterval(() => {
      if (!isHoveredRef.current && !isDragging && !isTouchingRef.current) {
        setActiveIndex((prev) => (prev + 1) % SERVICES.length);
      }
    }, 3600);
    return () => clearInterval(timer);
  }, [isDragging]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("a, button")) return;
    dragStartXRef.current = e.clientX;
    setDragDelta(0);
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || dragStartXRef.current === null) return;
    const delta = e.clientX - dragStartXRef.current;
    const threshold = viewportWidth < 640 ? 110 : 180;
    if (delta <= -threshold) {
      setActiveIndex((prev) => (prev + 1) % SERVICES.length);
      dragStartXRef.current = e.clientX;
      setDragDelta(0);
    } else if (delta >= threshold) {
      setActiveIndex((prev) => (prev - 1 + SERVICES.length) % SERVICES.length);
      dragStartXRef.current = e.clientX;
      setDragDelta(0);
    } else {
      setDragDelta(delta);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (dragStartXRef.current !== null) {
      const delta = e.clientX - dragStartXRef.current;
      if (delta < -40) {
        setActiveIndex((prev) => (prev + 1) % SERVICES.length);
      } else if (delta > 40) {
        setActiveIndex((prev) => (prev - 1 + SERVICES.length) % SERVICES.length);
      }
    }
    dragStartXRef.current = null;
    setDragDelta(0);
    setIsDragging(false);
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 20) {
      return;
    }
    if (wheelLockRef.current) return;
    wheelLockRef.current = true;
    setActiveIndex((prev) =>
      e.deltaX > 0
        ? (prev + 1) % SERVICES.length
        : (prev - 1 + SERVICES.length) % SERVICES.length
    );
    setTimeout(() => {
      wheelLockRef.current = false;
    }, 320);
  };

  return (
    <div className="glass-showcase-wrap" ref={wrapRef}>
      <div className="page-wrap">
        {/* 1. Trust Layer: Roshan Engineering Works */}
        <section
          className="trust-glass-panel reveal-on-scroll"
          aria-label="About Roshan Engineering Works"
        >
          <div className="trust-left">
            <span className="eyebrow">Kappadu • Across Kerala</span>
            <h2>
              Built for Strength.
              <br />
              Finished with Precision.
            </h2>
            <p>
              Roshan Engineering Works delivers custom steel fabrication, modern
              doors, gates, rolling shutters, and roofing solutions engineered
              for everyday security and Kerala&apos;s climate.
            </p>

            <div className="trust-badges">
              <span className="trust-badge">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                Rust-Resistant Steel
              </span>
              <span className="trust-badge">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Custom Measurements
              </span>
              <span className="trust-badge">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                On-Time Delivery
              </span>
            </div>
          </div>

          <div className="stats-grid" ref={statsRef}>
            <div
              className="stat-card reveal-on-scroll"
              style={{ transitionDelay: "80ms" }}
            >
              <div className="stat-value">
                <CountUpStat target={200} suffix="+" started={statsVisible} />
              </div>
              <div className="stat-label">Works Successfully Completed</div>
            </div>
            <div
              className="stat-card reveal-on-scroll"
              style={{ transitionDelay: "160ms" }}
            >
              <div className="stat-value">
                <CountUpStat target={5} suffix="+" started={statsVisible} />
              </div>
              <div className="stat-label">Core Service Categories</div>
            </div>
            <div
              className="stat-card reveal-on-scroll"
              style={{ transitionDelay: "240ms" }}
            >
              <div className="stat-value">
                <CountUpStat target={100} suffix="%" started={statsVisible} />
              </div>
              <div className="stat-label">
                Custom-Fitted to Site Measurements
              </div>
            </div>
            <div
              className="stat-card reveal-on-scroll"
              style={{ transitionDelay: "320ms" }}
            >
              <div className="stat-value">Kerala</div>
              <div className="stat-label">
                Serving Kappadu &amp; Nearby Districts
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* 2. Full-Bleed Moving Glassmorphic Services Carousel */}
      <section className="services-section" aria-label="Services we provide">
        <div className="services-header">
          <div>
            <span className="services-eyebrow">Our Craft &amp; Fabrication</span>
            <h2>Services we provide</h2>
            <p>
              Custom steel fabrication, doors, gates, and roofing built for
              Kerala&apos;s climate.
            </p>
          </div>
        </div>

        <div
          className="carousel-wrapper"
          onMouseEnter={() => {
            isHoveredRef.current = true;
          }}
          onMouseLeave={() => {
            isHoveredRef.current = false;
            setIsDragging(false);
            dragStartXRef.current = null;
          }}
        >
          <div
            className={`carousel-stage${isDragging ? " is-dragging" : ""}`}
            aria-label="Stacked Card Carousel"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onWheel={handleWheel}
            onTouchStart={() => {
              isTouchingRef.current = true;
            }}
            onTouchEnd={() => {
              isTouchingRef.current = false;
            }}
          >
            {SERVICES.map((service, idx) => {
              const total = SERVICES.length;
              let offset = idx - activeIndex;
              if (offset > total / 2) offset -= total;
              if (offset < -total / 2) offset += total;

              const isMobile = viewportWidth < 640;
              const isTablet = viewportWidth >= 640 && viewportWidth < 1024;
              const stepX = isMobile ? 140 : isTablet ? 220 : 295;
              const stepX2 = isMobile ? 240 : isTablet ? 380 : 540;

              const liveOffset = offset + dragDelta / stepX;
              const abs = Math.abs(liveOffset);

              let x = 0;
              let scale = 1;
              let opacity = 1;
              let dim = 0;
              const zIndex = Math.round(20 - abs * 5);

              if (abs <= 1) {
                x = liveOffset * stepX;
                scale = 1 - abs * 0.14;
                opacity = 1;
                dim = abs * 0.14;
              } else if (abs <= 2) {
                const t = abs - 1;
                x = Math.sign(liveOffset) * (stepX + t * (stepX2 - stepX));
                scale = 0.86 - t * 0.13;
                opacity = 1 - t * 0.08;
                dim = 0.14 + t * 0.14;
              } else {
                const t = Math.min(abs - 2, 1);
                x = Math.sign(liveOffset) * (stepX2 + t * 160);
                scale = 0.73 - t * 0.13;
                opacity = Math.max(0, 0.92 - t * 0.92);
                dim = 0.28 + t * 0.12;
              }

              const prevTotal = SERVICES.length;
              let prevOffset = idx - prevActiveRef.current;
              if (prevOffset > prevTotal / 2) prevOffset -= prevTotal;
              if (prevOffset < -prevTotal / 2) prevOffset += prevTotal;
              const wrappedAround = Math.abs(offset - prevOffset) > 2;

              return (
                <article
                  key={service.number}
                  className="stacked-card"
                  style={
                    {
                      transform: `translateX(${x}px) scale(${scale})`,
                      opacity,
                      zIndex,
                      transition:
                        isDragging || wrappedAround ? "none" : undefined,
                      "--dim": dim,
                      boxShadow:
                        Math.abs(liveOffset) < 0.4
                          ? "0 32px 70px rgba(0, 0, 0, 0.28)"
                          : "0 18px 40px rgba(0, 0, 0, 0.16)",
                    } as React.CSSProperties
                  }
                  onClick={() => {
                    if (idx !== activeIndex) setActiveIndex(idx);
                  }}
                >
                  <div className="card-media">
                    <img
                      src={service.image}
                      alt={service.title}
                      draggable={false}
                    />
                  </div>
                  <div className="card-body">
                    <h3 className="card-title">{service.title}</h3>
                    <div className="card-location">
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      <span>Kappadu, Kerala &bull; Custom Work</span>
                    </div>
                    <div className="card-label">Description</div>
                    <p className="card-desc">{service.description}</p>
                    <div className="card-stats">
                      {service.tags.slice(0, 3).map((tag, tagIdx) => (
                        <div key={tag} className="stat">
                          <span>
                            {tagIdx === 0
                              ? "Specialty"
                              : tagIdx === 1
                                ? "Option"
                                : "Finish"}
                          </span>
                          <strong>{tag}</strong>
                        </div>
                      ))}
                    </div>
                    <div className="card-footer">
                      <div className="price">
                        <small>Service</small>
                        <b>#{service.number}</b>
                      </div>
                      <a
                        href="#contact"
                        className="action-btn"
                        aria-label={`Explore ${service.title}`}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <line x1="5" y1="12" x2="19" y2="12" />
                          <polyline points="12 5 19 12 12 19" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="carousel-controls">
            <button
              type="button"
              className="nav-btn"
              aria-label="Previous slide"
              onClick={() =>
                setActiveIndex(
                  (prev) => (prev - 1 + SERVICES.length) % SERVICES.length
                )
              }
            >
              &#8592;
            </button>
            <div className="dots">
              {SERVICES.map((s, i) => (
                <button
                  key={s.number}
                  type="button"
                  className={`dot${i === activeIndex ? " active" : ""}`}
                  aria-label={`Go to slide ${i + 1}`}
                  onClick={() => setActiveIndex(i)}
                />
              ))}
            </div>
            <button
              type="button"
              className="nav-btn"
              aria-label="Next slide"
              onClick={() =>
                setActiveIndex((prev) => (prev + 1) % SERVICES.length)
              }
            >
              &#8594;
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
