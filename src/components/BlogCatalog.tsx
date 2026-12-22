"use client";

import { useState } from "react";
import Link from "next/link";
import type { BlogPostItem } from "@/lib/data";

export function BlogCatalog({ posts }: { posts: BlogPostItem[] }) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const categories = Array.from(new Set(posts.map((p) => p.category)));
  const filteredPosts =
    selectedCategory === "all"
      ? posts
      : posts.filter((p) => p.category === selectedCategory);

  return (
    <>
      <section className="hero-backdrop py-12 border-b border-sky-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-500 mb-3">
            <Link href="/" className="hover:text-navy">Home</Link>
            <span className="mx-1.5">/</span>
            <span className="text-navy font-semibold">Eye Health Blog</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-navy tracking-tight">Eye Health Blog &amp; Patient Guides</h1>
          <p className="mt-2 text-base text-slate-600 max-w-2xl">
            Medically reviewed guides on digital eye strain, cataract recovery, LASIK safety, glaucoma prevention, and daily vision care by Dr. Jitendra Singh.
          </p>

          {/* Category Filter Pills */}
          <div className="mt-6 flex flex-wrap items-center gap-2" role="group" aria-label="Filter articles by topic">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={
                selectedCategory === "all"
                  ? "rounded-full bg-navy text-white px-4 py-1.5 text-xs font-semibold transition-colors"
                  : "rounded-full bg-white text-slate-700 border border-sky-100 hover:border-teal-brand px-4 py-1.5 text-xs font-semibold transition-colors"
              }
            >
              All Articles
            </button>
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={
                    active
                      ? "rounded-full bg-navy text-white px-4 py-1.5 text-xs font-semibold transition-colors"
                      : "rounded-full bg-white text-slate-700 border border-sky-100 hover:border-teal-brand px-4 py-1.5 text-xs font-semibold transition-colors"
                  }
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#eef6fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post) => (
            <article key={post.slug} className="group bg-white rounded-2xl overflow-hidden border border-sky-100 shadow-card hover:shadow-soft transition-all flex flex-col">
              <Link href={`/blog/${post.slug}`} className="relative block aspect-[16/10] overflow-hidden bg-slate-100">
                <img src={post.image} alt={post.imageAlt} width={480} height={300} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                <span className="absolute bottom-3 left-3 rounded-md bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-navy">{post.dateDisplay}</span>
              </Link>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-teal-brand">{post.category} &bull; {post.readTime}</span>
                  <h2 className="mt-1.5 text-lg font-bold text-navy group-hover:text-teal-brand transition-colors leading-snug">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{post.excerpt}</p>
                </div>
                <Link href={`/blog/${post.slug}`} className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-teal-brand hover:text-navy">
                  <span>Read Full Article</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
