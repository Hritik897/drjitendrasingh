import type { Metadata } from "next";
import Link from "next/link";
import { clinic, services, blogPosts } from "@/lib/data";

export const metadata: Metadata = {
  title: `HTML Sitemap | ${clinic.clinicName}`,
  description: `HTML Sitemap for ${clinic.clinicName} — ${clinic.clinicSubtitle}, ${clinic.locationShort}.`,
  alternates: { canonical: "/sitemap" },
};

export default function HtmlSitemapPage() {
  return (
    <main className="py-12 bg-[#eef6fc]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500 mb-3">
          <Link href="/" className="hover:text-navy">Home</Link>
          <span className="mx-1.5">/</span>
          <span className="text-navy font-semibold">HTML Sitemap</span>
        </nav>
        <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-6">HTML Sitemap</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-white p-6 border border-sky-100 shadow-card">
            <h2 className="text-lg font-bold text-navy mb-3">Main Clinic Pages</h2>
            <ul className="space-y-2 text-sm text-teal-brand font-medium">
              <li><Link href="/" className="hover:underline">Home — Vision Care Eye Specialist Clinic</Link></li>
              <li><Link href="/about-doctor" className="hover:underline">About {clinic.doctor.name} ({clinic.doctor.qualification})</Link></li>
              <li><Link href="/patient-stories" className="hover:underline">Patient Stories &amp; Testimonials</Link></li>
              <li><Link href="/gallery" className="hover:underline">Clinic &amp; Surgical Gallery</Link></li>
              <li><Link href="/blog" className="hover:underline">Eye Health Blog</Link></li>
              <li><Link href="/contact" className="hover:underline">Contact &amp; Appointment Booking</Link></li>
            </ul>
          </div>
          <div className="rounded-2xl bg-white p-6 border border-sky-100 shadow-card">
            <h2 className="text-lg font-bold text-navy mb-3">Eye Treatments &amp; Services</h2>
            <ul className="space-y-2 text-sm text-teal-brand font-medium">
              {services.map((srv) => (
                <li key={srv.slug}>
                  <Link href={`/treatments/${srv.slug}`} className="hover:underline">
                    {srv.title} in {clinic.city}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-white p-6 border border-sky-100 shadow-card sm:col-span-2">
            <h2 className="text-lg font-bold text-navy mb-3">Eye Health Blog Articles</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-teal-brand font-medium">
              {blogPosts.map((post) => (
                <li key={post.slug}>
                  <Link href={`/blog/${post.slug}`} className="hover:underline">
                    {post.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
