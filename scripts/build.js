const fs = require("fs");
const path = require("path");
const ejs = require("ejs");
const sharp = require("sharp");
const { minify } = require("terser");

const ROOT = path.resolve(__dirname, "..");
const SRC = path.join(ROOT, "src");
const DIST = path.join(ROOT, "dist");

const readJson = (file) => JSON.parse(fs.readFileSync(path.join(SRC, "data", file), "utf8"));

const clinic = readJson("clinic.json");
const services = readJson("services.json");
const testimonials = readJson("testimonials.json");
const blogPosts = readJson("blog.json");
const faqs = readJson("faqs.json");

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

async function optimizeImages() {
  const srcImgDir = path.join(SRC, "assets", "images");
  const destImgDir = path.join(DIST, "assets", "images");
  ensureDir(destImgDir);

  const widthRules = {
    "hero-doctor.jpg": 640,
    "about-exam.jpg": 640,
    "tech-equipment.jpg": 560,
    "jaipur-map.jpg": 640,
    "patient-1.jpg": 128,
    "patient-2.jpg": 128,
    "patient-3.jpg": 128
  };

  for (const entry of fs.readdirSync(srcImgDir)) {
    const srcPath = path.join(srcImgDir, entry);
    if (!fs.statSync(srcPath).isFile()) continue;
    if (!/\.(jpe?g|png)$/i.test(entry)) {
      fs.copyFileSync(srcPath, path.join(destImgDir, entry));
      continue;
    }

    const baseName = entry.replace(/\.(jpe?g|png)$/i, "");
    const targetWidth =
      widthRules[entry] ||
      (entry.startsWith("treatment-") ? 480 : entry.startsWith("blog-") ? 600 : 800);

    await sharp(srcPath)
      .resize({ width: targetWidth, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(path.join(destImgDir, `${baseName}.webp`));

    if (entry === "hero-doctor.jpg") {
      await sharp(srcPath)
        .resize({ width: 480, withoutEnlargement: true })
        .webp({ quality: 78 })
        .toFile(path.join(destImgDir, "hero-doctor-480.webp"));
    }
  }
}

async function minifyClientJs() {
  const jsSrcPath = path.join(SRC, "js", "main.js");
  const jsDestDir = path.join(DIST, "assets", "js");
  ensureDir(jsDestDir);
  const rawJs = fs.readFileSync(jsSrcPath, "utf8");
  const result = await minify(rawJs, { compress: true, mangle: true });
  fs.writeFileSync(path.join(jsDestDir, "main.js"), result.code || rawJs, "utf8");
}

function renderPage(templateRelPath, outputRelPath, data) {
  const templatePath = path.join(SRC, "views", templateRelPath);
  const templateStr = fs.readFileSync(templatePath, "utf8");
  const html = ejs.render(
    templateStr,
    {
      clinic,
      services,
      testimonials,
      blogPosts,
      faqs,
      ...data
    },
    {
      filename: templatePath
    }
  );
  const outPath = path.join(DIST, outputRelPath);
  ensureDir(path.dirname(outPath));
  fs.writeFileSync(outPath, html, "utf8");
  return outputRelPath.replace(/\\/g, "/");
}

async function build() {
  ensureDir(DIST);

  await optimizeImages();
  await minifyClientJs();

  if (fs.existsSync(path.join(SRC, "assets", "robots.txt"))) {
    fs.copyFileSync(path.join(SRC, "assets", "robots.txt"), path.join(DIST, "robots.txt"));
  }

  const cssPath = path.join(DIST, "assets", "css", "styles.css");
  const inlineCss = fs.existsSync(cssPath) ? fs.readFileSync(cssPath, "utf8") : "";

  const generatedRoutes = [];

  // 1. Homepage
  generatedRoutes.push({
    path: renderPage("pages/index.ejs", "index.html", {
      inlineCss,
      seo: {
        title: `Eye Specialist in ${clinic.city} | ${clinic.clinicName} — ${clinic.doctor.name}`,
        description: `Visit ${clinic.clinicName} in ${clinic.city} for expert Cataract, LASIK, Glaucoma, Retina & Pediatric eye care by ${clinic.doctor.name} (${clinic.doctor.qualification}, 13+ yrs exp).`,
        canonical: `${clinic.siteUrl}/`,
        preloadHero: true
      },
      pageFaqs: faqs.slice(0, 4)
    }),
    priority: "1.0"
  });

  // 2. About Doctor
  generatedRoutes.push({
    path: renderPage("pages/about-doctor.ejs", "about-doctor.html", {
      inlineCss,
      seo: {
        title: `${clinic.doctor.name} — Ophthalmologist in ${clinic.city} | ${clinic.clinicName}`,
        description: `Meet ${clinic.doctor.name} (${clinic.doctor.qualification}, ${clinic.doctor.institute}) with 13+ years of experience in Cataract, LASIK & Retina care in ${clinic.city}.`,
        canonical: `${clinic.siteUrl}/about-doctor.html`
      },
      breadcrumbs: [
        { name: "Home", url: "/" },
        { name: "About Doctor", url: "/about-doctor.html" }
      ]
    }),
    priority: "0.9"
  });

  // 3. Dedicated SEO Treatment Pages
  for (const service of services) {
    generatedRoutes.push({
      path: renderPage("pages/treatment-detail.ejs", `treatments/${service.slug}.html`, {
        inlineCss,
        service,
        seo: {
          title: service.metaTitle,
          description: service.metaDescription,
          canonical: `${clinic.siteUrl}/treatments/${service.slug}.html`,
          ogImage: service.image
        },
        breadcrumbs: [
          { name: "Home", url: "/" },
          { name: "Treatments", url: "/#treatments" },
          { name: service.title, url: `/treatments/${service.slug}.html` }
        ],
        pageFaqs: service.serviceFaqs
      }),
      priority: "0.9"
    });
  }

  // 4. Patient Stories
  generatedRoutes.push({
    path: renderPage("pages/patient-stories.ejs", "patient-stories.html", {
      inlineCss,
      seo: {
        title: `Patient Stories & Eye Care Reviews | ${clinic.clinicName} ${clinic.city}`,
        description: `Read verified patient testimonials for Cataract, LASIK, Glaucoma, and Pediatric eye treatments by ${clinic.doctor.name} at ${clinic.clinicName}.`,
        canonical: `${clinic.siteUrl}/patient-stories.html`
      },
      breadcrumbs: [
        { name: "Home", url: "/" },
        { name: "Patient Stories", url: "/patient-stories.html" }
      ]
    }),
    priority: "0.8"
  });

  // 5. Blog Index & Individual Blog Articles
  generatedRoutes.push({
    path: renderPage("pages/blog-index.ejs", "blog/index.html", {
      inlineCss,
      seo: {
        title: `Eye Health Blog & Vision Care Tips | ${clinic.clinicName} ${clinic.city}`,
        description: `Read ophthalmologist-reviewed eye health articles by ${clinic.doctor.name} on reducing eye strain, natural vision care, and choosing eyeglasses.`,
        canonical: `${clinic.siteUrl}/blog/index.html`
      },
      breadcrumbs: [
        { name: "Home", url: "/" },
        { name: "Eye Health Blog", url: "/blog/index.html" }
      ]
    }),
    priority: "0.8"
  });

  for (const post of blogPosts) {
    generatedRoutes.push({
      path: renderPage("pages/blog-post.ejs", `blog/${post.slug}.html`, {
        inlineCss,
        post,
        seo: {
          title: post.metaTitle,
          description: post.metaDescription,
          canonical: `${clinic.siteUrl}/blog/${post.slug}.html`,
          ogType: "article",
          ogImage: post.image
        },
        breadcrumbs: [
          { name: "Home", url: "/" },
          { name: "Eye Health Blog", url: "/blog/index.html" },
          { name: post.title, url: `/blog/${post.slug}.html` }
        ],
        articleSchema: {
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.metaDescription,
          datePublished: post.dateISO,
          image: `${clinic.siteUrl}${post.image}`,
          author: {
            "@type": "Physician",
            name: clinic.doctor.name
          },
          publisher: {
            "@type": "Organization",
            name: clinic.clinicName
          }
        }
      }),
      priority: "0.7"
    });
  }

  // 6. Contact Page
  generatedRoutes.push({
    path: renderPage("pages/contact.ejs", "contact.html", {
      inlineCss,
      seo: {
        title: `Contact Us — ${clinic.clinicName} Eye Specialist Clinic in ${clinic.city}`,
        description: `Contact ${clinic.clinicName} at ${clinic.address}. Call ${clinic.phoneDisplay}, view clinic directions, or send a message directly to ${clinic.doctor.name}'s clinic team.`,
        canonical: `${clinic.siteUrl}/contact.html`
      },
      breadcrumbs: [
        { name: "Home", url: "/" },
        { name: "Contact Us", url: "/contact.html" }
      ],
      pageFaqs: faqs
    }),
    priority: "0.9"
  });

  // 7. Legal & HTML Sitemap Pages
  const legalPages = [
    { file: "privacy-policy.html", type: "privacy", title: "Privacy Policy" },
    { file: "terms-and-conditions.html", type: "terms", title: "Terms & Conditions" },
    { file: "sitemap.html", type: "sitemap", title: "HTML Sitemap" }
  ];
  for (const lp of legalPages) {
    generatedRoutes.push({
      path: renderPage("pages/legal.ejs", lp.file, {
        inlineCss,
        legalType: lp.type,
        pageTitle: lp.title,
        seo: {
          title: `${lp.title} | ${clinic.clinicName}`,
          description: `${lp.title} for ${clinic.clinicName} — ${clinic.clinicSubtitle}, ${clinic.locationShort}.`,
          canonical: `${clinic.siteUrl}/${lp.file}`
        }
      }),
      priority: "0.4"
    });
  }

  // 8. Generate XML Sitemap
  const today = new Date().toISOString().split("T")[0];
  const xmlEntries = generatedRoutes
    .map((r) => {
      const urlPath = r.path === "index.html" ? "/" : `/${r.path}`;
      return `  <url>\n    <loc>${clinic.siteUrl}${urlPath}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${r.priority}</priority>\n  </url>`;
    })
    .join("\n");

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${xmlEntries}\n</urlset>\n`;
  fs.writeFileSync(path.join(DIST, "sitemap.xml"), sitemapXml, "utf8");

  console.log(`Built ${generatedRoutes.length} static HTML pages + WebP images + minified JS + sitemap.xml into dist/`);
}

build().catch((err) => {
  console.error(err);
  process.exit(1);
});
