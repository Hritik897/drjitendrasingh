import type { Metadata } from "next";
import Link from "next/link";
import { clinic, testimonials } from "@/lib/data";
import { BookingForm } from "@/components/BookingForm";
import { BreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: `Patient Stories & Eye Care Reviews | ${clinic.clinicName} ${clinic.city}`,
  description: `Read verified patient testimonials for Cataract, LASIK, Glaucoma, and Pediatric eye treatments by ${clinic.doctor.name} at ${clinic.clinicName}.`,
  alternates: { canonical: "/patient-stories" },
};

export default function PatientStoriesPage() {
  return (
    <main>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "Patient Stories", url: "/patient-stories" },
        ]}
      />

      <section className="hero-backdrop py-12 border-b border-sky-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-500 mb-3">
            <Link href="/" className="hover:text-navy">Home</Link>
            <span className="mx-1.5">/</span>
            <span className="text-navy font-semibold">Patient Stories</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-navy tracking-tight">Patient Stories &amp; Reviews</h1>
          <p className="mt-2 text-base text-slate-600 max-w-2xl">
            Rated <strong>{clinic.googleRating.ratingValue} / 5</strong> across <strong>{clinic.googleRating.reviewCount} verified Google reviews</strong> for cataract, eye surgery, and vision consultations in {clinic.city}.{" "}
            <a href={clinic.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-teal-brand hover:text-navy underline ml-1">
              View Google Profile →
            </a>
          </p>
        </div>
      </section>

      <section className="bg-[#f5faff] border-b border-sky-100 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {clinic.stats.map((stat) => (
            <div key={stat.label} className="rounded-xl bg-white border border-sky-100 p-4 text-center shadow-sm">
              <span className="block text-2xl font-extrabold text-navy">{stat.value}</span>
              <span className="block text-xs text-slate-600 mt-1">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="py-14 bg-[#eef6fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((item, idx) => (
            <article key={idx} className="bg-white rounded-2xl p-6 border border-sky-100 shadow-card flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-0.5 text-amber-400" role="img" aria-label={`${item.rating} out of 5 stars`}>
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <svg key={i} className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  {item.treatmentSlug && (
                    <Link href={`/treatments/${item.treatmentSlug}`} className="text-[11px] font-semibold text-teal-brand bg-teal-soft px-2.5 py-0.5 rounded-full hover:underline">
                      {item.role}
                    </Link>
                  )}
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">&ldquo;{item.quote}&rdquo;</p>
              </div>
              <div className="mt-5 flex items-center gap-3 pt-4 border-t border-slate-100">
                <img src={item.avatar} alt={item.name} width={48} height={48} loading="lazy" className="w-12 h-12 rounded-full object-cover border-2 border-teal-soft shadow-sm" />
                <div>
                  <p className="text-sm font-bold text-navy">{item.name}</p>
                  <p className="text-xs text-slate-500">{item.city || clinic.locationShort}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="py-12 bg-[#e6f2fb] border-t border-sky-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-10">
          <h2 className="text-2xl font-extrabold text-navy text-center mb-6">Why Families Trust Vision Care</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-white rounded-2xl p-6 border border-sky-100 shadow-sm">
              <h3 className="text-base font-bold text-navy">Transparent Counseling</h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Clear explanation of diagnostic scans, non-surgical options, and intraocular lens choices with zero pressure.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-sky-100 shadow-sm">
              <h3 className="text-base font-bold text-navy">Ethical Surgical Standards</h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Strict sterilization protocols and safety-first eligibility checks before recommending LASIK or cataract procedures.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-sky-100 shadow-sm">
              <h3 className="text-base font-bold text-navy">Dedicated Post-Op Follow-Up</h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Direct WhatsApp and clinic support throughout recovery so every patient feels cared for at every step.
              </p>
            </div>
          </div>
        </div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <BookingForm formIdPrefix="stories-book" />
        </div>
      </section>
    </main>
  );
}
