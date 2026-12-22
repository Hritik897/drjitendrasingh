import { clinic } from "@/lib/data";

export function WhatsAppFab() {
  const waHref = `https://wa.me/${clinic.whatsappNumber}?text=${encodeURIComponent(
    "Hello Vision Care Clinic, I would like to book an eye checkup appointment."
  )}`;

  return (
    <a
      href={waHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Vision Care Clinic on WhatsApp"
      className="fixed bottom-5 right-5 z-50 w-13 h-13 p-3.5 rounded-full bg-[#25D366] hover:bg-[#1fb858] text-white shadow-lg hover:scale-105 transition-transform"
    >
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.08c-.24.67-1.41 1.28-1.95 1.36-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.37-.14-.2-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1-2.41.26-.29.57-.36.76-.36h.55c.18 0 .42-.07.65.5.24.58.82 2 .89 2.15.07.15.12.32.02.52-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.14-.3.3-.13.6.17.29.77 1.27 1.65 2.06 1.14 1.01 2.09 1.33 2.39 1.48.29.14.47.12.64-.07.18-.2.74-.86.94-1.15.19-.29.39-.24.66-.14.27.1 1.72.81 2.01.96.29.15.49.22.56.34.07.13.07.72-.17 1.39z" />
      </svg>
    </a>
  );
}
