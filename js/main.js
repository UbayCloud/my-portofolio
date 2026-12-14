(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const CONTACT_EMAIL = "ubaidillahrahmann@gmail.com";
  const GITHUB_PROFILE_URL = "https://github.com/UbayCloud";

  /* ========================================================================
     1. PROJECT DETAILS DATA
     ======================================================================== */
  const PROJECTS_DATA = {
    "smartlab": {
      category: "Software Dev",
      title: "SmartLab — Peminjaman Alat",
      desc: "Aplikasi web manajemen dan peminjaman alat laboratorium berbasis Laravel untuk memudahkan pencatatan inventaris, pengajuan peminjaman, dan pelacakan pengembalian alat.",
      highlights: [
        "Sistem pengelolaan inventaris dan ketersediaan alat laboratorium secara terstruktur.",
        "Alur pengajuan, persetujuan, dan pelacakan pengembalian peminjaman alat.",
        "Dibangun menggunakan framework Laravel dengan database relasional."
      ],
      tags: ["Laravel", "PHP", "MySQL", "Web App"],
      github: "https://github.com/UbayCloud/SmartLab.git"
    },
    "search-engine": {
      category: "Software Dev",
      title: "Search Engine",
      desc: "Proyek mesin pencari web hasil kolaborasi bersama @lyra-cloud (https://github.com/lyra-cloud) untuk pencarian informasi yang cepat dan terstruktur.",
      highlights: [
        "Dikembangkan secara kolaboratif bersama github.com/lyra-cloud.",
        "Fokus pada pencarian kata kunci dan penyajian hasil yang relevan.",
        "Antarmuka web yang bersih dan responsif."
      ],
      tags: ["Search Engine", "Kolaborasi", "Web Dev"],
      github: "https://github.com/UbayCloud/Search-Engine.git"
    },
    "mobil-rc": {
      category: "IoT",
      title: "Mobil RC",
      desc: "Proyek mobil kendali jarak jauh (Remote Control) berbasis mikrokontroler Arduino dengan kontrol motor penggerak dan komunikasi nirkabel.",
      highlights: [
        "Integrasi mikrokontroler Arduino dengan modul driver motor dan aktuator.",
        "Kontrol pergerakan mobil secara nirkabel dan responsif.",
        "Pemrograman sistem tertanam menggunakan Embedded C++."
      ],
      tags: ["Arduino", "Embedded C++", "Motor Driver", "IoT"],
      github: "https://github.com/UbayCloud/Mobil_RC.git"
    },
    "smart-env": {
      category: "IoT",
      title: "Smart Environment & Air Quality Monitor",
      desc: "Sistem pemantauan kualitas udara, suhu, dan kelembapan ruangan secara real-time menggunakan mikrokontroler ESP32 dan sensor MQ-135 & DHT22.",
      highlights: [
        "Komunikasi data ringan berbasis protokol MQTT dengan latensi rendah.",
        "Dashboard web real-time menggunakan WebSockets untuk grafik historis.",
        "Notifikasi otomatis saat indeks kualitas udara melewati ambang batas."
      ],
      tags: ["ESP32", "MQTT", "Embedded C++", "WebSockets", "Chart.js"],
      github: GITHUB_PROFILE_URL
    },
    "devtrack-api": {
      category: "Software Dev",
      title: "DevTrack — Project & Sprint Workspace",
      desc: "Aplikasi web manajemen sprint dan kolaborasi tim untuk developer dengan arsitektur REST API yang bersih dan aman.",
      highlights: [
        "Autentikasi & otorisasi berbasis JWT serta role-based access control.",
        "Papan Kanban interaktif dengan pembaruan status tugas instan.",
        "Skema database relasional terstruktur di PostgreSQL."
      ],
      tags: ["TypeScript", "Node.js", "PostgreSQL", "REST API", "JWT"],
      github: GITHUB_PROFILE_URL
    },
    "rfid-access": {
      category: "IoT",
      title: "Smart Lab Access & Attendance Node",
      desc: "Perangkat kontrol pintu laboratorium berbasis RFID dan ESP8266 yang mencatat log kehadiran mahasiswa langsung ke cloud.",
      highlights: [
        "Pembacaan kartu RFID cepat dengan umpan balik buzzer dan OLED display.",
        "Sinkronisasi log kehadiran real-time ke Firebase Realtime Database.",
        "Mode offline fallback menggunakan memori lokal sementara."
      ],
      tags: ["ESP8266", "RFID-RC522", "Firebase", "Embedded C"],
      github: GITHUB_PROFILE_URL
    },
    "algo-viz": {
      category: "Software Dev",
      title: "Pathfinding & Sorting Algorithm Visualizer",
      desc: "Aplikasi web edukatif untuk memvisualisasikan cara kerja algoritma pencarian rute (A*, Dijkstra, BFS) dan pengurutan data.",
      highlights: [
        "Kontrol kecepatan animasi dan pembuatan rintangan (maze) interaktif.",
        "Implementasi struktur data Priority Queue dan Graph dari nol.",
        "Antarmuka responsif tanpa library eksternal berat."
      ],
      tags: ["JavaScript", "HTML5 Canvas", "CSS Grid", "Algorithms"],
      github: GITHUB_PROFILE_URL
    }
  };

  /* ========================================================================
     2. SCROLL PROGRESS, NAVBAR & SCROLL SPY
     ======================================================================== */
  const navbar = document.getElementById("navbar");
  const scrollProgress = document.getElementById("scroll-progress");
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");

  function handleScroll() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;

    if (scrollProgress) {
      scrollProgress.style.width = `${progress}%`;
    }

    if (navbar) {
      navbar.classList.toggle("scrolled", scrollY > 24);
    }

    // Scroll Spy
    let currentId = "home";
    sections.forEach((section) => {
      const top = section.offsetTop - 120;
      if (scrollY >= top) {
        currentId = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.dataset.section === currentId);
    });

    mobileNavLinks.forEach((link) => {
      const hrefId = link.getAttribute("href").replace("#", "");
      link.classList.toggle("active", hrefId === currentId);
    });
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  /* ========================================================================
     3. MOBILE DRAWER
     ======================================================================== */
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const drawerBackdrop = document.getElementById("drawer-backdrop");

  function setDrawerState(isOpen) {
    if (!menuToggle || !mobileDrawer || !drawerBackdrop) return;
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    mobileDrawer.classList.toggle("open", isOpen);
    mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
    drawerBackdrop.classList.toggle("open", isOpen);
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      setDrawerState(!isExpanded);
    });
  }

  if (drawerBackdrop) {
    drawerBackdrop.addEventListener("click", () => setDrawerState(false));
  }

  mobileNavLinks.forEach((link) => {
    link.addEventListener("click", () => setDrawerState(false));
  });

  /* ========================================================================
     4. TYPING ROLE ANIMATION
     ======================================================================== */
  const typingRoleEl = document.getElementById("typing-role");
  const roles = [
    "Software Developer",
    "IoT Systems Builder",
    "Web & API Developer"
  ];

  if (typingRoleEl && !prefersReducedMotion) {
    let roleIndex = 0;
    let charIndex = roles[0].length;
    let isDeleting = false;

    function typeLoop() {
      const currentRole = roles[roleIndex];

      if (isDeleting) {
        charIndex--;
        typingRoleEl.textContent = currentRole.slice(0, charIndex);
      } else {
        charIndex++;
        typingRoleEl.textContent = currentRole.slice(0, charIndex);
      }

      let delay = isDeleting ? 45 : 85;

      if (!isDeleting && charIndex === currentRole.length) {
        delay = 1800;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 350;
      }

      setTimeout(typeLoop, delay);
    }

    setTimeout(() => {
      isDeleting = true;
      typeLoop();
    }, 1800);
  }

  /* ========================================================================
     5. SCROLL REVEAL (INTERSECTION OBSERVER)
     ======================================================================== */
  const revealElements = document.querySelectorAll(".reveal");

  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("visible"));
  }

  /* ========================================================================
     6. PROJECT FILTERING
     ======================================================================== */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      projectCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  /* ========================================================================
     7. PROJECT DETAIL MODAL
     ======================================================================== */
  const modal = document.getElementById("project-modal");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const modalHighlights = document.getElementById("modal-highlights");
  const modalTags = document.getElementById("modal-tags");
  const modalGithub = document.getElementById("modal-github");

  function openProjectModal(projectId) {
    const data = PROJECTS_DATA[projectId];
    if (!data || !modal) return;

    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;
    modalGithub.href = data.github;

    modalHighlights.innerHTML = "";
    data.highlights.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      modalHighlights.appendChild(li);
    });

    modalTags.innerHTML = "";
    data.tags.forEach((tag) => {
      const span = document.createElement("span");
      span.textContent = tag;
      modalTags.appendChild(span);
    });

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeProjectModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => openProjectModal(btn.dataset.openModal));
  });

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeProjectModal);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProjectModal();
      setDrawerState(false);
    }
  });

  /* ========================================================================
     8. TOAST & COPY TO CLIPBOARD
     ======================================================================== */
  const toastEl = document.getElementById("toast");
  let toastTimeout;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 3000);
  }

  const copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const emailText = copyEmailBtn.dataset.copy;
      try {
        await navigator.clipboard.writeText(emailText);
        showToast(`Email disalin: ${emailText}`);
      } catch {
        showToast(`Email: ${emailText}`);
      }
    });
  }

  /* ========================================================================
     9. CONTACT FORM VALIDATION & REAL SUBMISSION
     ======================================================================== */
  const contactForm = document.getElementById("contact-form");

  function openMailtoFallback(name, email, subject, message) {
    const mailtoSubject = encodeURIComponent(`[Portfolio] ${subject}`);
    const mailtoBody = encodeURIComponent(
      `Nama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${mailtoSubject}&body=${mailtoBody}`;
  }

  if (contactForm) {
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalBtnHtml = submitBtn ? submitBtn.innerHTML : "";

    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const fields = [
        { id: "name", label: "Nama wajib diisi." },
        { id: "email", label: "Masukkan alamat email yang valid.", isEmail: true },
        { id: "subject", label: "Subjek pesan wajib diisi." },
        { id: "message", label: "Pesan minimal 10 karakter.", minLength: 10 }
      ];

      let isValid = true;
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const formValues = {};

      fields.forEach((field) => {
        const input = document.getElementById(field.id);
        const errorEl = document.getElementById(`error-${field.id}`);
        const value = input.value.trim();
        formValues[field.id] = value;
        let errorMsg = "";

        if (!value) {
          errorMsg = field.label;
        } else if (field.isEmail && !emailRegex.test(value)) {
          errorMsg = field.label;
        } else if (field.minLength && value.length < field.minLength) {
          errorMsg = field.label;
        }

        if (errorMsg) {
          isValid = false;
          input.classList.add("invalid");
          errorEl.textContent = errorMsg;
        } else {
          input.classList.remove("invalid");
          errorEl.textContent = "";
        }
      });

      if (!isValid) return;

      if (window.location.protocol === "file:") {
        openMailtoFallback(
          formValues.name,
          formValues.email,
          formValues.subject,
          formValues.message
        );
        showToast("Membuka aplikasi email untuk mengirim pesan...");
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = "<span>Sending...</span>";
      }

      try {
        const response = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            name: formValues.name,
            email: formValues.email,
            subject: formValues.subject,
            message: formValues.message,
            _subject: `[Portfolio] ${formValues.subject}`,
            _replyto: formValues.email,
            _template: "table",
            _captcha: "false"
          })
        });

        const result = await response.json().catch(() => ({}));
        if (!response.ok || (result.success !== "true" && result.success !== true)) {
          throw new Error(result.message || "Gagal mengirim pesan.");
        }

        showToast(`Pesan berhasil dikirim ke ${CONTACT_EMAIL}!`);
        contactForm.reset();
      } catch {
        openMailtoFallback(
          formValues.name,
          formValues.email,
          formValues.subject,
          formValues.message
        );
        showToast("Gagal mengirim langsung. Membuka aplikasi email sebagai cadangan...");
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHtml;
        }
      }
    });
  }

  /* ========================================================================
     10. DYNAMIC YEAR
     ======================================================================== */
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();
