import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { clinic, services } from "@/lib/data";
import { BookingForm } from "@/components/BookingForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import { BreadcrumbJsonLd, FaqJsonLd } from "@/components/JsonLd";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/treatments/${service.slug}` },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      images: [service.image],
    },
    twitter: {
      card: "summary_large_image",
      title: service.metaTitle,
      description: service.metaDescription,
      images: [service.image],
    },
  };
}

export default async function TreatmentDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <main>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "Treatments", url: "/#treatments" },
          { name: service.title, url: `/treatments/${service.slug}` },
        ]}
      />
      <FaqJsonLd items={service.serviceFaqs} />

      <section className="hero-backdrop py-12 border-b border-sky-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-500 mb-3">
            <Link href="/" className="hover:text-navy">Home</Link>
            <span className="mx-1.5">/</span>
            <Link href="/#treatments" className="hover:text-navy">Treatments</Link>
            <span className="mx-1.5">/</span>
            <span className="text-navy font-semibold">{service.title}</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-navy tracking-tight">
            {service.title} in {clinic.city}
          </h1>
          <p className="mt-2 text-base text-slate-600 max-w-3xl">{service.summary}</p>
        </div>
      </section>

      {/* Quick Clinical Facts */}
      <section className="bg-[#f5faff] border-b border-sky-100 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl bg-white p-3.5 border border-sky-100 shadow-sm">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-teal-brand">Procedure Duration</span>
            <span className="block text-sm font-bold text-navy mt-1">{service.procedureTime}</span>
          </div>
          <div className="rounded-xl bg-white p-3.5 border border-sky-100 shadow-sm">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-teal-brand">Comfort / Anesthesia</span>
            <span className="block text-sm font-bold text-navy mt-1">{service.anesthesia}</span>
          </div>
          <div className="rounded-xl bg-white p-3.5 border border-sky-100 shadow-sm">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-teal-brand">Typical Recovery</span>
            <span className="block text-sm font-bold text-navy mt-1">{service.recoveryTime}</span>
          </div>
          <div className="rounded-xl bg-white p-3.5 border border-sky-100 shadow-sm">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-teal-brand">Specialist</span>
            <span className="block text-sm font-bold text-navy mt-1">{clinic.doctor.name}</span>
          </div>
        </div>
      </section>

      {/* Main Treatment Details */}
      <section className="py-14 bg-[#eef6fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <img
              src={service.image}
              alt={service.imageAlt}
              width={640}
              height={400}
              className="w-full h-72 sm:h-80 rounded-2xl shadow-card object-cover object-top"
            />
            <div className="rounded-2xl bg-white p-5 border border-sky-100 shadow-card space-y-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-teal-brand">Technology &amp; Diagnostics</span>
              <p className="text-sm font-bold text-navy">{service.technologyUsed}</p>
              <p className="text-xs text-slate-600 leading-relaxed">
                Evaluated personally by <strong>{clinic.doctor.name}</strong> ({clinic.doctor.qualification}, {clinic.doctor.institute}) at our {clinic.city} clinic.
              </p>
              <a href={`tel:${clinic.phoneRaw}`} className="inline-flex items-center gap-2 text-sm font-semibold text-teal-brand hover:text-navy">
                <span>Call {clinic.phoneDisplay}</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <div className="rounded-2xl bg-white p-6 border border-sky-100 shadow-card space-y-3">
              <h2 className="text-2xl font-extrabold text-navy">About {service.title} at Vision Care</h2>
              {service.overview.map((para, idx) => (
                <p key={idx} className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">{para}</p>
              ))}
            </div>

            <div>
              <h2 className="text-xl font-extrabold text-navy mb-4">Key Clinical Highlights</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.highlights.map((item) => (
                  <li key={item} className="rounded-xl bg-white p-4 border border-sky-100 shadow-sm text-sm text-slate-700 flex items-start gap-2.5">
                    <span className="text-teal-brand font-bold mt-0.5">&#10003;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-white p-6 border border-sky-100 shadow-card">
              <h2 className="text-xl font-extrabold text-navy mb-4">Common Signs &amp; When to Consult</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-600">
                {service.symptoms.map((sym) => (
                  <li key={sym} className="flex items-start gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-teal-brand shrink-0 mt-2" />
                    <span>{sym}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Step-by-Step Patient Journey */}
      <section className="py-12 bg-[#e6f2fb] border-y border-sky-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-extrabold text-navy text-center mb-8">Your 4-Step Care Journey</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {service.procedureSteps.map((st) => (
              <div key={st.step} className="rounded-2xl bg-white p-5 border border-sky-100 shadow-card">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-teal-soft text-teal-brand text-xs font-extrabold">
                  {st.step}
                </span>
                <h3 className="mt-3 text-base font-bold text-navy">{st.title}</h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">{st.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Treatment FAQs + Booking */}
      <section className="py-14 bg-[#eef6fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5">
            <h2 className="text-2xl font-extrabold text-navy mb-2">{service.shortTitle} FAQs</h2>
            <p className="text-sm text-slate-600 mb-5">Answers to common patient questions</p>
            <FaqAccordion
              items={service.serviceFaqs}
              idPrefix={`srv-${service.slug}`}
              defaultOpenFirst
            />
          </div>

          <div className="lg:col-span-7">
            <BookingForm
              formIdPrefix={`srv-${service.slug}`}
              selectedServiceSlug={service.slug}
            />
          </div>
        </div>
      </section>

      {/* Explore Other Treatments */}
      <section className="py-12 bg-[#e6f2fb] border-t border-sky-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl font-extrabold text-navy mb-5">Explore Other Eye Treatments</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {services
              .filter((s) => s.slug !== service.slug)
              .map((other) => (
                <Link
                  key={other.slug}
                  href={`/treatments/${other.slug}`}
                  className="bg-white rounded-xl p-4 border border-sky-100 shadow-sm hover:shadow-card transition-shadow text-center"
                >
                  <span className="block text-sm font-bold text-navy">{other.shortTitle}</span>
                  <span className="block text-xs font-semibold text-teal-brand mt-1">View Details →</span>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </main>
  );
}
