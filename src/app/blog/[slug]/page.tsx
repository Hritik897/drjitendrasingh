import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { clinic, blogPosts } from "@/lib/data";
import { BookingForm } from "@/components/BookingForm";
import { ArticleJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.metaTitle,
      description: post.metaDescription,
      images: [post.image],
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle,
      description: post.metaDescription,
      images: [post.image],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    datePublished: post.dateISO,
    image: `${clinic.siteUrl}${post.image}`,
    author: {
      "@type": "Physician",
      name: clinic.doctor.name,
    },
    publisher: {
      "@type": "Organization",
      name: clinic.clinicName,
    },
  };

  return (
    <main>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "Eye Health Blog", url: "/blog" },
          { name: post.title, url: `/blog/${post.slug}` },
        ]}
      />
      <ArticleJsonLd schema={articleSchema} />

      <article className="py-12 bg-[#eef6fc]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-500 mb-4">
            <Link href="/" className="hover:text-navy">Home</Link>
            <span className="mx-1.5">/</span>
            <Link href="/blog" className="hover:text-navy">Eye Health Blog</Link>
            <span className="mx-1.5">/</span>
            <span className="text-navy font-semibold">{post.title}</span>
          </nav>

          <span className="inline-block rounded-full bg-teal-soft text-teal-brand text-xs font-bold px-3 py-1">
            {post.category} &bull; {post.readTime}
          </span>
          <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold text-navy tracking-tight leading-tight">
            {post.title}
          </h1>
          <p className="mt-3 text-xs text-slate-600">
            Medically reviewed by{" "}
            <Link href="/about-doctor" className="font-semibold text-navy hover:text-teal-brand">
              {clinic.doctor.name}
            </Link>{" "}
            ({clinic.doctor.qualification}, {clinic.doctor.institute}) &bull; Published {post.dateDisplay}
          </p>

          <div className="mt-6 rounded-2xl overflow-hidden shadow-card">
            <img src={post.image} alt={post.imageAlt} width={800} height={450} className="w-full max-h-[420px] object-cover" />
          </div>

          <div className="mt-8 rounded-2xl bg-white p-6 sm:p-8 border border-sky-100 shadow-card space-y-6">
            <p className="text-base font-medium text-slate-700 leading-relaxed border-l-4 border-teal-brand pl-4">
              {post.excerpt}
            </p>

            {post.sections.map((sec) => (
              <section key={sec.heading} className="space-y-3">
                <h2 className="text-xl sm:text-2xl font-extrabold text-navy">{sec.heading}</h2>
                {sec.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}

            {post.keyTakeaways && post.keyTakeaways.length > 0 && (
              <div className="rounded-xl bg-[#eef6fc] p-5 border border-sky-100">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-navy mb-2.5">Key Clinical Takeaways</h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  {post.keyTakeaways.map((tip) => (
                    <li key={tip} className="flex items-start gap-2">
                      <span className="text-teal-brand font-bold">&#10003;</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {post.relatedTreatment && (
              <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-teal-brand">Need Specialist Evaluation?</p>
                  <p className="text-sm font-semibold text-navy">{clinic.doctor.name} &bull; {clinic.locationShort}</p>
                </div>
                <Link
                  href={`/treatments/${post.relatedTreatment.slug}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-navy hover:bg-navy-light text-white text-xs sm:text-sm font-semibold px-4 py-2.5 transition-colors"
                >
                  <span>{post.relatedTreatment.label}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            )}
          </div>

          {/* Related Articles */}
          <div className="mt-10">
            <h2 className="text-xl font-extrabold text-navy mb-4">More Eye Health Guides</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {blogPosts
                .filter((p) => p.slug !== post.slug)
                .slice(0, 2)
                .map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/blog/${rel.slug}`}
                    className="bg-white rounded-xl p-4 border border-sky-100 shadow-sm hover:shadow-card transition-shadow flex items-center gap-4"
                  >
                    <img src={rel.image} alt={rel.imageAlt} width={96} height={64} loading="lazy" className="w-24 h-16 rounded-lg object-cover shrink-0" />
                    <div>
                      <span className="text-[10px] font-bold uppercase text-teal-brand">{rel.category}</span>
                      <p className="text-sm font-bold text-navy leading-snug mt-0.5">{rel.title}</p>
                    </div>
                  </Link>
                ))}
            </div>
          </div>

          <div className="mt-10">
            <BookingForm formIdPrefix={`blog-${post.slug}`} />
          </div>
        </div>
      </article>
    </main>
  );
}
