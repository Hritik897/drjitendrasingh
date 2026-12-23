"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CertificateItem } from "@/lib/data";

/**
 * Horizontal 3-at-a-time scrollable certificate carousel with click-to-enlarge lightbox.
 */
export function CertificateCarousel({ items }: { items: CertificateItem[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const scrollByCard = useCallback((direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const firstCard = track.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 20 : track.clientWidth / 3;
    track.scrollBy({ left: direction * step, behavior: "smooth" });
  }, []);

  const scrollToIndex = useCallback((idx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[idx] as HTMLElement | undefined;
    if (card) {
      track.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
    }
    setActiveIndex(idx);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const firstCard = track.firstElementChild as HTMLElement | null;
      if (!firstCard) return;
      const step = firstCard.offsetWidth + 20;
      const idx = Math.round(track.scrollLeft / step);
      setActiveIndex(Math.max(0, Math.min(items.length - 1, idx)));
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, [items.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) => (prev === null ? null : (prev - 1 + items.length) % items.length));
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, items.length]);

  const activeCert = lightboxIndex !== null ? items[lightboxIndex] : null;

  return (
    <>
      <div className="relative">
        {/* Scroll Track — 3 cards visible on desktop */}
        <div
          ref={trackRef}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((cert, idx) => (
            <button
              key={cert.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group snap-start shrink-0 w-[85%] sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)] text-left bg-white rounded-2xl border border-sky-100 shadow-card hover:shadow-soft hover:border-teal-brand/40 transition-all overflow-hidden flex flex-col focus:outline-none focus:ring-2 focus:ring-teal-brand"
            >
              <div className="relative w-full h-56 bg-slate-50 border-b border-slate-100 p-3 flex items-center justify-center overflow-hidden">
                <img
                  src={cert.image}
                  alt={`${cert.title} — ${cert.issuer}`}
                  loading="lazy"
                  decoding="async"
                  className="max-h-full max-w-full object-contain rounded shadow-sm group-hover:scale-[1.03] transition-transform duration-300"
                />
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
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">{cert.issuer}</p>
                </div>
                <p className="mt-2.5 text-[11px] font-semibold text-teal-brand">{cert.date}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Navigation Controls */}
        <div className="mt-5 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Previous certificates"
            className="w-9 h-9 rounded-full bg-white border border-sky-200 text-navy hover:bg-navy hover:text-white shadow-sm flex items-center justify-center transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div className="flex items-center gap-1" role="group" aria-label="Certificates pagination">
            {items.map((cert, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={cert.id}
                  type="button"
                  aria-pressed={active}
                  aria-label={`Scroll to ${cert.title}`}
                  onClick={() => scrollToIndex(idx)}
                  className="min-w-[24px] min-h-[24px] p-1.5 flex items-center justify-center rounded-full hover:bg-sky-100/70 transition-colors"
                >
                  <span className={`block h-2 rounded-full transition-all ${active ? "w-5 bg-teal-brand" : "w-2 bg-slate-300"}`} />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Next certificates"
            className="w-9 h-9 rounded-full bg-white border border-sky-200 text-navy hover:bg-navy hover:text-white shadow-sm flex items-center justify-center transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Click-to-Enlarge Lightbox Modal */}
      {activeCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeCert.title}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-white rounded-2xl shadow-2xl overflow-hidden border border-sky-100"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-slate-100 bg-[#f5faff]">
              <div>
                <h3 className="text-sm sm:text-base font-extrabold text-navy">{activeCert.title}</h3>
                <p className="text-xs text-slate-600">
                  {activeCert.issuer} &bull; <span className="text-teal-brand font-semibold">{activeCert.date}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close enlarged certificate"
                className="w-8 h-8 rounded-full bg-white border border-slate-200 text-slate-700 hover:bg-navy hover:text-white flex items-center justify-center transition-colors shrink-0"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="relative bg-slate-100 flex items-center justify-center p-3 sm:p-6 max-h-[78vh]">
              <img
                src={activeCert.image}
                alt={`${activeCert.title} — ${activeCert.issuer}`}
                className="max-h-[70vh] w-auto max-w-full object-contain rounded-lg shadow-md"
              />

              <button
                type="button"
                onClick={() => setLightboxIndex((prev) => (prev === null ? 0 : (prev - 1 + items.length) % items.length))}
                aria-label="Previous certificate"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-navy text-navy hover:text-white shadow-md flex items-center justify-center transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => setLightboxIndex((prev) => (prev === null ? 0 : (prev + 1) % items.length))}
                aria-label="Next certificate"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-navy text-navy hover:text-white shadow-md flex items-center justify-center transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
