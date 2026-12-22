import type { Metadata } from "next";
import Link from "next/link";
import { clinic } from "@/lib/data";
import { BookingForm } from "@/components/BookingForm";
import { BreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: `${clinic.doctor.name} — Ophthalmologist in ${clinic.city} | ${clinic.clinicName}`,
  description: `Meet ${clinic.doctor.name} (${clinic.doctor.qualification}, ${clinic.doctor.institute}) with 13+ years of experience in Cataract, LASIK & Retina care in ${clinic.city}.`,
  alternates: { canonical: "/about-doctor" },
};

export default function AboutDoctorPage() {
  return (
    <main>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "About Doctor", url: "/about-doctor" },
        ]}
      />

      <section className="hero-backdrop py-12 border-b border-sky-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-600 mb-3">
            <Link href="/" className="hover:text-navy">Home</Link>
            <span className="mx-1.5">/</span>
            <span className="text-navy font-semibold">About Doctor</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-navy tracking-tight">
            {clinic.doctor.name} — {clinic.doctor.title}
          </h1>
          <p className="mt-2 text-base text-slate-600 max-w-3xl">
            {clinic.doctor.qualification} ({clinic.doctor.institute}) &bull; MBBS ({clinic.doctor.mbbsInstitute})
          </p>
        </div>
      </section>

      {/* Trust Stats Bar */}
      <section className="bg-[#f5faff] border-b border-sky-100 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {clinic.stats.map((stat) => (
            <div key={stat.label} className="rounded-xl bg-white border border-sky-100 p-4 text-center shadow-sm">
              <span className="block text-2xl sm:text-3xl font-extrabold text-navy">{stat.value}</span>
              <span className="block text-xs font-medium text-slate-600 mt-1">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Doctor Profile & Qualifications */}
      <section className="py-14 bg-[#eef6fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <img
              src="/assets/images/about-exam.webp"
              alt={`${clinic.doctor.name} performing comprehensive slit-lamp examination`}
              width={640}
              height={480}
              className="w-full rounded-2xl shadow-card object-cover"
            />
            <div className="rounded-2xl bg-white p-5 border border-sky-100 shadow-sm space-y-2 text-xs">
              <p className="font-bold uppercase tracking-wider text-teal-brand">Medical Council Registrations</p>
              {clinic.doctor.registrations.map((reg) => (
                <p key={reg} className="font-semibold text-navy">{reg}</p>
              ))}
              <p className="text-slate-600 pt-1">Languages: Hindi &amp; English</p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-teal-brand">Clinical Excellence &amp; Surgical Precision</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy">About {clinic.doctor.name}</h2>
            <p className="text-slate-700 leading-relaxed">{clinic.doctor.bio}</p>
            {clinic.doctor.extendedBio.map((para, idx) => (
              <p key={idx} className="text-slate-600 leading-relaxed">{para}</p>
            ))}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
              {clinic.doctor.credentials.map((cred) => (
                <div key={cred.degree} className="rounded-xl bg-white p-4 border border-sky-100 shadow-sm">
                  <p className="text-sm font-bold text-navy">{cred.degree}</p>
                  <p className="text-xs font-semibold text-teal-brand mt-0.5">{cred.institution}</p>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{cred.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Surgical Experience & Clinical Volume */}
      <section className="py-14 bg-[#e6f2fb] border-y border-sky-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-9">
            <span className="text-xs font-bold uppercase tracking-widest text-teal-brand">Proven Hands-On Mastery</span>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-navy">Surgical &amp; Procedural Experience</h2>
            <p className="mt-2 text-sm text-slate-600">
              High-volume independent surgical experience across anterior segment, corneal transplant, trauma repair, and medical retina
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {clinic.doctor.surgicalExperience.map((item) => (
              <div key={item.procedure} className="rounded-xl bg-white p-5 border border-sky-100 shadow-card">
                <span className="inline-block text-lg font-extrabold text-teal-brand">{item.count}</span>
                <h3 className="mt-1.5 text-sm font-bold text-navy leading-snug">{item.procedure}</h3>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl bg-white p-6 border border-sky-100 shadow-card">
            <h3 className="text-lg font-extrabold text-navy mb-3">Diagnostic, Laser &amp; Specialized Surgical Capabilities</h3>
            <div className="flex flex-wrap gap-2">
              {clinic.doctor.proceduresAndDiagnostics.map((proc) => (
                <span key={proc} className="rounded-full bg-[#eef6fc] border border-sky-100 px-3.5 py-1.5 text-xs font-semibold text-navy">
                  {proc}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Work Experience Timeline & Professional Memberships */}
      <section className="py-14 bg-[#eef6fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-7 border border-sky-100 shadow-card">
            <h2 className="text-xl sm:text-2xl font-extrabold text-navy mb-5">Clinical &amp; Hospital Experience</h2>
            <div className="space-y-4">
              {clinic.doctor.workHistory.map((job) => (
                <div key={`${job.role}-${job.period}`} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 pb-3 border-b border-slate-100 last:border-0 last:pb-0">
                  <div>
                    <h3 className="text-sm font-bold text-navy">{job.role}</h3>
                    <p className="text-xs text-slate-600">{job.place}</p>
                  </div>
                  <span className="inline-block self-start sm:self-auto rounded-full bg-teal-soft text-teal-brand text-[11px] font-bold px-3 py-1">
                    {job.period}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-sky-100 shadow-card">
              <h2 className="text-xl font-extrabold text-navy mb-3">Professional Memberships</h2>
              <ul className="space-y-2 text-sm text-slate-700">
                {clinic.doctor.memberships.map((mem) => (
                  <li key={mem} className="flex items-start gap-2">
                    <span className="text-teal-brand font-bold">&#10003;</span>
                    <span>{mem}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-sky-100 shadow-card">
              <h2 className="text-xl font-extrabold text-navy mb-3">Research, Academic &amp; Outreach</h2>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {clinic.doctor.academicHighlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-2">
                    <span className="text-teal-brand font-bold">&bull;</span>
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Diagnostic Technology */}
      <section id="technology" className="py-14 bg-[#e6f2fb] border-t border-sky-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 bg-white rounded-2xl p-6 sm:p-8 border border-sky-100 shadow-card flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-teal-brand">Diagnostic Precision</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-navy">State-of-the-Art Ophthalmic Technology</h2>
              <p className="text-slate-600 leading-relaxed">
                Every evaluation by {clinic.doctor.name} is supported by modern diagnostic protocols—from Pentacam corneal tomography and Spectral-Domain OCT to Fundus Fluorescein Angiography and IOL Master optical biometry.
              </p>
              <ul className="space-y-2.5 text-sm text-slate-700 pt-1">
                <li className="flex items-center gap-2"><span className="text-teal-brand font-bold">&#10003;</span> Pentacam 3D Corneal Mapping &amp; Keratoconus Screening</li>
                <li className="flex items-center gap-2"><span className="text-teal-brand font-bold">&#10003;</span> Spectral-Domain OCT (SD-OCT) &amp; FFA Retinal Imaging</li>
                <li className="flex items-center gap-2"><span className="text-teal-brand font-bold">&#10003;</span> IOL Master &amp; A-Scan Biometry for Cataract Precision</li>
                <li className="flex items-center gap-2"><span className="text-teal-brand font-bold">&#10003;</span> YAG Capsulotomy, YAG PI &amp; Medical Retina Lasers</li>
              </ul>
            </div>
            <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-semibold text-slate-600">Computerized Refraction &amp; Digital Slit-Lamp Suite</span>
              <a href="#about-book-name" className="inline-flex items-center gap-1.5 rounded-lg bg-navy hover:bg-navy-light text-white text-xs font-semibold px-4 py-2 transition-colors">
                <span>Book Consultation</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
          <div className="lg:col-span-6 relative min-h-[300px] lg:min-h-0 rounded-2xl overflow-hidden shadow-card bg-white border border-sky-100">
            <img
              src="/assets/images/tech-equipment.webp"
              alt="Ophthalmic diagnostic equipment and digital acuity setup at Dr. Jitendra Singh's Raja Park Jaipur clinic"
              width={560}
              height={747}
              loading="lazy"
              className="w-full h-80 lg:h-full lg:absolute lg:inset-0 object-cover object-center"
            />
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#eef6fc]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <BookingForm formIdPrefix="about-book" />
        </div>
      </section>
    </main>
  );
}
