import type { Metadata } from "next";
import Link from "next/link";
import { clinic, services, faqs } from "@/lib/data";
import { ContactForm } from "@/components/ContactForm";
import { InteractiveMap } from "@/components/InteractiveMap";
import { FaqAccordion } from "@/components/FaqAccordion";
import { BreadcrumbJsonLd, FaqJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: `Contact Us — ${clinic.clinicName} Eye Specialist Clinic in ${clinic.city}`,
  description: `Contact ${clinic.clinicName} at ${clinic.address}. Call ${clinic.phoneDisplay}, view clinic directions, or send a message directly to ${clinic.doctor.name}'s clinic team.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "Contact Us", url: "/contact" },
        ]}
      />
      <FaqJsonLd items={faqs} />

      <section className="hero-backdrop py-12 border-b border-sky-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-500 mb-3">
            <Link href="/" className="hover:text-navy">Home</Link>
            <span className="mx-1.5">/</span>
            <span className="text-navy font-semibold">Contact Us</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-navy tracking-tight">
            Contact {clinic.clinicName} — {clinic.city}
          </h1>
          <p className="mt-2 text-base text-slate-600 max-w-2xl">
            Book an eye check-up, request cataract or LASIK second opinions, or visit our specialist eye clinic in {clinic.locationShort}.
          </p>
        </div>
      </section>

      <section className="py-14 bg-[#eef6fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl bg-white p-6 border border-sky-100 shadow-card space-y-4">
              <h2 className="text-xl font-extrabold text-navy">Clinic Details</h2>
              <p className="text-sm text-slate-700"><strong>Address:</strong> {clinic.address}</p>
              <p className="text-sm text-slate-700">
                <strong>Phone:</strong>{" "}
                <a href={`tel:${clinic.phoneRaw}`} className="text-teal-brand font-semibold">{clinic.phoneDisplay}</a>{" "}
                <span className="text-slate-600">
                  / <a href={`tel:${clinic.alternatePhoneRaw}`} className="hover:text-navy">{clinic.alternatePhoneDisplay}</a>
                </span>
              </p>
              <p className="text-sm text-slate-700">
                <strong>Email:</strong>{" "}
                <a href={`mailto:${clinic.email}`} className="text-teal-brand font-semibold">{clinic.email}</a>
              </p>
              <p className="text-sm text-slate-700"><strong>Clinic Hours:</strong> {clinic.hours}</p>
              <p className="pt-1">
                <a href={clinic.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-brand hover:text-navy underline">
                  <span>Rated {clinic.googleRating.ratingValue}★ ({clinic.googleRating.reviewCount} Google Reviews) — Open in Google Maps →</span>
                </a>
              </p>
            </div>

            <InteractiveMap />
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Visit Preparation & Directions */}
      <section className="py-12 bg-[#e6f2fb] border-y border-sky-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-sky-100 shadow-card space-y-3">
            <h2 className="text-xl font-extrabold text-navy">Directions &amp; Clinic Accessibility</h2>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li><strong className="text-navy">Landmarks:</strong> {clinic.visitInfo.landmarks}</li>
              <li><strong className="text-navy">Parking &amp; Access:</strong> {clinic.visitInfo.parking}</li>
              <li><strong className="text-navy">Languages:</strong> {clinic.visitInfo.languages}</li>
              <li><strong className="text-navy">Urgent Eye Care:</strong> {clinic.visitInfo.emergency}</li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-sky-100 shadow-card space-y-3">
            <h2 className="text-xl font-extrabold text-navy">What to Bring for Your Appointment</h2>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li className="flex items-start gap-2"><span className="text-teal-brand font-bold">&#10003;</span> Your current eyeglasses or contact lens prescription details</li>
              <li className="flex items-start gap-2"><span className="text-teal-brand font-bold">&#10003;</span> Any past eye reports, OCT scans, or surgical discharge summaries</li>
              <li className="flex items-start gap-2"><span className="text-teal-brand font-bold">&#10003;</span> List of ongoing medications (diabetes, blood pressure, or eye drops)</li>
              <li className="flex items-start gap-2"><span className="text-teal-brand font-bold">&#10003;</span> Sunglasses for comfortable exit if pupil dilation drops are used</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Areas Served & Comprehensive Care */}
      <section className="py-12 bg-[#e6f2fb] border-t border-sky-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-sky-100 shadow-card grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-2.5">
              <span className="text-xs font-bold uppercase tracking-widest text-teal-brand">Serving Families Across {clinic.city} &amp; Rajasthan</span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-navy">Convenient Eye Care Near You in {clinic.locationShort}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Patients visit {clinic.clinicName} at Govind Marg, Raja Park from Adarsh Nagar, Jawahar Nagar, Malviya Nagar, C-Scheme, Tonk Road, Vaishali Nagar, and across Jaipur for trusted ophthalmology consultations, painless phaco cataract surgery, keratoplasty, medical retina, glaucoma monitoring, and pediatric vision checkups.
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-wrap gap-2 lg:justify-end">
              {services.map((srv) => (
                <Link key={srv.slug} href={`/treatments/${srv.slug}`} className="rounded-full bg-[#eef6fc] hover:bg-teal-soft border border-sky-100 px-3.5 py-1.5 text-xs font-semibold text-navy transition-colors">
                  {srv.shortTitle}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Full Clinic FAQs */}
      <section className="py-14 bg-[#eef6fc]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-extrabold text-navy text-center mb-2">Frequently Asked Questions</h2>
          <p className="text-sm text-slate-600 text-center mb-6">Everything you need to know before visiting {clinic.clinicName}</p>
          <FaqAccordion items={faqs} idPrefix="contact" defaultOpenFirst />
        </div>
      </section>
    </main>
  );
}
