import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  webpack: (config) => {
    config.resolve.alias["@"] = path.resolve(__dirname, "src");
    return config;
  },
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/about-doctor.html", destination: "/about-doctor", permanent: true },
      { source: "/patient-stories.html", destination: "/patient-stories", permanent: true },
      { source: "/blog/index.html", destination: "/blog", permanent: true },
      { source: "/blog/:slug.html", destination: "/blog/:slug", permanent: true },
      { source: "/treatments/:slug.html", destination: "/treatments/:slug", permanent: true },
      { source: "/contact.html", destination: "/contact", permanent: true },
      { source: "/privacy-policy.html", destination: "/privacy-policy", permanent: true },
      { source: "/terms-and-conditions.html", destination: "/terms-and-conditions", permanent: true },
      { source: "/sitemap.html", destination: "/sitemap", permanent: true },
    ];
  },
};

export default nextConfig;
