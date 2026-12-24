"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { clinic, services } from "@/lib/data";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopDropdownOpen, setDesktopDropdownOpen] = useState(false);
  const [mobileTreatmentsOpen, setMobileTreatmentsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setDesktopDropdownOpen(false);
    setMobileTreatmentsOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDesktopDropdownOpen(false);
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setDesktopDropdownOpen(false);
    }
    document.addEventListener("click", handleClickOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("click", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const isHome = pathname === "/";
  const isAbout = pathname === "/about-doctor";
  const isTreatments = pathname?.startsWith("/treatments");
  const isStories = pathname === "/patient-stories";
  const isGallery = pathname === "/gallery";
  const isBlog = pathname?.startsWith("/blog");
  const isContact = pathname === "/contact";
  const bookHref = isHome ? "#book-appointment" : "/#book-appointment";

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-100 shadow-[0_2px_14px_rgba(11,59,96,0.06)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 py-3 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <svg className="w-11 h-8" viewBox="0 0 64 42" fill="none" aria-hidden="true">
            <path d="M4 21C11 9.5 21 4 32 4C43 4 53 9.5 60 21C53 32.5 43 38 32 38C21 38 11 32.5 4 21Z" stroke="#0b3b60" strokeWidth="3" fill="#eaf5fb" />
            <circle cx="32" cy="21" r="10.5" fill="#2cb1bd" />
            <circle cx="32" cy="21" r="5" fill="#0b3b60" />
            <circle cx="35" cy="18" r="2" fill="#ffffff" />
          </svg>
          <div className="leading-tight">
            <span className="block text-xl font-extrabold tracking-tight text-navy group-hover:text-teal-brand transition-colors">
              {clinic.clinicName}
            </span>
            <span className="block text-[11px] font-medium text-slate-600">
              {clinic.clinicSubtitle}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7 text-[14.5px] font-medium text-slate-700" aria-label="Main Navigation">
          <Link href="/" className={`${isHome ? "text-teal-brand font-semibold" : "hover:text-navy"} transition-colors`}>
            Home
          </Link>
          <Link href="/about-doctor" className={`${isAbout ? "text-teal-brand font-semibold" : "hover:text-navy"} transition-colors`}>
            About Doctor
          </Link>

          {/* Treatments Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              aria-expanded={desktopDropdownOpen}
              aria-haspopup="true"
              onClick={(e) => {
                e.stopPropagation();
                setDesktopDropdownOpen((prev) => !prev);
              }}
              className={`inline-flex items-center gap-1 ${isTreatments ? "text-teal-brand font-semibold" : "hover:text-navy"} transition-colors`}
            >
              <span>Treatments</span>
              <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {desktopDropdownOpen && (
              <div className="absolute left-0 mt-3 w-64 rounded-xl bg-white shadow-soft border border-slate-100 py-2 z-50" role="menu">
                {services.map((srv) => (
                  <Link
                    key={srv.slug}
                    href={`/treatments/${srv.slug}`}
                    role="menuitem"
                    className="block px-4 py-2 text-sm text-slate-700 hover:bg-surface-ice hover:text-navy font-medium transition-colors"
                  >
                    {srv.title}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link href="/patient-stories" className={`${isStories ? "text-teal-brand font-semibold" : "hover:text-navy"} transition-colors`}>
            Patient Stories
          </Link>
          <Link href="/gallery" className={`${isGallery ? "text-teal-brand font-semibold" : "hover:text-navy"} transition-colors`}>
            Gallery
          </Link>
          <Link href="/blog" className={`${isBlog ? "text-teal-brand font-semibold" : "hover:text-navy"} transition-colors`}>
            Eye Health Blog
          </Link>
          <Link href="/contact" className={`${isContact ? "text-teal-brand font-semibold" : "hover:text-navy"} transition-colors`}>
            Contact
          </Link>
        </nav>

        {/* Desktop CTA + Mobile Menu Button */}
        <div className="flex items-center gap-3">
          <Link href={bookHref} className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-navy hover:bg-navy-light text-white text-sm font-semibold px-4 py-2.5 shadow-sm transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <path d="M16 2v4M8 2v4M3 10h18" />
            </svg>
            <span>Book Appointment</span>
          </Link>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg text-navy hover:bg-surface-ice"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div id="mobile-menu" className="lg:hidden border-t border-slate-100 bg-white px-4 pb-4 pt-2 space-y-1">
          <Link href="/" className={`block px-3 py-2 rounded-lg text-sm font-medium ${isHome ? "bg-surface-ice text-teal-brand" : "text-slate-700"}`}>
            Home
          </Link>
          <Link href="/about-doctor" className={`block px-3 py-2 rounded-lg text-sm font-medium ${isAbout ? "bg-surface-ice text-teal-brand" : "text-slate-700"}`}>
            About Doctor
          </Link>

          <div>
            <button
              type="button"
              aria-expanded={mobileTreatmentsOpen}
              onClick={() => setMobileTreatmentsOpen((prev) => !prev)}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium text-slate-700"
            >
              <span>Treatments</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {mobileTreatmentsOpen && (
              <div className="pl-4 space-y-1">
                {services.map((srv) => (
                  <Link key={srv.slug} href={`/treatments/${srv.slug}`} className="block px-3 py-1.5 text-sm text-slate-600 hover:text-navy">
                    {srv.title}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link href="/patient-stories" className={`block px-3 py-2 rounded-lg text-sm font-medium ${isStories ? "bg-surface-ice text-teal-brand" : "text-slate-700"}`}>
            Patient Stories
          </Link>
          <Link href="/gallery" className={`block px-3 py-2 rounded-lg text-sm font-medium ${isGallery ? "bg-surface-ice text-teal-brand" : "text-slate-700"}`}>
            Gallery
          </Link>
          <Link href="/blog" className={`block px-3 py-2 rounded-lg text-sm font-medium ${isBlog ? "bg-surface-ice text-teal-brand" : "text-slate-700"}`}>
            Eye Health Blog
          </Link>
          <Link href="/contact" className={`block px-3 py-2 rounded-lg text-sm font-medium ${isContact ? "bg-surface-ice text-teal-brand" : "text-slate-700"}`}>
            Contact
          </Link>
          <Link href={bookHref} className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-navy text-white text-sm font-semibold px-4 py-2.5">
            Book Appointment
          </Link>
        </div>
      )}
    </header>
  );
}
