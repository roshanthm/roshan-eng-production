"use client";

import React from "react";
import Link from "next/link";

export default function QualityHeritage() {
  return (
    <section
      className="w-full bg-white py-20 md:py-28 overflow-hidden"
      aria-label="Quality and Heritage"
    >
      {/* Block 1: Top Rounded Feature Banner */}
      <div className="max-w-[1080px] mx-auto px-6 pt-4 md:pt-8">
        <div className="relative rounded-[24px] overflow-hidden bg-gradient-to-br from-[#23415c] via-[#2b4d6b] to-[#1a2e40] text-white shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            {/* Left Side Text */}
            <div className="lg:col-span-6 p-8 md:p-12 lg:py-14 lg:pl-14 relative z-10">
              <p className="text-xs font-medium tracking-wide text-slate-300 mb-3">
                Crafting Tomorrow&apos;s Structures:
              </p>
              <h2 className="font-serif text-3xl md:text-[42px] font-normal leading-[1.15] tracking-tight">
                Set New Standards
                <br />
                in <span className="italic">Modern Steel</span>
                <br />
                Fabrication
              </h2>
            </div>

            {/* Right Side Image with Smooth Left Seam Fade */}
            <div className="lg:col-span-6 relative h-[240px] lg:h-[310px]">
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80"
                alt="Modern architectural steel structure"
                className="w-full h-full object-cover object-center"
              />
              <div
                className="hidden lg:block absolute inset-y-0 left-0 w-28 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(to right, #264561 0%, transparent 100%)",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Block 2: Center Editorial Statement with Staggered Side Images */}
      <div className="relative w-full py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-0">
          {/* Left Edge Image (Flush Left, Higher Position) */}
          <div className="lg:col-span-3 lg:self-start lg:-mt-6 px-6 lg:px-0">
            <div className="w-full max-w-[320px] lg:max-w-none h-[210px] md:h-[240px] rounded-[24px] lg:rounded-l-none lg:rounded-r-[24px] overflow-hidden shadow-md">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
                alt="Modern steel roofing and architectural home"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Center Column: Star + Serif Headline + Description + Dark CTA */}
          <div className="lg:col-span-6 max-w-lg mx-auto px-6 text-center">
            <div
              className="inline-flex items-center justify-center text-[#111111] mb-5"
              aria-hidden="true"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
              </svg>
            </div>

            <h2 className="font-serif text-3xl md:text-[42px] font-normal text-[#111111] leading-[1.18] tracking-tight mb-5">
              If you can <span className="italic">design it</span>, we
              <br className="hidden sm:inline" /> can{" "}
              <span className="italic">fabricate it.</span>
            </h2>

            <p className="text-sm text-slate-600 leading-relaxed mb-8">
              Founded by Mr. Aji Thomas in 2014 at K.E. Road, Kanjirappally,
              Roshan Engineering Works brings precision craftsmanship to every
              gate, shutter, steel door, and custom fabrication project across
              Kottayam district.
            </p>

            <a
              href="#contact"
              className="inline-flex items-center justify-center px-7 py-3 rounded-lg bg-[#111111] text-white text-xs font-semibold tracking-wide hover:bg-[#27272a] transition-colors"
            >
              Get in touch
            </a>
          </div>

          {/* Right Edge Image (Flush Right, Lower Position) */}
          <div className="lg:col-span-3 lg:self-end lg:mt-16 px-6 lg:px-0 flex justify-end">
            <div className="w-full max-w-[320px] lg:max-w-none h-[210px] md:h-[240px] rounded-[24px] lg:rounded-r-none lg:rounded-l-[24px] overflow-hidden shadow-md">
              <img
                src="/images/services/shutters-roofing.jpg"
                alt="Rolling shutter and roofing work"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Block 3: Bottom Dark Full-Image Banner Card */}
      <div className="max-w-[1080px] mx-auto px-6">
        <div className="relative rounded-[28px] overflow-hidden bg-[#111111] min-h-[300px] md:min-h-[340px] flex items-center shadow-xl">
          <img
            src="/images/services/welding-fabrication.jpg"
            alt="TATA Steel fabrication quality"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/20" />

          <div className="relative z-10 max-w-md p-8 md:p-12 lg:p-14 text-white">
            <h3 className="font-serif text-2xl md:text-4xl font-normal tracking-tight leading-tight mb-3">
              Our TATA Steel <span className="italic">standards</span>
            </h3>
            <p className="text-xs md:text-sm text-slate-300 leading-relaxed mb-6">
              We use high-quality TATA Steel materials for windows and door
              frames—backed by ISO quality systems, Deming Prize excellence, and
              dedicated after-sales service.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-lg bg-white text-[#111111] text-xs font-semibold tracking-wide hover:bg-slate-100 transition-colors"
            >
              View Quality Policy
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
