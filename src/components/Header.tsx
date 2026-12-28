"use client";

import { useState } from "react";
import type { PropertyType } from "@/data/properties";

interface HeaderProps {
  onOpenProperties: (filter: "All" | PropertyType) => void;
  onOpenContact: () => void;
}

export default function Header({
  onOpenProperties,
  onOpenContact,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMobileNav = (action: () => void) => {
    action();
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="relative z-40 w-full flex items-start justify-between">
        {/* TOP-LEFT WHITE NOTCH TAB (Brand Logo) */}
        <div className="relative flex items-center bg-white pl-5 sm:pl-8 pr-6 sm:pr-9 pt-3.5 sm:pt-4 pb-3.5 sm:pb-4 rounded-br-[28px] sm:rounded-br-[36px] shrink-0">
          {/* Bottom-left concave fillet curve */}
          <svg
            className="absolute left-0 -bottom-[28px] w-[28px] h-[28px] pointer-events-none fill-white"
            viewBox="0 0 28 28"
            aria-hidden="true"
          >
            <path d="M0,0 L28,0 C12.536,0 0,12.536 0,28 Z" />
          </svg>
          {/* Top-right concave fillet curve */}
          <svg
            className="hidden sm:block absolute -right-[36px] top-0 w-[36px] h-[36px] pointer-events-none fill-white"
            viewBox="0 0 36 36"
            aria-hidden="true"
          >
            <path d="M0,0 L36,0 C16.118,0 0,16.118 0,36 Z" />
          </svg>

          {/* Brand Logo */}
          <a href="#hero" className="flex items-center gap-3 group focus:outline-none">
            <svg
              className="w-8 h-8 sm:w-9 sm:h-9 text-[#181818] shrink-0"
              viewBox="0 0 40 40"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 19.5L20 7L34 19.5" />
              <path d="M10.5 15.8V32.5H29.5V15.8" />
            </svg>
            <div className="flex flex-col leading-none">
              <div className="text-[17px] sm:text-[21px] tracking-[0.06em] text-[#111111]">
                <span className="font-extrabold">ROSHAN</span>
              </div>
              <span className="text-[7px] sm:text-[8.5px] font-medium tracking-[0.22em] text-[#5c5c5c] uppercase mt-[3px]">
                Engineering Works
              </span>
            </div>
          </a>
        </div>

        {/* TOP-CENTER NAVIGATION (Desktop) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-8 xl:gap-10 mt-3.5 px-7 py-2.5 rounded-full bg-white/55 backdrop-blur-md border border-white/70 shadow-[0_4px_20px_-6px_rgba(0,0,0,0.06)] text-[13.5px] font-medium text-[#141414] relative z-50"
        >
          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              onOpenProperties("All");
            }}
            className="hover:text-bronze transition-colors whitespace-nowrap"
          >
            Services
          </a>
          <a
            href="#products"
            onClick={(e) => {
              e.preventDefault();
              onOpenProperties("Buy");
            }}
            className="hover:text-bronze transition-colors whitespace-nowrap"
          >
            Products
          </a>
          <a
            href="#gallery"
            onClick={(e) => {
              e.preventDefault();
              onOpenProperties("All");
            }}
            className="hover:text-bronze transition-colors whitespace-nowrap"
          >
            Gallery
          </a>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              onOpenContact();
            }}
            className="hover:text-bronze transition-colors whitespace-nowrap"
          >
            About Us
          </a>
          <a
            href="#faq"
            onClick={(e) => {
              e.preventDefault();
              onOpenContact();
            }}
            className="hover:text-bronze transition-colors whitespace-nowrap"
          >
            FAQ
          </a>
        </nav>

        {/* TOP-RIGHT WHITE NOTCH TAB (Contact Us + Circular Arrow Button) */}
        <div className="relative flex items-center gap-2 bg-white pl-5 sm:pl-7 pr-4 sm:pr-6 pt-3 sm:pt-3.5 pb-3 sm:pb-3.5 rounded-bl-[28px] sm:rounded-bl-[36px] shrink-0">
          {/* Top-left concave fillet curve */}
          <svg
            className="hidden sm:block absolute -left-[36px] top-0 w-[36px] h-[36px] pointer-events-none fill-white"
            viewBox="0 0 36 36"
            aria-hidden="true"
          >
            <path d="M36,0 L0,0 C19.882,0 36,16.118 36,36 Z" />
          </svg>
          {/* Bottom-right concave fillet curve */}
          <svg
            className="absolute right-0 -bottom-[28px] w-[28px] h-[28px] pointer-events-none fill-white"
            viewBox="0 0 28 28"
            aria-hidden="true"
          >
            <path d="M28,0 L0,0 C15.464,0 28,12.536 28,28 Z" />
          </svg>

          {/* Contact Us Pill + Separate Arrow Circle */}
          <button
            type="button"
            onClick={onOpenContact}
            className="hidden sm:flex items-center gap-2 group cursor-pointer focus:outline-none"
          >
            <span className="px-6 py-2.5 rounded-full bg-olive group-hover:bg-olive-hover text-white text-[13px] font-medium tracking-wide transition-colors shadow-sm">
              Contact Us
            </span>
            <span className="w-10 h-10 rounded-full bg-olive group-hover:bg-olive-hover text-white flex items-center justify-center transition-colors shadow-sm">
              <svg
                className="w-4 h-4 cta-arrow"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
            className="sm:hidden flex items-center justify-center w-10 h-10 rounded-full bg-olive text-white hover:bg-olive-hover transition-colors"
          >
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <line x1="4" y1="7" x2="20" y2="7" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17" x2="20" y2="17" />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden absolute top-[72px] right-4 z-40 w-56 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-black/5 p-3 flex flex-col gap-1">
          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              handleMobileNav(() => onOpenProperties("All"));
            }}
            className="px-4 min-h-[44px] flex items-center rounded-xl text-sm font-medium text-[#1e1e1e] hover:bg-black/5"
          >
            Services
          </a>
          <a
            href="#products"
            onClick={(e) => {
              e.preventDefault();
              handleMobileNav(() => onOpenProperties("Buy"));
            }}
            className="px-4 min-h-[44px] flex items-center rounded-xl text-sm font-medium text-[#1e1e1e] hover:bg-black/5"
          >
            Products
          </a>
          <a
            href="#gallery"
            onClick={(e) => {
              e.preventDefault();
              handleMobileNav(() => onOpenProperties("All"));
            }}
            className="px-4 min-h-[44px] flex items-center rounded-xl text-sm font-medium text-[#1e1e1e] hover:bg-black/5"
          >
            Gallery
          </a>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              handleMobileNav(onOpenContact);
            }}
            className="px-4 min-h-[44px] flex items-center rounded-xl text-sm font-medium text-[#1e1e1e] hover:bg-black/5"
          >
            About Us
          </a>
          <a
            href="#faq"
            onClick={(e) => {
              e.preventDefault();
              handleMobileNav(onOpenContact);
            }}
            className="px-4 min-h-[44px] flex items-center rounded-xl text-sm font-medium text-[#1e1e1e] hover:bg-black/5"
          >
            FAQ
          </a>
          <div className="pt-2 mt-1 border-t border-black/10">
            <button
              type="button"
              onClick={() => handleMobileNav(onOpenContact)}
              className="w-full min-h-[44px] rounded-full bg-olive text-white text-sm font-medium"
            >
              Contact Us ↗
            </button>
          </div>
        </div>
      )}
    </>
  );
}
