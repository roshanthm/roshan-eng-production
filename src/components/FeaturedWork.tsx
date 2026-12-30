"use client";

import React, { useEffect, useMemo, useState } from "react";

type Category =
  | "all"
  | "doors"
  | "gates"
  | "shutters"
  | "welding"
  | "utility";

interface Project {
  id: number;
  category: Exclude<Category, "all">;
  title: string;
  location: string;
  badge: string;
  tata: boolean;
  popular: number;
  desc: string;
  image: string;
}

const PROJECTS: Project[] = [
  {
    id: 1,
    category: "gates",
    title: "Slatted Sliding Gate",
    location: "Kanjirappally",
    badge: "TATA",
    tata: true,
    popular: 98,
    desc: "Custom-fitted slatted sliding gate with a matching side entrance, precision rail alignment, and weather-resistant matte coating.",
    image: "/images/services/gates-grills.jpg",
  },
  {
    id: 2,
    category: "shutters",
    title: "Heavy Rolling Shutter",
    location: "Kappadu",
    badge: "PRO",
    tata: true,
    popular: 92,
    desc: "Commercial-grade hole lath and gear rolling shutter installation built for daily shop security and heavy monsoon weather.",
    image: "/images/services/shutters-roofing.jpg",
  },
  {
    id: 3,
    category: "welding",
    title: "Steel Frame & Welding",
    location: "Kottayam",
    badge: "TATA",
    tata: true,
    popular: 89,
    desc: "Custom pipe bending, structural steel frames, and clean industrial-grade welding fabricated to exact site dimensions.",
    image: "/images/services/welding-fabrication.jpg",
  },
  {
    id: 4,
    category: "utility",
    title: "Welded Mesh Enclosure",
    location: "Kanjirappally",
    badge: "CUSTOM",
    tata: false,
    popular: 84,
    desc: "Ventilated, rust-resistant custom cages and heavy-duty utility enclosures built for everyday durability.",
    image: "/images/services/ladders-cages.jpg",
  },
  {
    id: 5,
    category: "doors",
    title: "Modern Steel Entry Door",
    location: "Kappadu",
    badge: "TATA",
    tata: true,
    popular: 96,
    desc: "Minimalist steel entry door and reinforced frame engineered for maximum home security and clean modern lines.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 6,
    category: "gates",
    title: "SS Handrail & Balcony",
    location: "Kottayam",
    badge: "PRO",
    tata: true,
    popular: 91,
    desc: "Sleek stainless steel handrails and protective balcony grills custom-measured for residential staircases and verandas.",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 7,
    category: "shutters",
    title: "Truss & Roofing Frame",
    location: "Kappadu",
    badge: "TATA",
    tata: true,
    popular: 87,
    desc: "Weatherproof steel truss roofing structure designed for Kerala's climate with strong load-bearing support.",
    image:
      "https://images.unsplash.com/photo-1590674899484-d5640e854abe?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 8,
    category: "utility",
    title: "Water Tank Stand",
    location: "Kottayam",
    badge: "CUSTOM",
    tata: true,
    popular: 81,
    desc: "Heavy-load fabricated water tank stand and sturdy access ladder finished with anti-rust primer protection.",
    image:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=900&q=80",
  },
];

const CATEGORIES: { id: Category; label: string }[] = [
  { id: "all", label: "All Work" },
  { id: "doors", label: "Steel Doors" },
  { id: "gates", label: "Gates & Grills" },
  { id: "shutters", label: "Shutters & Roofing" },
  { id: "welding", label: "Custom Welding" },
  { id: "utility", label: "Utility Structures" },
];

export default function FeaturedWork() {
  const [activeFilter, setActiveFilter] = useState<Category>("all");
  const [tataOnly, setTataOnly] = useState(false);
  const [sortBy, setSortBy] = useState<"latest" | "popular">("latest");
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered = useMemo(() => {
    let list = PROJECTS.filter((p) => {
      if (activeFilter !== "all" && p.category !== activeFilter) return false;
      if (tataOnly && !p.tata) return false;
      return true;
    });
    if (sortBy === "popular") {
      list = [...list].sort((a, b) => b.popular - a.popular);
    }
    return list;
  }, [activeFilter, tataOnly, sortBy]);

  useEffect(() => {
    if (!selected) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  return (
    <section className="work-section-wrap" aria-label="Featured Work">
      <div className="work-section">
        {/* Centered Header */}
        <header className="work-header">
          <h2>Featured steelwork</h2>
          <p>
            Browse recent gates, doors, rolling shutters, roofing, and custom
            fabrication delivered across Kappadu and Kottayam.
          </p>
          <div className="related-tags">
            <span>Related:</span>
            <button type="button" onClick={() => setActiveFilter("gates")}>
              sliding gates
            </button>
            <button type="button" onClick={() => setActiveFilter("doors")}>
              steel doors
            </button>
            <button type="button" onClick={() => setActiveFilter("shutters")}>
              rolling shutters
            </button>
            <button type="button" onClick={() => setActiveFilter("welding")}>
              TATA Steel
            </button>
            <button type="button" onClick={() => setActiveFilter("utility")}>
              utility cages
            </button>
          </div>
        </header>

        {/* Toolbar */}
        <div className="work-toolbar">
          <select
            className="sort-select"
            aria-label="Sort projects"
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value as "latest" | "popular")
            }
          >
            <option value="latest">Latest</option>
            <option value="popular">Popular</option>
          </select>

          <nav className="category-tabs" aria-label="Project categories">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`cat-btn${activeFilter === cat.id ? " active" : ""}`}
                onClick={() => setActiveFilter(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            className={`filter-toggle${tataOnly ? " is-active" : ""}`}
            aria-pressed={tataOnly}
            onClick={() => setTataOnly((prev) => !prev)}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="4" y1="6" x2="20" y2="6" />
              <line x1="7" y1="12" x2="17" y2="12" />
              <line x1="10" y1="18" x2="14" y2="18" />
            </svg>
            TATA Steel
          </button>
        </div>

        {/* 4-Column Grid */}
        <div className="shots-grid">
          {filtered.map((p) => (
            <button
              key={p.id}
              type="button"
              className="shot-card"
              onClick={() => setSelected(p)}
            >
              <div className="shot-thumb">
                <img src={p.image} alt={p.title} loading="lazy" />
                <div className="shot-overlay">
                  <span>{p.title}</span>
                  <span className="view-pill">View</span>
                </div>
              </div>
              <div className="shot-meta">
                <div className="meta-left">
                  <span className="mini-avatar">RE</span>
                  <span className="meta-title">{p.title}</span>
                  <span className="tag-badge">{p.badge}</span>
                </div>
                <div className="meta-right">
                  <span>{p.location}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selected && (
        <div
          className="work-modal-backdrop open"
          role="dialog"
          aria-modal="true"
          aria-labelledby="workModalTitle"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelected(null);
          }}
        >
          <div className="work-modal-sheet">
            <button
              type="button"
              className="work-modal-close"
              aria-label="Close details"
              onClick={() => setSelected(null)}
            >
              &times;
            </button>
            <img
              className="work-modal-img"
              src={selected.image}
              alt={selected.title}
            />
            <div className="work-modal-body">
              <div className="work-modal-top">
                <span className="tag-badge">{selected.badge}</span>
                <span>{selected.location}, Kerala</span>
              </div>
              <h3 id="workModalTitle">{selected.title}</h3>
              <p>{selected.desc}</p>
              <div className="work-modal-actions">
                <a href="tel:+919605700112" className="work-modal-cta">
                  Call +91 9605700112
                </a>
                <a
                  href="tel:+919605901130"
                  className="work-modal-cta secondary"
                >
                  +91 9605901130
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
