import clinicData from "@/data/clinic.json";
import servicesData from "@/data/services.json";
import testimonialsData from "@/data/testimonials.json";
import blogData from "@/data/blog.json";
import faqsData from "@/data/faqs.json";
import galleryData from "@/data/gallery.json";

export type FaqItem = {
  question: string;
  answer: string;
};

export type ServiceItem = (typeof servicesData)[number];
export type TestimonialItem = (typeof testimonialsData)[number];
export type BlogPostItem = (typeof blogData)[number];
export type CertificateItem = (typeof clinicData.doctor.certifications)[number];
export type GalleryItem = (typeof galleryData)[number];

export const clinic = clinicData;
export const services = servicesData;
export const testimonials = testimonialsData;
export const blogPosts = blogData;
export const faqs: FaqItem[] = faqsData;
export const galleryItems: GalleryItem[] = galleryData;
