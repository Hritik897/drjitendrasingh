"use client";

import { useState, useEffect } from "react";
import { clinic, services } from "@/lib/data";

type BookingFormProps = {
  formIdPrefix?: string;
  selectedServiceSlug?: string;
};

export function BookingForm({
  formIdPrefix = "home",
  selectedServiceSlug,
}: BookingFormProps) {
  const defaultTitle =
    services.find((s) => s.slug === selectedServiceSlug)?.title ||
    "Comprehensive Eye Check-up";

  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [service, setService] = useState(defaultTitle);
  const [preferredDate, setPreferredDate] = useState("");
  const [description, setDescription] = useState("");
  const [minDate, setMinDate] = useState("");
  const [status, setStatus] = useState<
    | { type: "error"; message: string }
    | { type: "success"; name: string; waUrl: string }
    | null
  >(null);

  useEffect(() => {
    setMinDate(new Date().toISOString().split("T")[0]);
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const name = patientName.trim();
    const phone = patientPhone.trim();

    if (name.length < 2 || phone.replace(/\D/g, "").length < 8) {
      setStatus({
        type: "error",
        message: "Please enter your full name and a valid 10-digit phone number.",
      });
      return;
    }

    const dateText = preferredDate || "Earliest Available";
    const detailsLine = description.trim() ? `\nNotes: ${description.trim()}` : "";
    const message = encodeURIComponent(
      `Hello Vision Care Clinic, I would like to book an appointment.\nName: ${name}\nPhone: ${phone}\nService: ${service}\nPreferred Date: ${dateText}${detailsLine}`
    );
    const waUrl = `https://wa.me/${clinic.whatsappNumber}?text=${message}`;

    setStatus({ type: "success", name, waUrl });
    setPatientName("");
    setPatientPhone("");
    setPreferredDate("");
    setDescription("");
  }

  return (
    <div className="relative overflow-hidden h-full flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#dff0fb] via-[#eaf5fc] to-[#d7edfa] border border-sky-200/80 p-6 sm:p-8 text-slate-800 shadow-soft">
      {/* Decorative Eye Watermark */}
      <svg className="pointer-events-none absolute -right-10 -top-6 w-56 h-40 text-teal-brand/15" viewBox="0 0 200 120" fill="none" aria-hidden="true">
        <path d="M12 60C36 24 66 10 100 10C134 10 164 24 188 60C164 96 134 110 100 110C66 110 36 96 12 60Z" stroke="currentColor" strokeWidth="4" />
        <circle cx="100" cy="60" r="30" stroke="currentColor" strokeWidth="4" />
        <circle cx="100" cy="60" r="14" fill="currentColor" />
      </svg>

      <div className="relative z-10 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-navy tracking-tight">Book Your Appointment Today</h3>
          <p className="text-sm text-slate-600 mt-1">Take the first step towards better vision</p>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 flex-1 flex flex-col justify-between gap-3.5" noValidate>
          <div className="space-y-3 flex-1 flex flex-col">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="sr-only" htmlFor={`${formIdPrefix}-name`}>Your Name</label>
                <input
                  id={`${formIdPrefix}-name`}
                  name="patientName"
                  type="text"
                  required
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="Your Name"
                  className="w-full rounded-lg bg-white border border-sky-200 px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-brand"
                />
              </div>

              <div>
                <label className="sr-only" htmlFor={`${formIdPrefix}-phone`}>Phone Number</label>
                <input
                  id={`${formIdPrefix}-phone`}
                  name="patientPhone"
                  type="tel"
                  required
                  value={patientPhone}
                  onChange={(e) => setPatientPhone(e.target.value)}
                  placeholder="Phone Number"
                  className="w-full rounded-lg bg-white border border-sky-200 px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-brand"
                />
              </div>

              <div>
                <label className="sr-only" htmlFor={`${formIdPrefix}-service`}>Select Service</label>
                <select
                  id={`${formIdPrefix}-service`}
                  name="service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full rounded-lg bg-white border border-sky-200 px-3.5 py-2.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-brand"
                >
                  <option value="Comprehensive Eye Check-up">Select Service</option>
                  {services.map((srv) => (
                    <option key={srv.slug} value={srv.title}>
                      {srv.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="sr-only" htmlFor={`${formIdPrefix}-date`}>Select Date</label>
                <input
                  id={`${formIdPrefix}-date`}
                  name="preferredDate"
                  type="date"
                  min={minDate}
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  aria-label="Preferred appointment date"
                  className="w-full rounded-lg bg-white border border-sky-200 px-3.5 py-2.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-brand"
                />
              </div>
            </div>

            <div className="flex-1 flex flex-col">
              <label className="sr-only" htmlFor={`${formIdPrefix}-description`}>Description / Symptoms</label>
              <textarea
                id={`${formIdPrefix}-description`}
                name="description"
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief description (e.g., blurry vision, routine check-up, LASIK consultation, preferred time)..."
                className="w-full flex-1 min-h-[96px] rounded-lg bg-white border border-sky-200 px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-brand resize-y"
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-navy hover:bg-navy-light text-white font-semibold text-sm py-3 px-5 transition-colors shadow-sm"
            >
              <span>Book Appointment</span>
              <span aria-hidden="true">→</span>
            </button>

            {status?.type === "error" && (
              <div className="mt-3 rounded-lg bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs text-red-700" role="status" aria-live="polite">
                {status.message}
              </div>
            )}

            {status?.type === "success" && (
              <div className="mt-3 rounded-lg bg-emerald-50 border border-emerald-200 px-3.5 py-3 text-xs text-emerald-900 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2" role="status" aria-live="polite">
                <span>
                  <strong>Request Ready!</strong> Thank you, {status.name}. Confirm instantly via WhatsApp or call {clinic.phoneDisplay}.
                </span>
                <a
                  href={status.waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-md bg-[#25D366] px-3 py-1.5 font-semibold text-white hover:bg-[#1fb858] whitespace-nowrap"
                >
                  Send on WhatsApp →
                </a>
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
