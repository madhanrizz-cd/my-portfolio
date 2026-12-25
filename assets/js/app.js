// =========================================
// LOGIKA APLIKASI PORTOFOLIO
// =========================================
document.addEventListener("DOMContentLoaded", function () {
  // -----------------------------------------
  // 0. HELPER KEAMANAN & DATA GLOBAL
  // -----------------------------------------
  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function sanitizeUrl(url) {
    const raw = String(url == null ? "" : url).trim();
    if (!raw) return "";
    if (/^(https?:\/\/|mailto:|tel:)/i.test(raw)) return raw;
    if (/^(assets\/|\.?\/)[^\s]+$/i.test(raw) && !raw.includes("..")) return raw;
    return "";
  }

  function sanitizeImageSrc(src, fallback) {
    const fb = typeof fallback === "string" && fallback.trim() ? fallback.trim() : "";
    const raw = String(src == null ? "" : src).trim();
    if (!raw) return fb;
    if (/^data:image\/(svg\+xml|png|jpeg|jpg|webp);/i.test(raw)) return raw;
    if (/^(https?:\/\/|assets\/|\.?\/)[^\s]+$/i.test(raw) && !raw.includes("..")) return raw;
    return fb;
  }

  function getGlobalArray(name) {
    if (Array.isArray(window[name])) return window[name];
    try {
      const val = Function("return typeof " + name + " !== 'undefined' ? " + name + " : [];")();
      return Array.isArray(val) ? val : [];
    } catch (e) {
      return [];
    }
  }

  // -----------------------------------------
  // 1. THEME TOGGLE
  // -----------------------------------------
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const themeLabel = document.getElementById("themeLabel");

  const MOON_SVG =
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
  const SUN_SVG =
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeIcon) themeIcon.innerHTML = theme === "dark" ? SUN_SVG : MOON_SVG;
    if (themeLabel) themeLabel.textContent = theme === "dark" ? "Mode Terang" : "Mode Gelap";
    try {
      localStorage.setItem("portfolio_theme", theme);
    } catch (e) {
      // Safe fallback inside restricted iframes
    }
  }

  (function initTheme() {
    let saved = "dark";
    try {
      const stored = localStorage.getItem("portfolio_theme");
      if (stored === "dark" || stored === "light") saved = stored;
    } catch (e) {
      saved = "dark";
    }
    applyTheme(saved);
  })();

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
    });
  }

  // -----------------------------------------
  // 1b. MOBILE NAVIGATION TOGGLE
  // -----------------------------------------
  const navToggle = document.getElementById("navToggle");
  const primaryNav = document.getElementById("primaryNav");

  function setNavOpen(isOpen) {
    if (!navToggle || !primaryNav) return;
    primaryNav.classList.toggle("open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", function () {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      setNavOpen(!expanded);
    });

    primaryNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setNavOpen(false);
      });
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 980) setNavOpen(false);
    });
  }

  // -----------------------------------------
  // 2. RENDER PENGALAMAN KERJA (dari EXPERIENCES)
  // -----------------------------------------
  const projectsGrid = document.getElementById("projectsGrid");
  const experiencesData = getGlobalArray("EXPERIENCES");

  function renderProjects() {
    if (!projectsGrid) return;
    if (!experiencesData.length) {
      projectsGrid.innerHTML = '<p class="section-sub">Data pengalaman belum tersedia.</p>';
      return;
    }

    projectsGrid.innerHTML = experiencesData.map(function (exp) {
      const fallback = sanitizeImageSrc(exp.fallbackImage, "");
      const imgSrc = sanitizeImageSrc(exp.image, fallback);
      return (
        '<button type="button" class="project-card" data-id="' + escapeHtml(exp.id) + '">' +
          '<div class="project-thumb">' +
            '<img src="' + escapeHtml(imgSrc) + '" data-fallback="' + escapeHtml(fallback) + '" alt="' + escapeHtml(exp.imageAlt || exp.title) + '" loading="lazy" onerror="this.onerror=null;if(this.dataset.fallback)this.src=this.dataset.fallback;" />' +
            '<span class="project-period-pill">' + escapeHtml(exp.period) + '</span>' +
          '</div>' +
          '<div class="project-footer">' +
            '<span class="project-num">' + escapeHtml(exp.num) + '</span>' +
            '<div class="project-info">' +
              '<div class="project-title">' + escapeHtml(exp.shortTitle || exp.title) + '</div>' +
              '<div class="project-org">' + escapeHtml(exp.org) + ' &bull; ' + escapeHtml(exp.type) + '</div>' +
            '</div>' +
            '<span class="project-arrow" aria-hidden="true">' +
              '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>' +
            '</span>' +
          '</div>' +
        '</button>'
      );
    }).join("");
  }

  renderProjects();

  // -----------------------------------------
  // 3. MODAL DETAIL PENGALAMAN
  // -----------------------------------------
  const modal = document.getElementById("projectModal");
  const modalImg = document.getElementById("modalImg");
  const modalType = document.getElementById("modalType");
  const modalPeriod = document.getElementById("modalPeriod");
  const modalTitle = document.getElementById("modalTitle");
  const modalOrg = document.getElementById("modalOrg");
  const modalPoints = document.getElementById("modalPoints");
  const modalTags = document.getElementById("modalTags");
  const modalClose = document.getElementById("modalClose");
  let lastFocusedTrigger = null;

  function openModal(id, triggerEl) {
    const exp = experiencesData.find(function (item) { return item.id === id; });
    if (!exp || !modal) return;

    lastFocusedTrigger = triggerEl || document.activeElement;

    const fallback = sanitizeImageSrc(exp.fallbackImage, "");
    const imgSrc = sanitizeImageSrc(exp.image, fallback);

    if (modalImg) {
      modalImg.onerror = function () {
        this.onerror = null;
        if (fallback) this.src = fallback;
      };
      modalImg.src = imgSrc;
      modalImg.alt = exp.imageAlt || exp.title || "";
    }

    if (modalType) modalType.textContent = exp.type || "";
    if (modalPeriod) modalPeriod.textContent = exp.period || "";
    if (modalTitle) modalTitle.textContent = exp.title || "";
    if (modalOrg) modalOrg.textContent = exp.org || "";

    if (modalPoints) {
      const points = Array.isArray(exp.points) ? exp.points : [];
      modalPoints.innerHTML = points
        .map(function (p) { return "<li>" + escapeHtml(p) + "</li>"; })
        .join("");
    }

    if (modalTags) {
      const tags = Array.isArray(exp.tags) ? exp.tags : [];
      modalTags.innerHTML = tags
        .map(function (t) { return '<span class="skill-pill">' + escapeHtml(t) + "</span>"; })
        .join("");
    }

    modal.removeAttribute("hidden");
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    if (modalClose) modalClose.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("hidden", "");
    document.body.style.overflow = "";
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
    }
  }

  if (projectsGrid) {
    projectsGrid.addEventListener("click", function (e) {
      const card = e.target.closest(".project-card");
      if (card) openModal(card.getAttribute("data-id"), card);
    });
  }

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (modal && modal.classList.contains("open")) {
        closeModal();
      } else {
        setNavOpen(false);
      }
    }
  });

  // -----------------------------------------
  // 4. RENDER & FILTER PELATIHAN
  // -----------------------------------------
  const trainingGrid = document.getElementById("trainingGrid");
  const trainingTabs = document.getElementById("trainingTabs");
  const trainingsData = getGlobalArray("TRAININGS");

  function renderTrainings(filter) {
    if (!trainingGrid) return;
    const items = filter === "all"
      ? trainingsData
      : trainingsData.filter(function (t) { return t.cat === filter; });

    if (!items.length) {
      trainingGrid.innerHTML = '<p class="section-sub">Tidak ada data pelatihan pada kategori ini.</p>';
      return;
    }

    trainingGrid.innerHTML = items.map(function (t) {
      return (
        '<article class="training-card">' +
          '<span class="training-cat' + (t.brass ? " brass" : "") + '">' + escapeHtml(t.label) + '</span>' +
          '<div class="training-title">' + escapeHtml(t.title) + '</div>' +
        '</article>'
      );
    }).join("");
  }

  renderTrainings("all");

  if (trainingTabs) {
    trainingTabs.addEventListener("click", function (e) {
      const btn = e.target.closest(".tab-btn");
      if (!btn) return;
      const filter = btn.getAttribute("data-filter") || "all";
      trainingTabs.querySelectorAll(".tab-btn").forEach(function (b) {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });
      renderTrainings(filter);
    });
  }

  // -----------------------------------------
  // 5. RENDER KARYA / PROJECT + LINK
  // -----------------------------------------
  const workGrid = document.getElementById("workGrid");
  const projectsData = getGlobalArray("PROJECTS");

  function renderWorkProjects() {
    if (!workGrid) return;
    if (!projectsData.length) {
      workGrid.innerHTML = '<p class="section-sub">Data karya &amp; proyek belum tersedia.</p>';
      return;
    }

    workGrid.innerHTML = projectsData.map(function (p) {
      const links = [];
      const safeLink = sanitizeUrl(p.link);
      const safeRepo = sanitizeUrl(p.repo);

      if (safeLink) {
        links.push(
          '<a class="btn-link" href="' + escapeHtml(safeLink) + '" target="_blank" rel="noopener noreferrer">' +
            escapeHtml(p.linkLabel || "Lihat Karya") +
          "</a>"
        );
      }

      if (safeRepo) {
        links.push(
          '<a class="btn-link secondary" href="' + escapeHtml(safeRepo) + '" target="_blank" rel="noopener noreferrer">Repository</a>'
        );
      }

      if (!links.length) {
        links.push('<span class="btn-link disabled">Link belum diisi</span>');
      }

      const fallback = sanitizeImageSrc(p.fallbackImage, "");
      const imgSrc = sanitizeImageSrc(p.image, fallback);
      const tags = Array.isArray(p.tags) ? p.tags : [];

      return (
        '<article class="work-card">' +
          '<div class="work-thumb">' +
            '<img src="' + escapeHtml(imgSrc) + '" data-fallback="' + escapeHtml(fallback) + '" alt="' + escapeHtml(p.title) + '" loading="lazy" onerror="this.onerror=null;if(this.dataset.fallback)this.src=this.dataset.fallback;" />' +
          '</div>' +
          '<div class="work-body">' +
            '<h3 class="work-title">' + escapeHtml(p.title) + '</h3>' +
            '<p class="work-desc">' + escapeHtml(p.desc) + '</p>' +
            '<div class="work-tags">' +
              tags.map(function (t) { return "<span>" + escapeHtml(t) + "</span>"; }).join("") +
            '</div>' +
            '<div class="work-actions">' + links.join("") + '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");
  }

  renderWorkProjects();

  // -----------------------------------------
  // 5b. NAVIGASI CAROUSEL KARYA & PROYEK
  // -----------------------------------------
  const workPrev = document.getElementById("workPrev");
  const workNext = document.getElementById("workNext");

  function updateWorkNav() {
    if (!workGrid || !workPrev || !workNext) return;
    const maxScroll = workGrid.scrollWidth - workGrid.clientWidth;
    workPrev.disabled = workGrid.scrollLeft <= 2;
    workNext.disabled = maxScroll <= 2 || workGrid.scrollLeft >= maxScroll - 2;
  }

  if (workGrid && workPrev && workNext) {
    const getWorkStep = function () {
      const card = workGrid.querySelector(".work-card");
      return card ? card.offsetWidth + 16 : 296;
    };

    workPrev.addEventListener("click", function () {
      workGrid.scrollBy({ left: -getWorkStep() * 2, behavior: "smooth" });
    });

    workNext.addEventListener("click", function () {
      workGrid.scrollBy({ left: getWorkStep() * 2, behavior: "smooth" });
    });

    workGrid.addEventListener("scroll", updateWorkNav, { passive: true });
    window.addEventListener("resize", updateWorkNav);
    requestAnimationFrame(updateWorkNav);
  }

  // -----------------------------------------
  // 6. RENDER SERTIFIKAT + LINK
  // -----------------------------------------
  const certGrid = document.getElementById("certGrid");
  const certificatesData = getGlobalArray("CERTIFICATES");

  function renderCertificates() {
    if (!certGrid) return;
    if (!certificatesData.length) {
      certGrid.innerHTML = '<p class="section-sub">Data sertifikat belum tersedia.</p>';
      return;
    }

    certGrid.innerHTML = certificatesData.map(function (c) {
      const safeLink = sanitizeUrl(c.link);
      const linkHtml = safeLink
        ? '<a class="btn-link" href="' + escapeHtml(safeLink) + '" target="_blank" rel="noopener noreferrer">Lihat Sertifikat</a>'
        : '<span class="btn-link disabled">Link belum diisi</span>';

      const fallback = sanitizeImageSrc(c.fallbackImage, "");
      const imgSrc = sanitizeImageSrc(c.image, fallback);

      return (
        '<article class="cert-card">' +
          '<div class="cert-thumb">' +
            '<img src="' + escapeHtml(imgSrc) + '" data-fallback="' + escapeHtml(fallback) + '" alt="Sertifikat ' + escapeHtml(c.title) + '" loading="lazy" onerror="this.onerror=null;if(this.dataset.fallback)this.src=this.dataset.fallback;" />' +
          '</div>' +
          '<div class="cert-body">' +
            '<div class="cert-meta">' +
              '<span>' + escapeHtml(c.category) + '</span>' +
              '<span>' + escapeHtml(c.date) + '</span>' +
            '</div>' +
            '<h3 class="cert-title">' + escapeHtml(c.title) + '</h3>' +
            '<div class="cert-issuer">' + escapeHtml(c.issuer) + '</div>' +
            '<div class="cert-link">' + linkHtml + '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");
  }

  renderCertificates();

  // -----------------------------------------
  // 6b. NAVIGASI CAROUSEL SERTIFIKAT
  // -----------------------------------------
  const certPrev = document.getElementById("certPrev");
  const certNext = document.getElementById("certNext");

  function updateCertNav() {
    if (!certGrid || !certPrev || !certNext) return;
    const maxScroll = certGrid.scrollWidth - certGrid.clientWidth;
    certPrev.disabled = certGrid.scrollLeft <= 2;
    certNext.disabled = maxScroll <= 2 || certGrid.scrollLeft >= maxScroll - 2;
  }

  if (certGrid && certPrev && certNext) {
    const getScrollStep = function () {
      const card = certGrid.querySelector(".cert-card");
      return card ? card.offsetWidth + 14 : 280;
    };

    certPrev.addEventListener("click", function () {
      certGrid.scrollBy({ left: -getScrollStep() * 2, behavior: "smooth" });
    });

    certNext.addEventListener("click", function () {
      certGrid.scrollBy({ left: getScrollStep() * 2, behavior: "smooth" });
    });

    certGrid.addEventListener("scroll", updateCertNav, { passive: true });
    window.addEventListener("resize", updateCertNav);
    requestAnimationFrame(updateCertNav);
  }

  // -----------------------------------------
  // 7. COPY TO CLIPBOARD + TOAST
  // -----------------------------------------
  const toast = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 2400);
  }

  function fallbackCopy(text, label) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    try {
      document.execCommand("copy");
      showToast(label + " disalin: " + text);
    } catch (err) {
      showToast("Gagal menyalin otomatis. Silakan salin manual.");
    }
    document.body.removeChild(textarea);
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(label + " disalin: " + text);
      }).catch(function () {
        fallbackCopy(text, label);
      });
    } else {
      fallbackCopy(text, label);
    }
  }

  document.querySelectorAll(".copy-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      copyText(btn.getAttribute("data-copy") || "", btn.getAttribute("data-label") || "Teks");
    });
  });
});
