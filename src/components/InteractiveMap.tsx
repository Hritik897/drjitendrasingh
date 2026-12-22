"use client";

import { useState } from "react";
import { clinic } from "@/lib/data";

export function InteractiveMap({
  showPinOverlay = false,
  className = "relative h-64 rounded-2xl overflow-hidden border border-slate-200 shadow-card bg-slate-100",
}: {
  showPinOverlay?: boolean;
  className?: string;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={className}>
      {loaded ? (
        <iframe
          src="https://www.openstreetmap.org/export/embed.html?bbox=75.8162%2C26.8849%2C75.8462%2C26.9089&layer=mapnik&marker=26.8969216%2C75.8312726"
          title="Dr. Jitendra Singh Eye Clinic Location Map in Raja Park, Jaipur"
          className="w-full h-full border-0 rounded-xl"
          loading="lazy"
        />
      ) : (
        <>
          <img
            src="/assets/images/jaipur-map.webp"
            alt="Map location of Dr. Jitendra Singh Eye Clinic in Raja Park, Jaipur, Rajasthan"
            width={640}
            height={360}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
          {showPinOverlay && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-2 shadow-soft border border-slate-100">
                <span className="w-3 h-3 rounded-full bg-red-500 ring-4 ring-red-500/25" />
                <div className="leading-tight">
                  <span className="block text-xs font-bold text-navy">{clinic.clinicName}</span>
                  <span className="block text-[10px] text-slate-500">{clinic.clinicSubtitle}</span>
                </div>
              </div>
            </div>
          )}
          <button
            type="button"
            onClick={() => setLoaded(true)}
            className="absolute bottom-3 right-3 rounded-lg bg-white/95 hover:bg-white text-navy text-xs font-semibold px-3 py-1.5 shadow border border-slate-200 transition-colors"
          >
            Load Interactive Map
          </button>
        </>
      )}
    </div>
  );
}
