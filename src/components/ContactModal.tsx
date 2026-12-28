"use client";

import { useState, type FormEvent } from "react";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [submitted, setSubmitted] = useState(false);

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 transition-all duration-300 ${
        isOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
      }`}
    >
      <div
        onClick={handleClose}
        className="absolute inset-0 bg-black/40 backdrop-blur-[4px] transition-opacity duration-300"
      />
      <div
        className={`relative z-10 w-full max-w-md bg-white rounded-[28px] p-6 sm:p-8 shadow-2xl transition-all duration-300 ${
          isOpen
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-4 scale-[0.98] opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#6b6863]">
              Private Advisory
            </span>
            <h2 className="text-2xl font-bold text-ink mt-1">Get in Touch</h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close contact modal"
            className="w-9 h-9 rounded-full bg-[#f4f3f0] hover:bg-[#e6e4de] text-ink flex items-center justify-center transition-colors cursor-pointer"
          >
            ✕
          </button>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#555] mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                required
                placeholder="Elena Vance"
                className="w-full px-4 py-3 rounded-xl bg-[#f7f6f3] border border-black/5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#555] mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                required
                placeholder="elena@example.com"
                className="w-full px-4 py-3 rounded-xl bg-[#f7f6f3] border border-black/5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#555] mb-1.5">
                Message
              </label>
              <textarea
                rows={3}
                required
                placeholder="I'm interested in viewing the coastal cliffside villas..."
                className="w-full px-4 py-3 rounded-xl bg-[#f7f6f3] border border-black/5 text-sm focus:outline-none focus:ring-2 focus:ring-olive/30 resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-olive hover:bg-olive-hover text-white text-sm font-medium transition-colors shadow-sm cursor-pointer"
            >
              Send Inquiry ↗
            </button>
          </form>
        ) : (
          <div className="text-center py-6">
            <div className="w-12 h-12 rounded-full bg-olive/10 text-olive flex items-center justify-center mx-auto mb-3 text-xl">
              ✓
            </div>
            <h3 className="text-lg font-semibold text-ink">Inquiry Received</h3>
            <p className="text-sm text-[#5c5a56] mt-1">
              Our private advisor will reach out within 24 hours.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
