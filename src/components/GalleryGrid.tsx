"use client";

import { useEffect, useMemo, useState } from "react";
import type { GalleryItem } from "@/lib/data";

type GalleryGridProps = {
  items: GalleryItem[];
  showFilters?: boolean;
  columns?: 3 | 4;
};

/**
 * Responsive photo gallery grid with optional category filtering and click-to-enlarge lightbox.
 */
export function GalleryGrid({
  items,
  showFilters = false,
  columns = 4,
}: GalleryGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(items.map((item) => item.category)));
    return ["All", ...unique];
  }, [items]);

  const filteredItems = useMemo(() => {
    if (!showFilters || selectedCategory === "All") return items;
    return items.filter((item) => item.category === selectedCategory);
  }, [items, selectedCategory, showFilters]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  const gridColsClass =
    columns === 3
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";

  return (
    <>
      {showFilters && categories.length > 2 && (
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8" role="group" aria-label="Filter gallery by category">
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setSelectedCategory(category);
                  setLightboxIndex(null);
                }}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                  active
                    ? "bg-navy text-white shadow-sm"
                    : "bg-white text-slate-700 border border-sky-200 hover:border-teal-brand hover:text-navy"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      <div className={`grid ${gridColsClass} gap-5`}>
        {filteredItems.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightboxIndex(idx)}
            className="group text-left bg-white rounded-2xl border border-sky-100 shadow-card hover:shadow-soft hover:border-teal-brand/40 transition-all overflow-hidden flex flex-col focus:outline-none focus:ring-2 focus:ring-teal-brand"
          >
            <div className="relative w-full aspect-[4/3] bg-slate-100 overflow-hidden">
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute top-3 left-3 rounded-full bg-white/90 backdrop-blur px-2.5 py-0.5 text-[10.5px] font-bold text-navy shadow-sm">
                {item.category}
              </span>
              <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-navy/85 text-white text-[10px] font-semibold px-2.5 py-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15zM11 8v6m-3-3h6" />
                </svg>
                View
              </span>
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-bold text-navy group-hover:text-teal-brand transition-colors leading-snug">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed line-clamp-2">
                  {item.caption}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Click-to-Enlarge Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-white rounded-2xl shadow-2xl overflow-hidden border border-sky-100"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-slate-100 bg-[#f5faff]">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-teal-brand">
                  {activeItem.category}
                </span>
                <h3 className="text-sm sm:text-base font-extrabold text-navy">
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close enlarged photo"
                className="w-8 h-8 rounded-full bg-white border border-slate-200 text-slate-700 hover:bg-navy hover:text-white flex items-center justify-center transition-colors shrink-0"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="relative bg-slate-900/5 flex items-center justify-center p-3 sm:p-6 max-h-[72vh]">
              <img
                src={activeItem.image}
                alt={activeItem.alt}
                className="max-h-[64vh] w-auto max-w-full object-contain rounded-lg shadow-md"
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null ? 0 : (prev - 1 + filteredItems.length) % filteredItems.length
                      )
                    }
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-navy text-navy hover:text-white shadow-md flex items-center justify-center transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null ? 0 : (prev + 1) % filteredItems.length
                      )
                    }
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-navy text-navy hover:text-white shadow-md flex items-center justify-center transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-3 border-t border-slate-100 bg-white flex items-center justify-between gap-4">
              <p className="text-xs sm:text-sm text-slate-600">{activeItem.caption}</p>
              <span className="text-xs font-semibold text-slate-400 shrink-0">
                {(lightboxIndex ?? 0) + 1} / {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
