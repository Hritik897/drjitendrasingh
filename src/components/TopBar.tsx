import { clinic } from "@/lib/data";

export function TopBar() {
  return (
    <div className="bg-navy text-white text-xs py-2 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-slate-200">
          <span className="inline-flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5 text-teal-bright shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-6-5.686-6-10a6 6 0 1112 0c0 4.314-6 10-6 10z" />
              <circle cx="12" cy="11" r="2.2" />
            </svg>
            <span>{clinic.locationShort}</span>
          </span>
          <a href={`tel:${clinic.phoneRaw}`} className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
            <svg className="w-3.5 h-3.5 text-teal-bright shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <span>{clinic.phoneDisplay}</span>
          </a>
          <span className="hidden sm:inline-flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5 text-teal-bright shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 2" />
            </svg>
            <span>{clinic.hours}</span>
          </span>
        </div>

        <div className="flex items-center gap-3">
          <a href={clinic.socials.facebook} target="_blank" rel="noopener noreferrer" aria-label="Vision Care on Facebook" className="text-slate-200 hover:text-teal-bright transition-colors">
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
            </svg>
          </a>
          <a href={clinic.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Vision Care on Instagram" className="text-slate-200 hover:text-teal-bright transition-colors">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <rect width="20" height="20" x="2" y="2" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <a href={clinic.socials.youtube} target="_blank" rel="noopener noreferrer" aria-label="Vision Care on YouTube" className="text-slate-200 hover:text-teal-bright transition-colors">
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 00.5 6.2 31.3 31.3 0 000 12a31.3 31.3 0 00.5 5.8 3 3 0 002.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 002.1-2.1A31.3 31.3 0 0024 12a31.3 31.3 0 00-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
            </svg>
          </a>
          <a href={clinic.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Vision Care on LinkedIn" className="text-slate-200 hover:text-teal-bright transition-colors">
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}
