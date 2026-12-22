import type { Metadata } from "next";
import Link from "next/link";
import { clinic } from "@/lib/data";

export const metadata: Metadata = {
  title: `Terms & Conditions | ${clinic.clinicName}`,
  description: `Terms & Conditions for ${clinic.clinicName} — ${clinic.clinicSubtitle}, ${clinic.locationShort}.`,
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return (
    <main className="py-12 bg-[#eef6fc]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500 mb-3">
          <Link href="/" className="hover:text-navy">Home</Link>
          <span className="mx-1.5">/</span>
          <span className="text-navy font-semibold">Terms &amp; Conditions</span>
        </nav>
        <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-6">Terms &amp; Conditions</h1>

        <div className="rounded-2xl bg-white p-6 sm:p-8 border border-sky-100 shadow-card space-y-5 text-sm text-slate-600 leading-relaxed">
          <h2 className="text-lg font-bold text-navy">1. Medical Disclaimer</h2>
          <p>
            Educational content, treatment descriptions, FAQs, and eye health articles published on {clinic.clinicName} are intended strictly for general patient awareness and do not replace an in-person clinical eye examination or diagnosis by {clinic.doctor.name} or a qualified ophthalmologist.
          </p>
          <h2 className="text-lg font-bold text-navy">2. Emergency Eye Care</h2>
          <p>
            If you experience sudden vision loss, acute severe eye pain, chemical exposure, or eye trauma, please call{" "}
            <a href={`tel:${clinic.phoneRaw}`} className="text-teal-brand font-semibold">{clinic.phoneDisplay}</a> immediately or visit the nearest emergency medical center.
          </p>
          <h2 className="text-lg font-bold text-navy">3. Appointment Scheduling</h2>
          <p>
            Appointment slots submitted via our online booking form or WhatsApp are subject to confirmation by our clinic coordination team during working hours ({clinic.hours}).
          </p>
        </div>
      </div>
    </main>
  );
}
