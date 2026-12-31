(function () {
  const THEMES = {
    teal: {
      name: "Clinical Teal",
      50: "#f0fdfa",
      100: "#ccfbf1",
      200: "#99f6e4",
      500: "#14b8a6",
      600: "#0d9488",
      700: "#0f766e",
      900: "#134e4a",
    },
    blue: {
      name: "Royal Pediatric Blue",
      50: "#eff6ff",
      100: "#dbeafe",
      200: "#bfdbfe",
      500: "#3b82f6",
      600: "#2563eb",
      700: "#1d4ed8",
      900: "#1e3a8a",
    },
    coral: {
      name: "Warm Coral",
      50: "#fff1f2",
      100: "#ffe4e6",
      200: "#fecdd3",
      500: "#f43f5e",
      600: "#e11d48",
      700: "#be123c",
      900: "#881337",
    },
    forest: {
      name: "Forest Green",
      50: "#ecfdf5",
      100: "#d1fae5",
      200: "#a7f3d0",
      500: "#10b981",
      600: "#059669",
      700: "#047857",
      900: "#064e3b",
    },
    plum: {
      name: "Warm Plum",
      50: "#faf5ff",
      100: "#f3e8ff",
      200: "#e9d5ff",
      500: "#a855f7",
      600: "#9333ea",
      700: "#7e22ce",
      900: "#581c87",
    },
  };

  const RX_TEXT = {
    gu: {
      med1Note: "Give 5 ml after food if fever > 100°F · તાવ 100°F થી વધારે હોય તો જમ્યા પછી 5 ml આપવું.",
      med2Note: "Give 4 ml twice daily for 5 days · દિવસમાં ૨ વખત (સવારે અને રાત્રે) 4 ml, ૫ દિવસ સુધી.",
      followUp: "Next Review: After 3 days or earlier if fever persists · ફરી બતાવવાનું: ૩ દિવસ પછી.",
    },
    hi: {
      med1Note: "Give 5 ml after food if fever > 100°F · बुखार 100°F से ज़्यादा हो तो खाने के बाद 5 ml दें।",
      med2Note: "Give 4 ml twice daily for 5 days · दिन में 2 बार (सुबह-शाम) 4 ml, 5 दिनों तक।",
      followUp: "Next Review: After 3 days or earlier if fever persists · अगली जांच: 3 दिन बाद।",
    },
    en: {
      med1Note: "Give 5 ml after food every 6 hours only if fever rises above 100°F.",
      med2Note: "Give 4 ml twice daily (Morning & Night) after meals for 5 full days.",
      followUp: "Next Review: After 3 days, or earlier if child is dull or fever persists.",
    },
  };

  const TOUR_ITEMS = {
    reception: {
      tag: "Reception & Nurse Desk",
      title: "Zero-Friction Token Queue & Pre-Loaded Nurse Vitals",
      desc: "Reception registers walk-ins in seconds while your nurse enters Weight, Temperature, and SpO2 before the family even steps into your cabin.",
      img: "assets/screens/reception.png",
      bullets: [
        "Instant Walk-in & Priority Fever token assignment",
        "Weight & Temp ready inside the doctor cabin automatically",
        "Daily Cash & UPI collection totals with zero spreadsheet work",
      ],
    },
    rx: {
      tag: "Doctor Cabin · 30-Second Rx",
      title: "Built for Fast Pediatric OPD — Not Generic Adult EMRs",
      desc: "One-click pediatric syrup presets with weight-aware dosing, fever/cough/cold templates, and instant follow-up scheduling.",
      img: "assets/screens/rx.png",
      bullets: [
        "1-tap pediatric syrup presets (Calpol, Augmentin, Ondem & more)",
        "Auto-translated English, ગુજરાતી, and हिन्दी dosage instructions",
        "Cuts repetitive late-night WhatsApp calls from confused parents",
      ],
    },
    letterhead: {
      tag: "Your Brand Only",
      title: "Crisp Bilingual Clinic Letterhead — Print or WhatsApp in 1 Tap",
      desc: "Every digital Rx carries your clinic’s exact name, brand color, doctor credentials, and helpline — zero marketplace watermarks.",
      img: "assets/screens/letterhead.png",
      bullets: [
        "Works cleanly on A4 / A5 clinic printers and parent phones",
        "Clear Morning / Afternoon / Night syrup schedule for parents",
        "Instant sync to the parent’s clinic-branded mobile app",
      ],
    },
    recalls: {
      tag: "Direct Revenue Recovery",
      title: "Automated IAP Vaccine & Booster Recalls on WhatsApp",
      desc: "Stop losing follow-up boosters to busy schedules. Kiko tracks every child’s IAP immunization schedule and brings families back on time.",
      img: "assets/screens/recalls.png",
      bullets: [
        "Built-in IAP vaccine calendar (DTaP, MMR, Typhoid, Flu & boosters)",
        "1-tap WhatsApp reminder sent under your clinic’s name",
        "Typically recovers 10–25 missed vaccine visits every month",
      ],
    },
    tv: {
      tag: "Waiting Room TV",
      title: "Calm Waiting Room with a Live Queue TV Display",
      desc: "Open one clean URL on any waiting-room Smart TV or tablet so parents see their token moving in real time — without crowding reception.",
      img: "assets/screens/tv.png",
      bullets: [
        "Automatically matches your clinic’s brand colors and logo",
        "Works on any Smart TV browser or Fire TV Stick — ₹0 extra hardware",
        "Reduces repetitive 'how many patients left?' interruptions",
      ],
    },
    qr: {
      tag: "Invite-Only Parent App",
      title: "Clinic-Branded Parent App via a 5-Second Desk QR",
      desc: "Parents scan your reception QR once. The app locks exclusively to your clinic — showing their child’s Rx, syrup tracker, and vaccines with zero competing doctors.",
      img: "assets/screens/qr.png",
      bullets: [
        "Invite-only access controlled 100% by your clinic",
        "Strict multi-clinic data isolation hosted in India",
        "Parents can book follow-ups directly with your desk",
      ],
    },
  };

  function applyTheme(themeKey) {
    const t = THEMES[themeKey] || THEMES.teal;
    const root = document.documentElement;
    [50, 100, 200, 500, 600, 700, 900].forEach((shade) => {
      root.style.setProperty(`--brand-${shade}`, t[shade]);
    });
    document.querySelectorAll(".swatch-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.theme === themeKey);
    });
  }

  function initSandbox() {
    const clinicInput = document.getElementById("sandboxClinic");
    const doctorInput = document.getElementById("sandboxDoctor");
    const rxClinicName = document.getElementById("rxClinicName");
    const rxDoctorSub = document.getElementById("rxDoctorSub");
    const rxFooterClinic = document.getElementById("rxFooterClinic");
    const phoneClinicName = document.getElementById("phoneClinicName");
    const phoneDoctorLine = document.getElementById("phoneDoctorLine");
    const med1Note = document.getElementById("rxMed1Note");
    const med2Note = document.getElementById("rxMed2Note");
    const followUpEl = document.getElementById("rxFollowUp");

    function syncNames() {
      const clinic = (clinicInput?.value || "").trim() || "Sunrise Children's Hospital";
      const doctor = (doctorInput?.value || "").trim() || "Dr. R. Patel · MD Pediatrics";
      if (rxClinicName) rxClinicName.textContent = clinic;
      if (rxDoctorSub) rxDoctorSub.textContent = doctor;
      if (rxFooterClinic) rxFooterClinic.textContent = `${clinic} · Invite-Only Parent App`;
      if (phoneClinicName) phoneClinicName.textContent = clinic;
      if (phoneDoctorLine) phoneDoctorLine.textContent = `${doctor} · Verified Clinic App`;
    }

    clinicInput?.addEventListener("input", syncNames);
    doctorInput?.addEventListener("input", syncNames);
    syncNames();

    document.querySelectorAll(".swatch-btn").forEach((btn) => {
      btn.addEventListener("click", () => applyTheme(btn.dataset.theme));
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lang = btn.dataset.lang;
        document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b === btn));
        const copy = RX_TEXT[lang] || RX_TEXT.gu;
        if (med1Note) med1Note.textContent = copy.med1Note;
        if (med2Note) med2Note.textContent = copy.med2Note;
        if (followUpEl) followUpEl.textContent = copy.followUp;
      });
    });

    // Interactive syrup dose tracker chips inside the phone mockup
    document.querySelectorAll(".dose-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        chip.classList.toggle("done");
        const slot = chip.dataset.slot;
        chip.textContent = chip.classList.contains("done") ? `✓ ${slot}` : slot;
      });
    });
  }

  function initTour() {
    const tabs = document.querySelectorAll(".tour-tab");
    const img = document.getElementById("tourImg");
    const tag = document.getElementById("tourTag");
    const title = document.getElementById("tourTitle");
    const desc = document.getElementById("tourDesc");
    const bullets = document.getElementById("tourBullets");

    function renderTour(key) {
      const item = TOUR_ITEMS[key];
      if (!item) return;
      tabs.forEach((t) => t.classList.toggle("active", t.dataset.tour === key));
      if (img) {
        img.src = item.img;
        img.alt = item.title;
      }
      if (tag) tag.textContent = item.tag;
      if (title) title.textContent = item.title;
      if (desc) desc.textContent = item.desc;
      if (bullets) {
        bullets.innerHTML = item.bullets.map((b) => `<li>${b}</li>`).join("");
      }
    }

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => renderTour(tab.dataset.tour));
    });
    renderTour("reception");
  }

  function initDemoForm() {
    const form = document.getElementById("demoForm");
    const copyBtn = document.getElementById("copyRequestBtn");
    const statusEl = document.getElementById("formStatus");
    const directWaWrap = document.getElementById("directWaWrap");
    const configuredNum = (window.KIKO_CONFIG?.whatsappNumber || "").replace(/[^\d]/g, "");

    if (directWaWrap && configuredNum) {
      const quickMsg = encodeURIComponent(
        "Hello! I saw the Kiko website and would like a quick 5-minute demo for my pediatric clinic."
      );
      const displayNum =
        configuredNum.length === 12 && configuredNum.startsWith("91")
          ? `+91 ${configuredNum.slice(2, 7)} ${configuredNum.slice(7)}`
          : `+${configuredNum}`;
      directWaWrap.innerHTML = `Prefer a quick message? <a href="https://wa.me/${configuredNum}?text=${quickMsg}" target="_blank" rel="noopener noreferrer" style="color:var(--brand-700);font-weight:700;text-decoration:underline;">Chat directly on WhatsApp (${displayNum})</a>`;
    }

    function buildMessage() {
      const doctor = (document.getElementById("reqDoctor")?.value || "").trim() || "Pediatrician";
      const clinic = (document.getElementById("reqClinic")?.value || "").trim() || "Our Pediatric Clinic";
      const area = (document.getElementById("reqArea")?.value || "").trim() || "Ahmedabad";
      const slot = document.getElementById("reqSlot")?.value || "After Morning OPD (1:30–3:30 PM)";
      return [
        "Hello! I visited the Kiko website and would like a quick 5-minute live demo tailored to our clinic.",
        `• Doctor: ${doctor}`,
        `• Clinic: ${clinic}`,
        `• Area / City: ${area}`,
        `• Preferred Time: ${slot}`,
      ].join("\n");
    }

    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const msg = buildMessage();
      const num = (window.KIKO_CONFIG?.whatsappNumber || "").replace(/[^\d]/g, "");
      const waUrl = num
        ? `https://wa.me/${num}?text=${encodeURIComponent(msg)}`
        : `https://wa.me/?text=${encodeURIComponent(msg)}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");
      if (statusEl) {
        statusEl.textContent = "Opening WhatsApp with your 5-minute demo request pre-filled.";
      }
    });

    copyBtn?.addEventListener("click", async () => {
      const msg = buildMessage();
      try {
        await navigator.clipboard.writeText(msg);
        if (statusEl) statusEl.textContent = "Demo request copied! Paste directly into WhatsApp.";
      } catch {
        if (statusEl) statusEl.textContent = "Ready — tap 'Book via WhatsApp' to send directly.";
      }
    });
  }

  function initMobileMenu() {
    const header = document.getElementById("siteHeader");
    const btn = document.getElementById("mobileMenuBtn");
    btn?.addEventListener("click", () => {
      header?.classList.toggle("menu-open");
    });
    document.querySelectorAll(".nav-links a").forEach((link) => {
      link.addEventListener("click", () => header?.classList.remove("menu-open"));
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initSandbox();
    initTour();
    initDemoForm();
    initMobileMenu();
  });
})();
