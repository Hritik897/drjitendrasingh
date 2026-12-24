import type { Metadata } from "next";
import Link from "next/link";
import { clinic, galleryItems } from "@/lib/data";
import { GalleryGrid } from "@/components/GalleryGrid";
import { BookingForm } from "@/components/BookingForm";
import { BreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: `Clinic & Surgical Gallery | ${clinic.clinicName} ${clinic.city}`,
  description: `Explore photos of ${clinic.doctor.name} performing microsurgery, pediatric ROP screening, retinal laser diagnostics, and community eye care in ${clinic.city}.`,
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <main>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "Gallery", url: "/gallery" },
        ]}
      />

      <section className="hero-backdrop py-12 border-b border-sky-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-500 mb-3">
            <Link href="/" className="hover:text-navy">Home</Link>
            <span className="mx-1.5">/</span>
            <span className="text-navy font-semibold">Gallery</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-navy tracking-tight">
            Clinic &amp; Surgical Gallery
          </h1>
          <p className="mt-2 text-base text-slate-600 max-w-2xl">
            Moments from the operating theatre, pediatric retina &amp; ROP unit, laser diagnostics, and community outreach by {clinic.doctor.name}.
          </p>
        </div>
      </section>

      <section className="py-14 bg-[#eef6fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <GalleryGrid items={galleryItems} showFilters columns={3} />
        </div>
      </section>

      <section className="py-14 bg-[#e6f2fb] border-t border-sky-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <BookingForm formIdPrefix="gallery-book" />
        </div>
      </section>
    </main>
  );
}
