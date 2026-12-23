// =========================================
// LOGIKA APLIKASI PORTOFOLIO
// =========================================
document.addEventListener("DOMContentLoaded", function () {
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
    if (theme === "dark") {
      themeIcon.innerHTML = SUN_SVG;
      themeLabel.textContent = "Mode Terang";
    } else {
      themeIcon.innerHTML = MOON_SVG;
      themeLabel.textContent = "Mode Gelap";
    }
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

  themeToggle.addEventListener("click", function () {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  // -----------------------------------------
  // 2. RENDER PENGALAMAN KERJA (dari EXPERIENCES)
  // -----------------------------------------
  const projectsGrid = document.getElementById("projectsGrid");

  function renderProjects() {
    projectsGrid.innerHTML = EXPERIENCES.map(function (exp) {
      return (
        '<button type="button" class="project-card" data-id="' + exp.id + '">' +
          '<div class="project-thumb">' +
            '<img src="' + exp.image + '" data-fallback="' + exp.fallbackImage + '" alt="' + exp.imageAlt + '" loading="lazy" onerror="this.onerror=null;this.src=this.dataset.fallback;" />' +
            '<span class="project-period-pill">' + exp.period + '</span>' +
          '</div>' +
          '<div class="project-footer">' +
            '<span class="project-num">' + exp.num + '</span>' +
            '<div class="project-info">' +
              '<div class="project-title">' + exp.shortTitle + '</div>' +
              '<div class="project-org">' + exp.org + ' &bull; ' + exp.type + '</div>' +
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

  function openModal(id) {
    const exp = EXPERIENCES.find(function (item) { return item.id === id; });
    if (!exp) return;

    modalImg.onerror = function () {
      this.onerror = null;
      this.src = exp.fallbackImage;
    };
    modalImg.src = exp.image;
    modalImg.alt = exp.imageAlt;
    modalType.textContent = exp.type;
    modalPeriod.textContent = exp.period;
    modalTitle.textContent = exp.title;
    modalOrg.textContent = exp.org;
    modalPoints.innerHTML = exp.points
      .map(function (p) { return "<li>" + p + "</li>"; })
      .join("");
    modalTags.innerHTML = exp.tags
      .map(function (t) { return '<span class="skill-pill">' + t + "</span>"; })
      .join("");
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }

  projectsGrid.addEventListener("click", function (e) {
    const card = e.target.closest(".project-card");
    if (card) openModal(card.getAttribute("data-id"));
  });

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", function (e) {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
  });

  // -----------------------------------------
  // 4. RENDER & FILTER PELATIHAN
  // -----------------------------------------
  const trainingGrid = document.getElementById("trainingGrid");
  const trainingTabs = document.getElementById("trainingTabs");

  function renderTrainings(filter) {
    const items = filter === "all"
      ? TRAININGS
      : TRAININGS.filter(function (t) { return t.cat === filter; });

    trainingGrid.innerHTML = items.map(function (t) {
      return (
        '<article class="training-card">' +
          '<span class="training-cat' + (t.brass ? " brass" : "") + '">' + t.label + '</span>' +
          '<div class="training-title">' + t.title + '</div>' +
        '</article>'
      );
    }).join("");
  }

  renderTrainings("all");

  trainingTabs.addEventListener("click", function (e) {
    const btn = e.target.closest(".tab-btn");
    if (!btn) return;
    const filter = btn.getAttribute("data-filter");
    trainingTabs.querySelectorAll(".tab-btn").forEach(function (b) {
      b.classList.remove("active");
    });
    btn.classList.add("active");
    renderTrainings(filter);
  });

  // -----------------------------------------
  // 5. RENDER KARYA / PROJECT + LINK
  // -----------------------------------------
  const workGrid = document.getElementById("workGrid");

  function renderWorkProjects() {
    if (!workGrid) return;

    workGrid.innerHTML = PROJECTS.map(function (p) {
      const links = [];

      if (p.link) {
        links.push(
          '<a class="btn-link" href="' + p.link + '" target="_blank" rel="noopener">' +
            (p.linkLabel || "Lihat Karya") +
          "</a>"
        );
      }

      if (p.repo) {
        links.push(
          '<a class="btn-link secondary" href="' + p.repo + '" target="_blank" rel="noopener">Repository</a>'
        );
      }

      if (!links.length) {
        links.push('<span class="btn-link disabled">Link belum diisi</span>');
      }

      return (
        '<article class="work-card">' +
          '<div class="work-thumb">' +
            '<img src="' + p.image + '" data-fallback="' + p.fallbackImage + '" alt="' + p.title + '" loading="lazy" onerror="this.onerror=null;this.src=this.dataset.fallback;" />' +
          '</div>' +
          '<div class="work-body">' +
            '<h3 class="work-title">' + p.title + '</h3>' +
            '<p class="work-desc">' + p.desc + '</p>' +
            '<div class="work-tags">' +
              p.tags.map(function (t) { return "<span>" + t + "</span>"; }).join("") +
            '</div>' +
            '<div class="work-actions">' + links.join("") + '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");
  }

  renderWorkProjects();

  // -----------------------------------------
  // 6. RENDER SERTIFIKAT + LINK
  // -----------------------------------------
  const certGrid = document.getElementById("certGrid");

  function renderCertificates() {
    if (!certGrid) return;

    certGrid.innerHTML = CERTIFICATES.map(function (c) {
      const linkHtml = c.link
        ? '<a class="btn-link" href="' + c.link + '" target="_blank" rel="noopener">Lihat Sertifikat</a>'
        : '<span class="btn-link disabled">Link belum diisi</span>';

      return (
        '<article class="cert-card">' +
          '<div class="cert-thumb">' +
            '<img src="' + c.image + '" data-fallback="' + c.fallbackImage + '" alt="Sertifikat ' + c.title + '" loading="lazy" onerror="this.onerror=null;this.src=this.dataset.fallback;" />' +
          '</div>' +
          '<div class="cert-body">' +
            '<div class="cert-meta">' +
              '<span>' + c.category + '</span>' +
              '<span>' + c.date + '</span>' +
            '</div>' +
            '<h3 class="cert-title">' + c.title + '</h3>' +
            '<div class="cert-issuer">' + c.issuer + '</div>' +
            '<div class="cert-link">' + linkHtml + '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");
  }

  renderCertificates();

  // -----------------------------------------
  // 7. COPY TO CLIPBOARD + TOAST
  // -----------------------------------------
  const toast = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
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
      copyText(btn.getAttribute("data-copy"), btn.getAttribute("data-label"));
    });
  });
});