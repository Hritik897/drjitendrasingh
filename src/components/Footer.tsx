import Link from "next/link";
import { clinic, services } from "@/lib/data";

export function Footer() {
  return (
    <footer className="bg-navy text-white py-6 sm:pt-14 sm:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/15">
          {/* Brand Column */}
          <div className="lg:col-span-3 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <svg className="w-11 h-8" viewBox="0 0 64 42" fill="none" aria-hidden="true">
                <path d="M4 21C11 9.5 21 4 32 4C43 4 53 9.5 60 21C53 32.5 43 38 32 38C21 38 11 32.5 4 21Z" stroke="#ffffff" strokeWidth="3" fill="#0d446f" />
                <circle cx="32" cy="21" r="10.5" fill="#2cb1bd" />
                <circle cx="32" cy="21" r="5" fill="#ffffff" />
              </svg>
              <div className="leading-tight">
                <span className="block text-xl font-extrabold">{clinic.clinicName}</span>
                <span className="block text-[11px] text-slate-300">{clinic.clinicSubtitle}</span>
              </div>
            </Link>
            <p className="text-sm text-slate-300">{clinic.tagline}</p>
            <div className="flex items-center gap-2.5 pt-1">
              <a href={clinic.socials.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-8 h-8 rounded-full border border-white/25 flex items-center justify-center text-slate-200 hover:bg-teal-bright hover:border-teal-bright hover:text-white transition-colors">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" /></svg>
              </a>
              <a href={clinic.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-8 h-8 rounded-full border border-white/25 flex items-center justify-center text-slate-200 hover:bg-teal-bright hover:border-teal-bright hover:text-white transition-colors">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect width="20" height="20" x="2" y="2" rx="5" /><circle cx="12" cy="12" r="4" /></svg>
              </a>
              <a href={clinic.socials.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="w-8 h-8 rounded-full border border-white/25 flex items-center justify-center text-slate-200 hover:bg-teal-bright hover:border-teal-bright hover:text-white transition-colors">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 00.5 6.2 31.3 31.3 0 000 12a31.3 31.3 0 00.5 5.8 3 3 0 002.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 002.1-2.1A31.3 31.3 0 0024 12a31.3 31.3 0 00-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" /></svg>
              </a>
              <a href={clinic.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-8 h-8 rounded-full border border-white/25 flex items-center justify-center text-slate-200 hover:bg-teal-bright hover:border-teal-bright hover:text-white transition-colors">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h2 className="text-sm font-bold tracking-wide text-white mb-4">Quick Links</h2>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li><Link href="/" className="hover:text-teal-bright transition-colors">Home</Link></li>
              <li><Link href="/about-doctor" className="hover:text-teal-bright transition-colors">About Doctor</Link></li>
              <li><Link href="/#treatments" className="hover:text-teal-bright transition-colors">Treatments</Link></li>
              <li><Link href="/gallery" className="hover:text-teal-bright transition-colors">Gallery</Link></li>
              <li><Link href="/blog" className="hover:text-teal-bright transition-colors">Blog</Link></li>
              <li><Link href="/contact" className="hover:text-teal-bright transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Our Services */}
          <div className="lg:col-span-2">
            <h2 className="text-sm font-bold tracking-wide text-white mb-4">Our Services</h2>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {services.slice(0, 5).map((srv) => (
                <li key={srv.slug}>
                  <Link href={`/treatments/${srv.slug}`} className="hover:text-teal-bright transition-colors">
                    {srv.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-bold tracking-wide text-white mb-4">Contact Details</h2>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-center gap-2.5">
                <svg className="w-4 h-4 text-teal-bright shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                <a href={`tel:${clinic.phoneRaw}`} className="hover:text-white transition-colors">{clinic.phoneDisplay}</a>
              </li>
              <li className="flex items-center gap-2.5">
                <svg className="w-4 h-4 text-teal-bright shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l9 6 9-6M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                <a href={`mailto:${clinic.email}`} className="hover:text-white transition-colors">{clinic.email}</a>
              </li>
              <li className="flex items-center gap-2.5">
                <svg className="w-4 h-4 text-teal-bright shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-6-5.686-6-10a6 6 0 1112 0c0 4.314-6 10-6 10z" /><circle cx="12" cy="11" r="2.2" /></svg>
                <span>{clinic.locationShort}</span>
              </li>
            </ul>
          </div>

          {/* 13+ Years Laurel Badge */}
          <div className="lg:col-span-2 flex items-center lg:justify-end">
            <div className="relative flex items-center justify-center w-32 h-24 text-center">
              <svg className="absolute inset-0 w-full h-full text-amber-300/80" viewBox="0 0 140 100" fill="none" aria-hidden="true">
                <path d="M32 76C16 62 14 38 28 20M34 70C24 58 24 40 34 26" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M108 76C124 62 126 38 112 20M106 70C116 58 116 40 106 26" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
              <div>
                <span className="block text-2xl font-extrabold text-white leading-none">{clinic.experienceYears}</span>
                <span className="block text-[11px] font-medium text-slate-200 mt-1 leading-tight">Years of<br />Experience</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="sm:pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-300">
          <p>&copy; 2025 {clinic.clinicName}. All Rights Reserved.</p>
          <div className="flex items-center gap-3">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <span aria-hidden="true" className="text-white/30">|</span>
            <Link href="/terms-and-conditions" className="hover:text-white transition-colors">Terms &amp; Conditions</Link>
            <span aria-hidden="true" className="text-white/30">|</span>
            <Link href="/sitemap" className="hover:text-white transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
