"use client";

import { useState } from "react";
import type { TestimonialItem } from "@/lib/data";

export function TestimonialCarousel({ items }: { items: TestimonialItem[] }) {
  const pageSize = 3;
  const totalPages = Math.ceil(items.length / pageSize);
  const [currentPage, setCurrentPage] = useState(0);

  const visibleItems = items.slice(
    currentPage * pageSize,
    currentPage * pageSize + pageSize
  );

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {visibleItems.map((item, idx) => (
          <article key={`${currentPage}-${idx}`} className="bg-white rounded-xl p-5 border border-slate-100 shadow-card flex items-start gap-4">
            <img
              src={item.avatar}
              alt={`${item.name} — ${item.role}`}
              width={64}
              height={64}
              loading="lazy"
              decoding="async"
              className="w-14 h-14 rounded-full object-cover shrink-0 border-2 border-teal-soft"
            />
            <div>
              <div className="flex items-center gap-0.5 text-amber-400 mb-1.5" role="img" aria-label={`${item.rating} out of 5 stars`}>
                {Array.from({ length: item.rating }).map((_, i) => (
                  <svg key={i} className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">&ldquo;{item.quote}&rdquo;</p>
              <p className="mt-2.5 text-xs font-semibold text-navy">&mdash; {item.name}</p>
              <p className="text-[11px] text-teal-brand font-medium">{item.role} &bull; {item.city}</p>
            </div>
          </article>
        ))}
      </div>

      {/* Pagination Dots */}
      <div className="mt-6 flex items-center justify-center gap-1" role="group" aria-label="Testimonials pagination">
        {Array.from({ length: totalPages }).map((_, p) => {
          const active = p === currentPage;
          return (
            <button
              key={p}
              type="button"
              aria-pressed={active}
              aria-label={`Show testimonials page ${p + 1}`}
              onClick={() => setCurrentPage(p)}
              className="min-w-[28px] min-h-[28px] p-2 flex items-center justify-center rounded-full hover:bg-sky-100/70 transition-colors"
            >
              <span className={`block h-2 rounded-full transition-all ${active ? "w-5 bg-teal-brand" : "w-2 bg-slate-300"}`} />
            </button>
          );
        })}
      </div>
    </>
  );
}
