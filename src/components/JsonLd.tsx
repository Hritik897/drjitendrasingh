import { clinic, type FaqItem } from "@/lib/data";

export function ClinicJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": ["MedicalClinic", "Ophthalmologist"],
    name: `${clinic.clinicName} — ${clinic.clinicSubtitle}`,
    url: clinic.siteUrl,
    image: `${clinic.siteUrl}/assets/images/hero-doctor.webp`,
    telephone: clinic.phoneRaw,
    email: clinic.email,
    priceRange: "$$",
    medicalSpecialty: "Ophthalmology",
    address: {
      "@type": "PostalAddress",
      streetAddress: clinic.streetAddress,
      addressLocality: clinic.city,
      addressRegion: clinic.state,
      postalCode: clinic.postalCode,
      addressCountry: clinic.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: clinic.geo.latitude,
      longitude: clinic.geo.longitude,
    },
    openingHours: clinic.openingHoursSchema,
    hasMap: clinic.googleMapsUrl,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: clinic.googleRating.ratingValue,
      reviewCount: clinic.googleRating.reviewCount,
      bestRating: "5",
      worstRating: "1",
    },
    sameAs: Object.values(clinic.socials),
    physician: {
      "@type": "Physician",
      name: clinic.doctor.name,
      medicalSpecialty: "Ophthalmology",
      alumniOf: clinic.doctor.institute,
      knowsAbout: [
        "Cataract Surgery (Phaco & SICS)",
        "Keratoplasty (PK & DALK)",
        "Medical Retina & Anti-VEGF",
        "Collagen Cross-Linking (Keratoconus)",
        "Corneo-Scleral Trauma Repair",
        "Glaucoma & Dry Eye Care",
        "Pediatric Ophthalmology",
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function FaqJsonLd({ items }: { items: FaqItem[] }) {
  if (!items || items.length === 0) return null;
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: { name: string; url: string }[];
}) {
  if (!items || items.length === 0) return null;
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((crumb, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: crumb.name,
      item: `${clinic.siteUrl}${crumb.url}`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function ArticleJsonLd({ schema }: { schema: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
