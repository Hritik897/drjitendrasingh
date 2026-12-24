import type { Metadata } from "next";
import Link from "next/link";
import { clinic, services, testimonials, blogPosts, faqs, galleryItems } from "@/lib/data";
import { BookingForm } from "@/components/BookingForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";
import { CertificateCarousel } from "@/components/CertificateCarousel";
import { GalleryGrid } from "@/components/GalleryGrid";
import { InteractiveMap } from "@/components/InteractiveMap";
import { FaqJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: `Eye Specialist in ${clinic.city} | ${clinic.clinicName} — ${clinic.doctor.name}`,
  description: `Visit ${clinic.clinicName} in ${clinic.city} for expert Cataract, LASIK, Glaucoma, Retina & Pediatric eye care by ${clinic.doctor.name} (${clinic.doctor.qualification}, 13+ yrs exp).`,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const homeFaqs = faqs.slice(0, 4);
  const homeGallery = galleryItems.filter((item) => item.featured).slice(0, 4);

  return (
    <main>
      <FaqJsonLd items={homeFaqs} />

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden hero-backdrop border-b border-sky-100">
        <svg className="pointer-events-none hidden lg:block absolute -top-24 -right-24 w-[480px] h-[480px] text-sky-200/70" viewBox="0 0 400 400" fill="none" aria-hidden="true">
          <circle cx="240" cy="160" r="110" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="240" cy="160" r="165" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="240" cy="160" r="220" stroke="currentColor" strokeWidth="1.5" />
        </svg>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 lg:py-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8">
            {/* Left Hero Copy */}
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-navy shadow-sm border border-sky-100">
                <svg className="w-4 h-4 text-amber-400 shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span>{clinic.experienceYears} Years of Excellence &nbsp;|&nbsp; 15,000+ Surgeries</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[50px] font-extrabold tracking-tight text-navy leading-[1.1]">
                Clear Vision.<br />
                Healthier <span className="text-teal-brand">Tomorrow.</span>
              </h1>

              <div className="space-y-1">
                <p className="text-base sm:text-lg font-bold text-navy">
                  {clinic.doctor.name} &mdash; MS Ophthalmology
                </p>
                <p className="text-xs sm:text-sm font-medium text-slate-600">
                  {clinic.doctor.title}
                </p>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed max-w-lg">
                Providing compassionate, world-class eye care in {clinic.locationShort} with advanced laser &amp; microsurgical technology.
              </p>

              {/* 3 Mini Metric Badges */}
              <div className="grid grid-cols-3 gap-3 max-w-lg pt-1">
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-lg bg-white border border-sky-100 text-navy shadow-sm flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4 text-teal-brand" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 4.5l-15 15m3-10.5l4.5 4.5m2-6.5l4.5 4.5M14 4l6 6" />
                    </svg>
                  </span>
                  <div className="leading-tight">
                    <span className="block text-sm font-extrabold text-navy">15,000+</span>
                    <span className="block text-[11px] text-slate-600">Procedures</span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-lg bg-white border border-sky-100 text-navy shadow-sm flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4 text-teal-brand" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                      <rect x="3" y="4" width="18" height="18" rx="2" />
                      <path d="M16 2v4M8 2v4M3 10h18" />
                    </svg>
                  </span>
                  <div className="leading-tight">
                    <span className="block text-sm font-extrabold text-navy">{clinic.experienceYears} Years</span>
                    <span className="block text-[11px] text-slate-600">Experience</span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-lg bg-white border border-sky-100 text-navy shadow-sm flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4 text-teal-brand" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </span>
                  <div className="leading-tight">
                    <span className="block text-sm font-extrabold text-navy">99%</span>
                    <span className="block text-[11px] text-slate-600">Success Rate</span>
                  </div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="pt-1 flex flex-wrap items-center gap-3">
                <a href="#book-appointment" className="inline-flex items-center gap-2 rounded-lg bg-navy hover:bg-navy-light text-white text-sm font-semibold px-5 py-3 shadow-soft transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <path d="M16 2v4M8 2v4M3 10h18" />
                  </svg>
                  <span>Book an Appointment</span>
                  <span aria-hidden="true">→</span>
                </a>
                <a href="#treatments" className="inline-flex items-center gap-2 rounded-lg bg-white hover:bg-slate-50 text-navy border border-sky-200 text-sm font-semibold px-5 py-3 shadow-sm transition-colors">
                  <span>Explore Treatments</span>
                  <span aria-hidden="true">↓</span>
                </a>
              </div>

              {/* Trusted By Patients Avatar Row */}
              <div className="pt-2 flex items-center gap-3">
                <div className="flex -space-x-2">
                  <img src="/assets/images/patient-1.webp" alt="Happy cataract patient" width={32} height={32} className="w-8 h-8 rounded-full object-cover ring-2 ring-white" />
                  <img src="/assets/images/patient-2.webp" alt="Happy ophthalmology patient" width={32} height={32} className="w-8 h-8 rounded-full object-cover ring-2 ring-white" />
                  <img src="/assets/images/patient-3.webp" alt="Happy Raja Park clinic patient" width={32} height={32} className="w-8 h-8 rounded-full object-cover ring-2 ring-white" />
                </div>
                <div className="leading-tight">
                  <p className="text-xs font-medium text-slate-600">
                    Trusted by <strong className="text-navy">10,000+ patients</strong> &bull; <strong className="text-navy">4.9★</strong> (58 Google Reviews)
                  </p>
                  <div className="flex items-center gap-0.5 text-amber-400 mt-0.5" role="img" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <svg key={i} className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Hero Arched Portrait + 4 Floating Photo Cards */}
            <div className="lg:col-span-6 relative flex justify-center items-center py-4 lg:py-0">
              <div className="relative w-full max-w-[540px] flex flex-col items-center">
                <div className="relative w-[300px] sm:w-[340px] h-[360px] sm:h-[420px] rounded-t-[170px] rounded-b-3xl border-[6px] border-white shadow-soft bg-white overflow-hidden">
                  <img
                    src="/assets/images/hero-doctor.webp"
                    srcSet="/assets/images/hero-doctor-480.webp 480w, /assets/images/hero-doctor.webp 640w"
                    sizes="(max-width: 639px) 300px, 340px"
                    alt="Dr. Jitendra Singh, M.S. Ophthalmology — Eye Specialist & Surgeon in Raja Park, Jaipur"
                    width={640}
                    height={640}
                    fetchPriority="high"
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                {/* Floating Card 1 */}
                <div className="hidden sm:block sm:absolute left-0 top-14 w-40 rounded-xl bg-white p-1.5 shadow-soft border border-sky-100 z-20">
                  <img src="/assets/images/about-exam.webp" alt="Advanced Eye Care & Diagnostics at Dr. Jitendra Singh Clinic" width={160} height={96} loading="lazy" decoding="async" className="w-full h-20 object-cover rounded-lg" />
                  <p className="px-1.5 pt-1.5 pb-1 text-[11px] font-bold text-navy leading-tight">Advanced Eye Care &amp; Diagnostics</p>
                </div>

                {/* Floating Card 2 */}
                <div className="hidden sm:block sm:absolute left-2 -bottom-3 w-44 rounded-xl bg-white p-1.5 shadow-soft border border-sky-100 z-20">
                  <img src="/assets/images/treatment-cataract.webp" alt="Ophthalmic microsurgery by Dr. Jitendra Singh" width={176} height={96} loading="lazy" decoding="async" className="w-full h-20 object-cover object-top rounded-lg" />
                  <p className="px-1.5 pt-1.5 pb-1 text-[11px] font-bold text-navy leading-tight text-center">15,000+ Successful Surgeries</p>
                </div>

                {/* Floating Card 3 */}
                <div className="hidden sm:block sm:absolute right-0 top-40 w-40 rounded-xl bg-white p-1.5 shadow-soft border border-sky-100 z-20">
                  <img src="/assets/images/tech-equipment.webp" alt="Retina and Cornea Diagnostic Suite" width={160} height={96} loading="lazy" decoding="async" className="w-full h-20 object-cover rounded-lg" />
                  <p className="px-1.5 pt-1.5 pb-1 text-[11px] font-bold text-navy leading-tight text-center">Retina &amp; Cornea Specialist</p>
                </div>

                {/* Floating Card 4 */}
                <div className="mt-4 sm:mt-0 sm:absolute right-0 -bottom-4 rounded-xl bg-white px-3.5 py-2.5 shadow-soft border border-sky-100 z-20 flex items-center gap-2.5">
                  <div className="flex -space-x-2 shrink-0">
                    <img src="/assets/images/patient-1.webp" alt="Happy patient" width={32} height={32} className="w-8 h-8 rounded-full object-cover ring-2 ring-white" />
                    <img src="/assets/images/patient-2.webp" alt="Happy patient" width={32} height={32} className="w-8 h-8 rounded-full object-cover ring-2 ring-white" />
                    <img src="/assets/images/patient-3.webp" alt="Happy patient" width={32} height={32} className="w-8 h-8 rounded-full object-cover ring-2 ring-white" />
                  </div>
                  <div className="leading-tight">
                    <span className="block text-sm font-extrabold text-navy">10,000+</span>
                    <span className="block text-[10.5px] font-semibold text-slate-600">Happy Patients</span>
                    <div className="flex items-center gap-0.5 text-amber-400 mt-0.5" role="img" aria-label="5 out of 5 stars">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <svg key={i} className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 4-COLUMN TRUST STRIP */}
      <section className="bg-[#f5faff] border-b border-sky-100 shadow-[0_4px_20px_rgba(11,59,96,0.05)]" aria-label="Clinic Highlights">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="flex items-center gap-3.5 justify-start lg:justify-center">
              <span className="w-11 h-11 rounded-full bg-teal-soft text-teal-brand flex items-center justify-center shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </span>
              <span className="text-sm font-semibold text-navy leading-snug">
                {clinic.experienceYears} Years<br className="hidden sm:inline" /> of Experience
              </span>
            </div>

            <div className="flex items-center gap-3.5 justify-start lg:justify-center">
              <span className="w-11 h-11 rounded-full bg-teal-soft text-teal-brand flex items-center justify-center shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </span>
              <span className="text-sm font-semibold text-navy leading-snug">
                Personalized<br className="hidden sm:inline" /> Care
              </span>
            </div>

            <div className="flex items-center gap-3.5 justify-start lg:justify-center">
              <span className="w-11 h-11 rounded-full bg-teal-soft text-teal-brand flex items-center justify-center shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="2" y="3" width="20" height="14" rx="2" />
                  <path d="M8 21h8M12 17v4" />
                </svg>
              </span>
              <span className="text-sm font-semibold text-navy leading-snug">
                Modern Diagnostic<br className="hidden sm:inline" /> Technology
              </span>
            </div>

            <div className="flex items-center gap-3.5 justify-start lg:justify-center">
              <span className="w-11 h-11 rounded-full bg-teal-soft text-teal-brand flex items-center justify-center shrink-0">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </span>
              <span className="text-sm font-semibold text-navy leading-snug">
                Patient-First<br className="hidden sm:inline" /> Approach
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT THE DOCTOR */}
      <section id="about-doctor" className="py-14 lg:py-16 bg-[#eef6fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10">
            <div className="lg:col-span-4 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-card">
                <img
                  src="/assets/images/about-exam.webp"
                  alt="Clinic consultation room and ophthalmic exam unit of Dr. Jitendra Singh in Raja Park, Jaipur"
                  width={640}
                  height={480}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-64 sm:h-72 object-cover"
                />
              </div>
              <div className="absolute -bottom-3 right-4 w-24 h-24 rounded-full bg-navy text-white flex flex-col items-center justify-center shadow-soft border-4 border-white">
                <span className="text-2xl font-extrabold leading-none">{clinic.experienceYears}</span>
                <span className="text-xs font-medium text-slate-200 mt-0.5">Years</span>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold uppercase tracking-widest text-teal-brand">About The Doctor</span>
                <span className="h-px flex-1 bg-slate-200" />
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-navy tracking-tight">
                Meet Your Eye Care Specialist
              </h2>

              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">{clinic.doctor.bio}</p>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Trained at <strong>SMS Medical College, Jaipur</strong> and <strong>DD Eye Institute, Kota</strong>, he specializes in Phaco &amp; SICS cataract surgery (14,000+ cases), keratoplasty, corneal cross-linking, and medical retina care.
              </p>

              <div className="pt-1">
                <Link href="/about-doctor" className="inline-flex items-center gap-2 rounded-lg bg-navy hover:bg-navy-light text-white text-sm font-semibold px-5 py-2.5 shadow-sm transition-colors">
                  <span>Learn More</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-3 space-y-4 lg:border-l lg:border-slate-100 lg:pl-7">
              <div className="flex items-start gap-3">
                <span className="w-9 h-9 rounded-full bg-teal-soft text-teal-brand flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                  </svg>
                </span>
                <div>
                  <p className="text-sm font-bold text-navy">{clinic.doctor.qualification}</p>
                  <p className="text-xs text-slate-600">{clinic.doctor.institute}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-teal-soft text-teal-brand flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 21h8m-4-4v4m-5-9a5 5 0 0010 0V5H7v7zm0-5H4v2a3 3 0 003 3m10-5h3v2a3 3 0 01-3 3" />
                  </svg>
                </span>
                <p className="text-sm font-semibold text-navy">{clinic.doctor.experience}</p>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-9 h-9 rounded-full bg-teal-soft text-teal-brand flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </span>
                <p className="text-sm font-semibold text-navy leading-snug">{clinic.doctor.specialty}</p>
              </div>

              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-teal-soft text-teal-brand flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </span>
                <p className="text-sm font-semibold text-navy">{clinic.doctor.trustBadge}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3B. CERTIFICATIONS & CREDENTIALS */}
      <section id="certifications" className="py-12 lg:py-14 bg-[#f5faff] border-y border-sky-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <h2 className="section-heading-lines text-2xl sm:text-3xl font-extrabold text-navy tracking-tight">
              Certifications &amp; Credentials
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Verified fellowships, surgical training, and clinical experience — click any certificate to view full size
            </p>
          </div>
          <CertificateCarousel items={clinic.doctor.certifications} />
        </div>
      </section>

      {/* 4. OUR EYE TREATMENTS & SERVICES */}
      <section id="treatments" className="py-14 lg:py-16 bg-[#e6f2fb]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="section-heading-lines text-2xl sm:text-3xl font-extrabold text-navy tracking-tight">
              Our Eye Treatments &amp; Services
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Comprehensive medical and surgical eye care under one roof in {clinic.city}
            </p>
          </div>

          <div className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth gap-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 sm:overflow-visible sm:pb-0">
            {services.map((srv) => (
              <article key={srv.slug} className="snap-start shrink-0 w-[75%] sm:w-auto group bg-white rounded-xl overflow-hidden border border-slate-100 shadow-card hover:shadow-soft transition-all flex flex-col">
                <Link href={`/treatments/${srv.slug}`} className="block aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={srv.image}
                    alt={srv.imageAlt}
                    width={400}
                    height={250}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  />
                </Link>
                <div className="p-4 flex flex-col flex-1 justify-between text-center">
                  <div>
                    <h3 className="text-sm font-bold text-navy leading-snug">
                      <Link href={`/treatments/${srv.slug}`} className="hover:text-teal-brand transition-colors">
                        {srv.title}
                      </Link>
                    </h3>
                    <p className="mt-1.5 text-[11.5px] text-slate-500 leading-relaxed line-clamp-3">{srv.summary}</p>
                  </div>
                  <Link href={`/treatments/${srv.slug}`} className="mt-3 inline-flex items-center justify-center gap-1 text-xs font-semibold text-teal-brand hover:text-navy transition-colors">
                    <span>Learn More</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US + STATE-OF-THE-ART TECHNOLOGY */}
      <section className="py-14 lg:py-16 bg-[#eef6fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-teal-brand">Your Vision Is Our Priority</span>
                <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-navy tracking-tight">Why Choose Vision Care?</h2>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  From routine pediatric vision screening to cataract, corneal transplant, and retinal care, our {clinic.city} clinic pairs evidence-based ophthalmology with warm, unhurried care.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="rounded-xl bg-white border border-sky-100 p-4 shadow-sm flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-full bg-teal-soft text-teal-brand shadow-sm flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 3h12l4 6-10 12L2 9l4-6z" />
                    </svg>
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-navy">Expert SMS-Trained Surgeon</h3>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">{clinic.experienceYears} years of clinical &amp; microsurgical excellence led personally by {clinic.doctor.name}.</p>
                  </div>
                </div>

                <div className="rounded-xl bg-white border border-sky-100 p-4 shadow-sm flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-full bg-teal-soft text-teal-brand shadow-sm flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-navy">Advanced Technology</h3>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">Digital OCT imaging, 3D corneal mapping, and stitchless MICS phaco equipment.</p>
                  </div>
                </div>

                <div className="rounded-xl bg-white border border-sky-100 p-4 shadow-sm flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-full bg-teal-soft text-teal-brand shadow-sm flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-navy">Personalized Care</h3>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">Clear explanation of reports, IOL options, and honest treatment recommendations.</p>
                  </div>
                </div>

                <div className="rounded-xl bg-white border border-sky-100 p-4 shadow-sm flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-full bg-teal-soft text-teal-brand shadow-sm flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-navy">14,000+ Cataract Surgeries</h3>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">Trusted across {clinic.city} &amp; Rajasthan with 1,000+ retinal injections and 500+ trauma repairs.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full rounded-2xl bg-[#dff0fb] border border-sky-100 p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-12 items-center gap-5 shadow-card">
                <div className="sm:col-span-5 h-full flex items-center">
                  <img
                    src="/assets/images/tech-equipment.webp"
                    alt="Ophthalmic chair, digital visual acuity screen, and slit-lamp diagnostic suite at Raja Park Jaipur clinic"
                    width={560}
                    height={747}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-52 sm:h-60 object-cover rounded-xl bg-white shadow-sm"
                  />
                </div>
                <div className="sm:col-span-7 space-y-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-teal-brand">Precision Diagnostics</span>
                  <h3 className="text-xl font-extrabold text-navy leading-tight">State-of-the-Art Technology</h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    Accurate imaging detects subtle eye conditions years earlier and ensures safer, customized surgical outcomes:
                  </p>
                  <ul className="space-y-1.5 text-xs text-slate-700 font-medium">
                    <li className="flex items-center gap-2"><span className="text-teal-brand font-bold">&#10003;</span> Spectral-Domain OCT Retinal &amp; Nerve Scan</li>
                    <li className="flex items-center gap-2"><span className="text-teal-brand font-bold">&#10003;</span> 3D Corneal Topography for Safe LASIK</li>
                    <li className="flex items-center gap-2"><span className="text-teal-brand font-bold">&#10003;</span> Optical Biometry &amp; Stitchless MICS Phaco</li>
                  </ul>
                  <div className="pt-1">
                    <Link href="/about-doctor#technology" className="inline-flex items-center gap-2 rounded-lg bg-navy hover:bg-navy-light text-white text-xs sm:text-sm font-semibold px-4 py-2.5 transition-colors">
                      <span>Know More</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. WHAT OUR PATIENTS SAY */}
      <section id="patient-stories" className="py-14 lg:py-16 bg-[#e6f2fb]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="section-heading-lines text-2xl sm:text-3xl font-extrabold text-navy tracking-tight">
              What Our Patients Say
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Rated <strong>{clinic.googleRating.ratingValue} / 5</strong> across <strong>{clinic.googleRating.reviewCount} verified Google reviews</strong> &bull;{" "}
              <a href={clinic.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-teal-brand hover:text-navy underline">
                View on Google Maps →
              </a>
            </p>
          </div>

          <TestimonialCarousel items={testimonials} />
        </div>
      </section>

      {/* 6B. CLINIC & SURGICAL GALLERY */}
      <section id="gallery" className="py-14 lg:py-16 bg-[#f5faff] border-y border-sky-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="section-heading-lines text-2xl sm:text-3xl font-extrabold text-navy tracking-tight">
              Clinic &amp; Surgical Gallery
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Inside our operating theatre, pediatric retina unit, and diagnostic care — click any photo to enlarge
            </p>
          </div>

          <GalleryGrid items={homeGallery} columns={4} />

          <div className="mt-8 text-center">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 rounded-lg bg-navy hover:bg-navy-light text-white text-xs sm:text-sm font-semibold px-6 py-3 shadow-sm transition-colors"
            >
              <span>View Full Gallery ({galleryItems.length} Photos)</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 7. EYE HEALTH BLOG */}
      <section id="blog" className="py-14 lg:py-16 bg-[#eef6fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="section-heading-lines text-2xl sm:text-3xl font-extrabold text-navy tracking-tight">
              Eye Health Blog
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">Tips, advice and latest updates for better eye health</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogPosts.slice(0, 3).map((post) => (
              <article key={post.slug} className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-card hover:shadow-soft transition-all flex flex-col">
                <Link href={`/blog/${post.slug}`} className="relative block aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    width={480}
                    height={300}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute bottom-3 left-3 rounded-md bg-white/90 backdrop-blur px-2.5 py-1 text-[11px] font-semibold text-navy shadow-sm">
                    {post.dateDisplay}
                  </span>
                </Link>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-teal-brand">{post.category} &bull; {post.readTime}</span>
                    <h3 className="mt-1 text-base font-bold text-navy leading-snug group-hover:text-teal-brand transition-colors">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h3>
                    <p className="mt-2 text-xs text-slate-600 leading-relaxed line-clamp-2">{post.excerpt}</p>
                  </div>
                  <Link href={`/blog/${post.slug}`} className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-teal-brand hover:text-navy transition-colors">
                    <span>Read More</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/blog" className="inline-flex items-center gap-2 rounded-lg bg-white hover:bg-sky-50 text-navy border border-sky-200 text-xs sm:text-sm font-semibold px-5 py-2.5 shadow-sm transition-colors">
              <span>View All Eye Health Guides</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 8. FAQ + INLINE BOOK APPOINTMENT SPLIT */}
      <section id="book-appointment" className="py-14 lg:py-16 bg-[#e6f2fb]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-navy tracking-tight">Frequently Asked Questions</h2>
              <p className="text-sm text-slate-600 mt-1 mb-5">Find answers to common eye care questions</p>
              <FaqAccordion items={homeFaqs} idPrefix="home" showQBadge />
            </div>

            <div className="lg:col-span-7">
              <BookingForm formIdPrefix="home-book" />
            </div>
          </div>
        </div>
      </section>

      {/* 9. CONTACT US + MAP + GET IN TOUCH */}
      <section id="contact" className="py-14 lg:py-16 bg-[#eef6fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-4 flex flex-col justify-center space-y-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-navy tracking-tight">Contact Us</h2>
                <p className="text-sm text-slate-600 mt-1">We&apos;re here to help you</p>
              </div>

              <ul className="space-y-3.5 text-sm text-slate-700 pt-1">
                <li className="flex items-start gap-3">
                  <span className="w-8 h-8 rounded-full bg-teal-soft text-teal-brand flex items-center justify-center shrink-0 mt-0.5">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-6-5.686-6-10a6 6 0 1112 0c0 4.314-6 10-6 10z" />
                      <circle cx="12" cy="11" r="2.2" />
                    </svg>
                  </span>
                  <span>{clinic.address}</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-teal-soft text-teal-brand flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </span>
                  <a href={`tel:${clinic.phoneRaw}`} className="font-semibold text-navy hover:text-teal-brand">{clinic.phoneDisplay}</a>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-teal-soft text-teal-brand flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="9" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 2" />
                    </svg>
                  </span>
                  <span>{clinic.hours}</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-5">
              <InteractiveMap
                showPinOverlay
                className="relative h-56 lg:h-full min-h-[210px] rounded-2xl overflow-hidden border border-slate-200 shadow-card bg-slate-100"
              />
            </div>

            <div className="lg:col-span-3">
              <div className="relative overflow-hidden h-full rounded-2xl bg-[#dff0fb] p-6 flex flex-col justify-between shadow-card">
                <svg className="pointer-events-none -right-6 -bottom-4 absolute w-36 h-24 text-teal-brand/20" viewBox="0 0 200 120" fill="none" aria-hidden="true">
                  <path d="M12 60C36 24 66 10 100 10C134 10 164 24 188 60C164 96 134 110 100 110C66 110 36 96 12 60Z" stroke="currentColor" strokeWidth="5" />
                  <circle cx="100" cy="60" r="28" stroke="currentColor" strokeWidth="5" />
                  <circle cx="100" cy="60" r="12" fill="currentColor" />
                </svg>
                <div className="relative z-10 space-y-2">
                  <h3 className="text-xl font-extrabold text-navy">Get in Touch</h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    Have questions about cataract lenses, LASIK eligibility, clinic directions, or reports?
                  </p>
                  <p className="text-xs text-slate-600">
                    Email: <a href={`mailto:${clinic.email}`} className="font-semibold text-navy hover:text-teal-brand">{clinic.email}</a>
                  </p>
                </div>
                <div className="relative z-10 mt-5">
                  <Link href="/contact" className="inline-flex items-center gap-2 rounded-lg bg-navy hover:bg-navy-light text-white text-xs sm:text-sm font-semibold px-4 py-2.5 transition-colors">
                    <span>Contact Us</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
