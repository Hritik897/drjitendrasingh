import type { Metadata } from "next";
import Link from "next/link";
import { clinic } from "@/lib/data";

export const metadata: Metadata = {
  title: `Privacy Policy | ${clinic.clinicName}`,
  description: `Privacy Policy for ${clinic.clinicName} — ${clinic.clinicSubtitle}, ${clinic.locationShort}.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="py-12 bg-[#eef6fc]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500 mb-3">
          <Link href="/" className="hover:text-navy">Home</Link>
          <span className="mx-1.5">/</span>
          <span className="text-navy font-semibold">Privacy Policy</span>
        </nav>
        <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-6">Privacy Policy</h1>

        <div className="rounded-2xl bg-white p-6 sm:p-8 border border-sky-100 shadow-card space-y-5 text-sm text-slate-600 leading-relaxed">
          <h2 className="text-lg font-bold text-navy">1. Patient Information &amp; Zero-Backend Architecture</h2>
          <p>
            At <strong>{clinic.clinicName} — {clinic.clinicSubtitle}</strong>, your privacy is our priority. This website does not store, sell, or log personal health information on third-party application servers.
          </p>
          <h2 className="text-lg font-bold text-navy">2. Appointment Request Handling</h2>
          <p>
            Details you enter into the appointment booking form (name, phone number, selected eye service, preferred date, and optional description) are formatted locally inside your browser to open an encrypted WhatsApp consultation request directly to our clinic front desk ({clinic.phoneDisplay}) only when you choose to send it.
          </p>
          <h2 className="text-lg font-bold text-navy">3. Contact for Privacy Inquiries</h2>
          <p>
            For questions regarding medical records, clinical confidentiality, or appointment data, please contact us at{" "}
            <a href={`mailto:${clinic.email}`} className="text-teal-brand font-semibold">{clinic.email}</a> or visit {clinic.address}.
          </p>
        </div>
      </div>
    </main>
  );
}
