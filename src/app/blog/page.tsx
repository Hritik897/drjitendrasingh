import type { Metadata } from "next";
import { clinic, blogPosts } from "@/lib/data";
import { BlogCatalog } from "@/components/BlogCatalog";
import { BookingForm } from "@/components/BookingForm";
import { BreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: `Eye Health Blog & Vision Care Tips | ${clinic.clinicName} ${clinic.city}`,
  description: `Read ophthalmologist-reviewed eye health articles by ${clinic.doctor.name} on reducing eye strain, natural vision care, and choosing eyeglasses.`,
  alternates: { canonical: "/blog" },
};

export default function BlogIndexPage() {
  return (
    <main>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "Eye Health Blog", url: "/blog" },
        ]}
      />
      <BlogCatalog posts={blogPosts} />
      <section className="py-12 bg-[#e6f2fb] border-t border-sky-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <BookingForm formIdPrefix="blogindex-book" />
        </div>
      </section>
    </main>
  );
}
