"use client";

import { propertiesData, type PropertyType } from "@/data/properties";

interface PropertiesModalProps {
  isOpen: boolean;
  filter: "All" | PropertyType;
  onFilterChange: (filter: "All" | PropertyType) => void;
  onClose: () => void;
}

const FILTERS: Array<"All" | PropertyType> = ["All", "Buy", "Rent"];

export default function PropertiesModal({
  isOpen,
  filter,
  onFilterChange,
  onClose,
}: PropertiesModalProps) {
  const items =
    filter === "All"
      ? propertiesData
      : propertiesData.filter((p) => p.type === filter);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 transition-all duration-300 ${
        isOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
      }`}
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/40 backdrop-blur-[4px] transition-opacity duration-300"
      />
      <div
        className={`relative z-10 w-full max-w-4xl max-h-[88vh] overflow-y-auto bg-white rounded-[28px] p-6 sm:p-8 shadow-2xl transition-all duration-300 ${
          isOpen
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-4 scale-[0.98] opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#6b6863]">
              Curated Collection
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-ink mt-1">
              Featured Residences
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close properties modal"
            className="w-10 h-10 rounded-full bg-[#f4f3f0] hover:bg-[#e6e4de] text-ink flex items-center justify-center transition-colors cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-6">
          {FILTERS.map((f) => {
            const active = filter === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => onFilterChange(f)}
                className={`px-5 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-olive text-white"
                    : "bg-[#f4f3f0] text-ink hover:bg-[#e6e4de]"
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>

        {/* Property Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item) => (
            <div
              key={item.title}
              className="group rounded-2xl overflow-hidden bg-[#f8f7f4] border border-black/5 flex flex-col"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-medium bg-white/90 text-ink backdrop-blur-sm">
                  For {item.type}
                </span>
              </div>
              <div className="p-4 flex flex-col gap-1">
                <div className="text-xs text-[#6b6863]">{item.location}</div>
                <h3 className="text-base font-bold text-ink">{item.title}</h3>
                <div className="flex items-center justify-between pt-2 mt-1 border-t border-black/5">
                  <span className="text-sm font-semibold text-bronze">
                    {item.price}
                  </span>
                  <span className="text-xs text-[#555]">
                    {item.beds} bd · {item.baths} ba
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
