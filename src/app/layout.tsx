import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { clinic } from "@/lib/data";
import { TopBar } from "@/components/TopBar";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { ClinicJsonLd } from "@/components/JsonLd";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(clinic.siteUrl),
  title: `Eye Specialist in ${clinic.city} | ${clinic.clinicName} — ${clinic.doctor.name}`,
  description: `Visit ${clinic.clinicName} in ${clinic.city} for expert Cataract, LASIK, Glaucoma, Retina & Pediatric eye care by ${clinic.doctor.name} (${clinic.doctor.qualification}, 13+ yrs exp).`,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    locale: "en_IN",
    type: "website",
    siteName: `${clinic.clinicName} — ${clinic.clinicSubtitle}`,
    images: ["/assets/images/hero-doctor.webp"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/assets/images/hero-doctor.webp"],
  },
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cpath fill='%230b3b60' d='M32 14C16 14 4 32 4 32s12 18 28 18 28-18 28-18S48 14 32 14z'/%3E%3Ccircle cx='32' cy='32' r='11' fill='%232cb1bd'/%3E%3Ccircle cx='32' cy='32' r='5' fill='%230b3b60'/%3E%3C/svg%3E",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakarta.className}>
      <body className="bg-[#eef6fc] text-slate-800 antialiased">
        <ClinicJsonLd />
        <TopBar />
        <Navbar />
        {children}
        <Footer />
        <WhatsAppFab />
      </body>
    </html>
  );
}
