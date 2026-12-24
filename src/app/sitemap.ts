import type { MetadataRoute } from "next";
import { clinic, services, blogPosts } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${clinic.siteUrl}/`, lastModified: now, priority: 1.0 },
    { url: `${clinic.siteUrl}/about-doctor`, lastModified: now, priority: 0.9 },
    { url: `${clinic.siteUrl}/patient-stories`, lastModified: now, priority: 0.8 },
    { url: `${clinic.siteUrl}/gallery`, lastModified: now, priority: 0.8 },
    { url: `${clinic.siteUrl}/blog`, lastModified: now, priority: 0.8 },
    { url: `${clinic.siteUrl}/contact`, lastModified: now, priority: 0.9 },
    { url: `${clinic.siteUrl}/privacy-policy`, lastModified: now, priority: 0.4 },
    { url: `${clinic.siteUrl}/terms-and-conditions`, lastModified: now, priority: 0.4 },
    { url: `${clinic.siteUrl}/sitemap`, lastModified: now, priority: 0.4 },
  ];

  const treatmentRoutes: MetadataRoute.Sitemap = services.map((srv) => ({
    url: `${clinic.siteUrl}/treatments/${srv.slug}`,
    lastModified: now,
    priority: 0.9,
  }));

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${clinic.siteUrl}/blog/${post.slug}`,
    lastModified: now,
    priority: 0.7,
  }));

  return [...staticRoutes, ...treatmentRoutes, ...blogRoutes];
}
