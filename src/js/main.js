document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Drawer Toggle
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener("click", () => {
      const expanded = mobileMenuBtn.getAttribute("aria-expanded") === "true";
      mobileMenuBtn.setAttribute("aria-expanded", String(!expanded));
      mobileMenu.classList.toggle("hidden");
    });
  }

  // 2. Desktop & Mobile Treatments Dropdown
  const desktopDropdownBtn = document.getElementById("treatments-dropdown-btn");
  const desktopDropdownMenu = document.getElementById("treatments-dropdown-menu");
  if (desktopDropdownBtn && desktopDropdownMenu) {
    const toggleDropdown = (open) => {
      desktopDropdownBtn.setAttribute("aria-expanded", String(open));
      desktopDropdownMenu.classList.toggle("hidden", !open);
    };

    desktopDropdownBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = desktopDropdownBtn.getAttribute("aria-expanded") === "true";
      toggleDropdown(!isOpen);
    });

    document.addEventListener("click", (e) => {
      if (!desktopDropdownMenu.contains(e.target) && !desktopDropdownBtn.contains(e.target)) {
        toggleDropdown(false);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") toggleDropdown(false);
    });
  }

  const mobileTreatmentsBtn = document.getElementById("mobile-treatments-btn");
  const mobileTreatmentsMenu = document.getElementById("mobile-treatments-menu");
  if (mobileTreatmentsBtn && mobileTreatmentsMenu) {
    mobileTreatmentsBtn.addEventListener("click", () => {
      const expanded = mobileTreatmentsBtn.getAttribute("aria-expanded") === "true";
      mobileTreatmentsBtn.setAttribute("aria-expanded", String(!expanded));
      mobileTreatmentsMenu.classList.toggle("hidden");
    });
  }

  // 3. FAQ Accordion
  const faqTriggers = document.querySelectorAll("[data-faq-trigger]");
  faqTriggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const isOpen = btn.getAttribute("aria-expanded") === "true";
      const targetId = btn.getAttribute("aria-controls");
      const panel = targetId ? document.getElementById(targetId) : null;

      // Close sibling items inside same accordion
      const container = btn.closest("[data-faq-group]");
      if (container) {
        container.querySelectorAll("[data-faq-trigger]").forEach((otherBtn) => {
          if (otherBtn !== btn) {
            otherBtn.setAttribute("aria-expanded", "false");
            const otherPanel = document.getElementById(otherBtn.getAttribute("aria-controls"));
            if (otherPanel) otherPanel.classList.add("hidden");
            const otherIcon = otherBtn.querySelector("[data-faq-icon]");
            if (otherIcon) otherIcon.textContent = "+";
          }
        });
      }

      btn.setAttribute("aria-expanded", String(!isOpen));
      if (panel) panel.classList.toggle("hidden", isOpen);
      const icon = btn.querySelector("[data-faq-icon]");
      if (icon) icon.textContent = isOpen ? "+" : "−";
    });
  });

  // 4. Testimonial Carousel Pagination
  const testimonialTrack = document.getElementById("testimonial-track");
  const testimonialDots = document.querySelectorAll("[data-testimonial-dot]");
  if (testimonialTrack && testimonialDots.length > 0) {
    const cards = Array.from(testimonialTrack.children);
    const pageSize = 3;
    let currentPage = 0;
    const totalPages = Math.ceil(cards.length / pageSize);

    const renderPage = (pageIndex) => {
      currentPage = (pageIndex + totalPages) % totalPages;
      const start = currentPage * pageSize;
      const end = start + pageSize;

      cards.forEach((card, idx) => {
        const visible = idx >= start && idx < end;
        card.classList.toggle("hidden", !visible);
      });

      testimonialDots.forEach((dot, idx) => {
        const active = idx === currentPage;
        const pill = dot.querySelector("[data-dot-pill]") || dot;
        pill.classList.toggle("bg-teal-brand", active);
        pill.classList.toggle("w-5", active);
        pill.classList.toggle("bg-slate-300", !active);
        pill.classList.toggle("w-2", !active);
        dot.setAttribute("aria-pressed", active ? "true" : "false");
      });
    };

    testimonialDots.forEach((dot, idx) => {
      dot.addEventListener("click", () => renderPage(idx));
    });

    renderPage(0);
  }

  // 5. Appointment Date Min = Today & Frontend Booking Form Handling
  const today = new Date().toISOString().split("T")[0];
  document.querySelectorAll('input[type="date"][data-appointment-date]').forEach((input) => {
    input.min = today;
  });

  document.querySelectorAll("[data-booking-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameInput = form.querySelector('[name="patientName"]');
      const phoneInput = form.querySelector('[name="patientPhone"]');
      const serviceInput = form.querySelector('[name="service"]');
      const dateInput = form.querySelector('[name="preferredDate"]');
      const descInput = form.querySelector('[name="description"]');
      const statusBox = form.querySelector("[data-booking-status]");
      const whatsappNumber = form.getAttribute("data-whatsapp") || "917014800622";

      const name = nameInput ? nameInput.value.trim() : "";
      const phone = phoneInput ? phoneInput.value.trim() : "";
      const service = serviceInput ? serviceInput.value : "General Eye Consultation";
      const date = dateInput && dateInput.value ? dateInput.value : "Earliest Available";
      const description = descInput ? descInput.value.trim() : "";

      if (name.length < 2 || phone.replace(/\D/g, "").length < 8) {
        if (statusBox) {
          statusBox.className =
            "mt-3 rounded-lg bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs text-red-700";
          statusBox.textContent = "Please enter your full name and a valid 10-digit phone number.";
          statusBox.classList.remove("hidden");
        }
        return;
      }

      const detailsLine = description ? `\nNotes: ${description}` : "";
      const message = encodeURIComponent(
        `Hello Vision Care Clinic, I would like to book an appointment.\nName: ${name}\nPhone: ${phone}\nService: ${service}\nPreferred Date: ${date}${detailsLine}`
      );
      const waUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

      if (statusBox) {
        statusBox.className =
          "mt-3 rounded-lg bg-emerald-50 border border-emerald-200 px-3.5 py-3 text-xs text-emerald-900 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2";
        statusBox.innerHTML = `
          <span><strong>Request Ready!</strong> Thank you, ${name.replace(/[<>&"]/g, "")}. Confirm instantly via WhatsApp or call +91 70148 00622.</span>
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center rounded-md bg-[#25D366] px-3 py-1.5 font-semibold text-white hover:bg-[#1fb858] whitespace-nowrap">Send on WhatsApp →</a>
        `;
        statusBox.classList.remove("hidden");
      }
      form.reset();
    });
  });

  // 6. Lazy Interactive Map Loader (keeps initial page load fast for Core Web Vitals)
  const mapTrigger = document.getElementById("load-interactive-map");
  const mapContainer = document.getElementById("clinic-map-container");
  if (mapTrigger && mapContainer) {
    mapTrigger.addEventListener("click", () => {
      const iframe = document.createElement("iframe");
      iframe.src =
        "https://www.openstreetmap.org/export/embed.html?bbox=75.8162%2C26.8849%2C75.8462%2C26.9089&layer=mapnik&marker=26.8969216%2C75.8312726";
      iframe.title = "Dr. Jitendra Singh Eye Clinic Location Map in Raja Park, Jaipur";
      iframe.className = "w-full h-full border-0 rounded-xl";
      iframe.loading = "lazy";
      mapContainer.innerHTML = "";
      mapContainer.appendChild(iframe);
    });
  }

  // 7. Blog Category Filter (Frontend-Only)
  const blogFilterBtns = document.querySelectorAll("[data-blog-filter]");
  const blogCards = document.querySelectorAll("[data-blog-card]");
  if (blogFilterBtns.length > 0 && blogCards.length > 0) {
    blogFilterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const selected = btn.getAttribute("data-blog-filter");
        blogFilterBtns.forEach((other) => {
          const active = other === btn;
          other.className = active
            ? "rounded-full bg-navy text-white px-4 py-1.5 text-xs font-semibold transition-colors"
            : "rounded-full bg-white text-slate-700 border border-sky-100 hover:border-teal-brand px-4 py-1.5 text-xs font-semibold transition-colors";
        });
        blogCards.forEach((card) => {
          const cat = card.getAttribute("data-category");
          const show = selected === "all" || cat === selected;
          card.classList.toggle("hidden", !show);
        });
      });
    });
  }

  // 8. Dedicated Contact Us Form Handling (Frontend-Only: WhatsApp + Email handoff)
  document.querySelectorAll("[data-contact-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameInput = form.querySelector('[name="contactName"]');
      const phoneInput = form.querySelector('[name="contactPhone"]');
      const emailInput = form.querySelector('[name="contactEmail"]');
      const subjectInput = form.querySelector('[name="subject"]');
      const msgInput = form.querySelector('[name="message"]');
      const statusBox = form.querySelector("[data-contact-status]");
      const whatsappNumber = form.getAttribute("data-whatsapp") || "917014800622";
      const clinicEmail = form.getAttribute("data-email") || "jitendra.singh1705@gmail.com";

      const name = nameInput ? nameInput.value.trim() : "";
      const phone = phoneInput ? phoneInput.value.trim() : "";
      const email = emailInput ? emailInput.value.trim() : "";
      const subject = subjectInput ? subjectInput.value : "General Inquiry";
      const msg = msgInput ? msgInput.value.trim() : "";

      if (name.length < 2 || phone.replace(/\D/g, "").length < 8 || msg.length < 3) {
        if (statusBox) {
          statusBox.className =
            "mt-3 rounded-lg bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs text-red-700";
          statusBox.textContent = "Please enter your name, a valid phone number, and your message.";
          statusBox.classList.remove("hidden");
        }
        return;
      }

      const emailPart = email ? `\nEmail: ${email}` : "";
      const plainText = `Hello Vision Care Clinic,\nSubject: ${subject}\nName: ${name}\nPhone: ${phone}${emailPart}\nMessage: ${msg}`;
      const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(plainText)}`;
      const mailUrl = `mailto:${clinicEmail}?subject=${encodeURIComponent(`${subject} — ${name}`)}&body=${encodeURIComponent(plainText)}`;

      if (statusBox) {
        statusBox.className =
          "mt-3 rounded-lg bg-emerald-50 border border-emerald-200 px-3.5 py-3 text-xs text-emerald-900 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2";
        statusBox.innerHTML = `
          <span><strong>Message Ready!</strong> Thank you, ${name.replace(/[<>&"]/g, "")}. Choose how to send:</span>
          <span class="flex items-center gap-2 shrink-0">
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center rounded-md bg-[#25D366] px-3 py-1.5 font-semibold text-white hover:bg-[#1fb858]">WhatsApp →</a>
            <a href="${mailUrl}" class="inline-flex items-center justify-center rounded-md bg-navy px-3 py-1.5 font-semibold text-white hover:bg-navy-light">Email →</a>
          </span>
        `;
        statusBox.classList.remove("hidden");
      }
      form.reset();
    });
  });
});
