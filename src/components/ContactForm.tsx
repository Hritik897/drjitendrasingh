"use client";

import { useState } from "react";
import { clinic } from "@/lib/data";

export function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("General Inquiry");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<
    | { type: "error"; text: string }
    | { type: "success"; name: string; waUrl: string; mailUrl: string }
    | null
  >(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanMsg = message.trim();

    if (cleanName.length < 2 || cleanPhone.replace(/\D/g, "").length < 8 || cleanMsg.length < 3) {
      setStatus({
        type: "error",
        text: "Please enter your name, a valid phone number, and your message.",
      });
      return;
    }

    const emailPart = email.trim() ? `\nEmail: ${email.trim()}` : "";
    const plainText = `Hello Vision Care Clinic,\nSubject: ${subject}\nName: ${cleanName}\nPhone: ${cleanPhone}${emailPart}\nMessage: ${cleanMsg}`;
    const waUrl = `https://wa.me/${clinic.whatsappNumber}?text=${encodeURIComponent(plainText)}`;
    const mailUrl = `mailto:${clinic.email}?subject=${encodeURIComponent(`${subject} — ${cleanName}`)}&body=${encodeURIComponent(plainText)}`;

    setStatus({ type: "success", name: cleanName, waUrl, mailUrl });
    setName("");
    setPhone("");
    setEmail("");
    setMessage("");
  }

  return (
    <div className="relative overflow-hidden h-full flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#dff0fb] via-[#eaf5fc] to-[#d7edfa] border border-sky-200/80 p-6 sm:p-8 text-slate-800 shadow-soft">
      <svg className="pointer-events-none absolute -right-10 -top-6 w-56 h-40 text-teal-brand/15" viewBox="0 0 200 120" fill="none" aria-hidden="true">
        <path d="M12 60C36 24 66 10 100 10C134 10 164 24 188 60C164 96 134 110 100 110C66 110 36 96 12 60Z" stroke="currentColor" strokeWidth="4" />
        <circle cx="100" cy="60" r="30" stroke="currentColor" strokeWidth="4" />
        <circle cx="100" cy="60" r="14" fill="currentColor" />
      </svg>

      <div className="relative z-10 flex-1 flex flex-col justify-between">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-navy tracking-tight">Send Us a Message</h2>
          <p className="text-sm text-slate-600 mt-1">Have a question about eye care, reports, or clinic timings? Write to us directly.</p>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 flex-1 flex flex-col justify-between gap-3.5" noValidate>
          <div className="space-y-3 flex-1 flex flex-col">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="sr-only" htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  name="contactName"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name"
                  className="w-full rounded-lg bg-white border border-sky-200 px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-brand"
                />
              </div>

              <div>
                <label className="sr-only" htmlFor="contact-phone">Phone Number</label>
                <input
                  id="contact-phone"
                  name="contactPhone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone Number"
                  className="w-full rounded-lg bg-white border border-sky-200 px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-brand"
                />
              </div>

              <div>
                <label className="sr-only" htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  name="contactEmail"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address (Optional)"
                  className="w-full rounded-lg bg-white border border-sky-200 px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-brand"
                />
              </div>

              <div>
                <label className="sr-only" htmlFor="contact-subject">Subject</label>
                <select
                  id="contact-subject"
                  name="subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full rounded-lg bg-white border border-sky-200 px-3.5 py-2.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-brand"
                >
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Treatment & Surgery Query">Treatment &amp; Surgery Query</option>
                  <option value="Clinic Timings & Directions">Clinic Timings &amp; Directions</option>
                  <option value="Follow-Up / Report Query">Follow-Up / Report Query</option>
                  <option value="Patient Feedback">Patient Feedback</option>
                </select>
              </div>
            </div>

            <div className="flex-1 flex flex-col">
              <label className="sr-only" htmlFor="contact-message">Your Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message or question for Vision Care Eye Specialist Clinic..."
                className="w-full flex-1 min-h-[120px] rounded-lg bg-white border border-sky-200 px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-brand resize-y"
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-navy hover:bg-navy-light text-white font-semibold text-sm py-3 px-5 transition-colors shadow-sm"
            >
              <span>Send Message</span>
              <span aria-hidden="true">→</span>
            </button>

            {status?.type === "error" && (
              <div className="mt-3 rounded-lg bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs text-red-700" role="status" aria-live="polite">
                {status.text}
              </div>
            )}

            {status?.type === "success" && (
              <div className="mt-3 rounded-lg bg-emerald-50 border border-emerald-200 px-3.5 py-3 text-xs text-emerald-900 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2" role="status" aria-live="polite">
                <span>
                  <strong>Message Ready!</strong> Thank you, {status.name}. Choose how to send:
                </span>
                <span className="flex items-center gap-2 shrink-0">
                  <a
                    href={status.waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-md bg-[#25D366] px-3 py-1.5 font-semibold text-white hover:bg-[#1fb858]"
                  >
                    WhatsApp →
                  </a>
                  <a
                    href={status.mailUrl}
                    className="inline-flex items-center justify-center rounded-md bg-navy px-3 py-1.5 font-semibold text-white hover:bg-navy-light"
                  >
                    Email →
                  </a>
                </span>
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
