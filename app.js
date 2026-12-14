(function () {
  const heroSummary = document.getElementById("heroSummary");
  const projectsGrid = document.getElementById("projectsGrid");
  const ownStoreBanner = document.getElementById("ownStoreBanner");
  const experienceTimeline = document.getElementById("experienceTimeline");
  const skillsContainer = document.getElementById("skillsContainer");
  const resumeSheet = document.getElementById("resumeSheet");
  const scopeTabs = document.getElementById("scopeTabs");
  const filterTabs = document.getElementById("filterTabs");
  const searchInput = document.getElementById("searchInput");

  const modal = document.getElementById("projectModal");
  const modalPanel = modal.querySelector(".modal-panel");
  const modalStage = modal.querySelector(".modal-stage");
  const modalImage = document.getElementById("modalImage");
  const modalCounter = document.getElementById("modalCounter");
  const modalThumbs = document.getElementById("modalThumbs");
  const modalBody = document.getElementById("modalBody");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalPrevBtn = document.getElementById("modalPrevBtn");
  const modalNextBtn = document.getElementById("modalNextBtn");

  const navbar = document.querySelector(".navbar");
  const navToggleBtn = document.getElementById("navToggleBtn");
  const mobileNavMenu = document.getElementById("mobileNavMenu");
  const mobilePrintPortfolioBtn = document.getElementById("mobilePrintPortfolioBtn");
  const mobilePrintResumeBtn = document.getElementById("mobilePrintResumeBtn");

  let activeScope = "all";
  let activeFilter = "all";
  let searchQuery = "";
  let modalProject = null;
  let modalScreenIdx = 0;

  const ALL_APPS = [...PROJECTS, ...OWN_PRODUCTS];

  heroSummary.textContent = PROFILE.summary;

  function renderStoreLinks(links) {
    const buttons = [];
    if (links.googlePlay) {
      buttons.push(
        `<a class="store-link" href="${links.googlePlay}" target="_blank" rel="noopener noreferrer">▶ Google Play</a>`
      );
    }
    if (links.appStore) {
      buttons.push(
        `<a class="store-link" href="${links.appStore}" target="_blank" rel="noopener noreferrer"> App Store</a>`
      );
    }
    return buttons.join("");
  }

  function renderAppCard(project) {
    // Show top 3 official screens cleanly in 1 aligned line on the card; all screens open in Lightbox
    const previewScreens = project.screenshots.slice(0, 3);
    const totalCount = project.screenshots.length;

    return `
      <article class="project-card">
        <div class="project-top-header">
          <div class="app-icon-wrap">
            <img class="app-icon" src="${project.icon}" alt="${escapeHtml(project.name)} icon" loading="lazy" />
          </div>
          <div class="app-header-info">
            <div class="project-title-row">
              <h3 class="project-title">${escapeHtml(project.name)}</h3>
              <span class="project-platform">${escapeHtml(project.platformBadge)}</span>
            </div>
            <div class="project-domain-line">${escapeHtml(project.domain)}</div>
          </div>
        </div>

        <div class="screenshot-strip-wrap">
          <div class="screenshot-strip">
            ${previewScreens
              .map(
                (src, idx) => `
                <button
                  class="screen-thumb-btn"
                  type="button"
                  data-open-id="${project.id}"
                  data-screen-idx="${idx}"
                  title="Inspect ${escapeHtml(project.name)} screenshot ${idx + 1}"
                >
                  <img src="${src}" alt="${escapeHtml(project.name)} screenshot ${idx + 1}" loading="lazy" />
                  <span class="screen-zoom-pill">#${idx + 1}</span>
                </button>
              `
              )
              .join("")}
          </div>
          <div class="strip-meta-row">
            <span class="strip-count-badge">Showing 3 of ${totalCount} Store Screens</span>
            <span>Click any screen for full gallery</span>
          </div>
        </div>

        <div class="project-body">
          <p class="project-summary">${escapeHtml(project.summary)}</p>
          <ul class="project-bullets">
            ${project.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
          </ul>
          <div class="project-tech">
            ${project.tech.map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`).join("")}
          </div>
          <div class="project-footer">
            ${renderStoreLinks(project.links)}
            <button class="btn-case-study" type="button" data-open-id="${project.id}" data-screen-idx="0">View All ${totalCount} Screens</button>
          </div>
        </div>
      </article>
    `;
  }

  function renderProjects() {
    let source = PROJECTS;
    if (activeScope === "own") source = OWN_PRODUCTS;
    if (activeScope === "all") source = ALL_APPS;

    ownStoreBanner.style.display = activeScope === "own" || activeScope === "all" ? "flex" : "none";
    filterTabs.style.display = activeScope === "own" ? "none" : "flex";

    const q = searchQuery.trim().toLowerCase();
    const filtered = source.filter((project) => {
      if (activeScope !== "own" && activeFilter !== "all") {
        const cats = project.categories || [];
        if (!cats.includes(activeFilter)) return false;
      }
      if (!q) return true;
      const haystack = [
        project.name,
        project.domain,
        project.summary,
        ...project.tech,
        ...project.bullets
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    if (filtered.length === 0) {
      projectsGrid.innerHTML = `<div class="empty-state">No applications matched "<strong>${escapeHtml(
        searchQuery
      )}</strong>". Try clearing the search or switching filters.</div>`;
      return;
    }

    projectsGrid.innerHTML = filtered.map(renderAppCard).join("");
  }

  function renderExperienceAndSkills() {
    experienceTimeline.innerHTML = PROFILE.experience
      .map(
        (exp) => `
        <div class="timeline-item">
          <div class="timeline-top">
            <h3 class="timeline-role">${escapeHtml(exp.role)}</h3>
            <span class="timeline-dates">${escapeHtml(exp.period)}</span>
          </div>
          <p class="timeline-company">${escapeHtml(exp.company)}</p>
          <ul class="timeline-list">
            ${exp.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
          </ul>
        </div>
      `
      )
      .join("");

    skillsContainer.innerHTML =
      PROFILE.skills
        .map(
          (skill) => `
        <div class="skill-group">
          <h3>${escapeHtml(skill.group)}</h3>
          <div class="skill-pills">
            ${skill.items.map((item) => `<span class="pill">${escapeHtml(item)}</span>`).join("")}
          </div>
        </div>
      `
        )
        .join("") +
      `
      <div class="skill-group">
        <h3>Education &amp; Languages</h3>
        <ul class="timeline-list" style="padding-left:18px;">
          ${PROFILE.education.map((ed) => `<li><strong>${escapeHtml(ed.degree)}</strong><br/><span>${escapeHtml(ed.period)}</span></li>`).join("")}
          <li><strong>Languages:</strong> ${escapeHtml(PROFILE.languagesKnown.join(", "))}</li>
        </ul>
      </div>
    `;
  }

  function renderResumeSheet() {
    resumeSheet.innerHTML = `
      <div class="resume-header">
        <h2>${escapeHtml(PROFILE.name)}</h2>
        <p class="resume-role-line">${escapeHtml(PROFILE.title)}</p>
        <div class="resume-contact-line">
          ${escapeHtml(PROFILE.location)} &nbsp;|&nbsp; ${escapeHtml(PROFILE.phone)} &nbsp;|&nbsp; ${escapeHtml(PROFILE.email)}
        </div>
      </div>

      <div class="resume-sec">
        <h3>Professional Summary</h3>
        <p>${escapeHtml(PROFILE.summary)}</p>
      </div>

      <div class="resume-sec">
        <h3>Technical Skills</h3>
        ${PROFILE.skills
          .map(
            (s) =>
              `<p style="margin:4px 0;"><strong>${escapeHtml(s.group)}:</strong> ${escapeHtml(
                s.items.join(", ")
              )}</p>`
          )
          .join("")}
      </div>

      <div class="resume-sec">
        <h3>Professional Experience</h3>
        ${PROFILE.experience
          .map(
            (exp) => `
          <div style="margin-bottom:10px;">
            <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;">
              <strong>${escapeHtml(exp.role)} — ${escapeHtml(exp.company)}</strong>
              <span style="font-style:italic;color:#475569;">${escapeHtml(exp.period)}</span>
            </div>
            <ul>
              ${exp.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
            </ul>
          </div>
        `
          )
          .join("")}
      </div>

      <div class="resume-sec">
        <h3>Key Enterprise Projects</h3>
        ${PROJECTS.map(
          (p) => `
          <div class="resume-project-block">
            <strong>${escapeHtml(p.name)}</strong>
            <div class="resume-tech-line">Tech: ${escapeHtml(p.tech.join(", "))}</div>
            <ul>
              ${p.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
            </ul>
          </div>
        `
        ).join("")}
      </div>

      <div class="resume-sec">
        <h3>Own Published Mobile Products (kpappsstudio)</h3>
        <p style="margin:0 0 6px;">Independently developed and published 10 Android applications on Google Play, including <strong>Near Book: Buy &amp; Sell Books</strong>, <strong>Daily Beauty Care</strong>, <strong>Logo Maker - Design Creator</strong>, <strong>Mehndi Designs 2026</strong>, <strong>HD Wallpapers 2026</strong>, <strong>Daily Girl Fashion Style</strong>, <strong>Sticker Pack for WhatsApp</strong>, <strong>Word World Spelling Master</strong>, <strong>Gk Quiz - General Knowledge</strong>, and <strong>Status Keeper - Story &amp; Status</strong>.</p>
      </div>

      <div class="resume-sec">
        <h3>Education</h3>
        ${PROFILE.education
          .map(
            (ed) =>
              `<p style="margin:4px 0;"><strong>${escapeHtml(ed.degree)}</strong><br/><span style="font-style:italic;color:#475569;">${escapeHtml(
                ed.period
              )}</span></p>`
          )
          .join("")}
      </div>

      <div class="resume-sec" style="margin-bottom:0;">
        <h3>Additional Information</h3>
        <p style="margin:0;"><strong>Languages Known:</strong> ${escapeHtml(PROFILE.languagesKnown.join(", "))}</p>
      </div>
    `;
  }

  function updateModalImage() {
    if (!modalProject) return;
    const total = modalProject.screenshots.length;
    modalScreenIdx = ((modalScreenIdx % total) + total) % total;
    modalImage.src = modalProject.screenshots[modalScreenIdx];
    modalImage.alt = `${modalProject.name} screenshot ${modalScreenIdx + 1}`;
    modalCounter.textContent = `Screenshot ${modalScreenIdx + 1} of ${total}`;
    modalThumbs.querySelectorAll(".modal-thumb-btn").forEach((btn, idx) => {
      const isActive = idx === modalScreenIdx;
      btn.classList.toggle("active", isActive);
      if (isActive && typeof btn.scrollIntoView === "function") {
        btn.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      }
    });
  }

  function openModal(projectId, screenIdx = 0) {
    const project = ALL_APPS.find((p) => p.id === projectId);
    if (!project) return;
    modalProject = project;
    modalScreenIdx = Number(screenIdx) || 0;

    modalThumbs.innerHTML = project.screenshots
      .map(
        (src, idx) => `
        <button class="modal-thumb-btn ${idx === modalScreenIdx ? "active" : ""}" type="button" data-modal-idx="${idx}">
          <img src="${src}" alt="${escapeHtml(project.name)} thumbnail ${idx + 1}" />
        </button>
      `
      )
      .join("");

    updateModalImage();

    modalBody.innerHTML = `
      <div class="modal-header-row">
        <div class="app-icon-wrap">
          <img class="app-icon" src="${project.icon}" alt="${escapeHtml(project.name)} icon" />
        </div>
        <div class="modal-header-info">
          <div class="project-title-row">
            <h3 id="modalTitle">${escapeHtml(project.name)}</h3>
            <span class="project-platform">${escapeHtml(project.platformBadge)}</span>
          </div>
          <div class="project-domain-line">${escapeHtml(project.domain)}</div>
        </div>
      </div>
      <p class="project-summary">${escapeHtml(project.summary)}</p>
      <div class="project-tech" style="margin-bottom:16px;">
        ${project.tech.map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`).join("")}
      </div>
      <ul class="project-bullets" style="margin-bottom:18px;">
        ${project.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
      </ul>
      <div class="project-footer modal-footer">
        ${renderStoreLinks(project.links)}
      </div>
    `;
    modal.classList.add("open");
    document.documentElement.classList.add("modal-open");
    document.body.classList.add("modal-open");
    if (modalPanel) modalPanel.scrollTop = 0;
    if (modalCloseBtn && typeof modalCloseBtn.focus === "function") {
      modalCloseBtn.focus({ preventScroll: true });
    }
  }

  function closeModal() {
    modal.classList.remove("open");
    document.documentElement.classList.remove("modal-open");
    document.body.classList.remove("modal-open");
    modalProject = null;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  scopeTabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".scope-btn");
    if (!btn) return;
    scopeTabs.querySelectorAll(".scope-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeScope = btn.dataset.scope;
    activeFilter = "all";
    filterTabs.querySelectorAll(".filter-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.filter === "all");
    });
    renderProjects();
  });

  filterTabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    filterTabs.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    renderProjects();
  });

  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderProjects();
  });

  document.addEventListener("click", (e) => {
    const thumbBtn = e.target.closest("[data-modal-idx]");
    if (thumbBtn) {
      modalScreenIdx = Number(thumbBtn.dataset.modalIdx);
      updateModalImage();
      return;
    }
    const trigger = e.target.closest("[data-open-id]");
    if (trigger) {
      openModal(trigger.dataset.openId, trigger.dataset.screenIdx || 0);
    }
  });

  modalPrevBtn.addEventListener("click", () => {
    modalScreenIdx -= 1;
    updateModalImage();
  });
  modalNextBtn.addEventListener("click", () => {
    modalScreenIdx += 1;
    updateModalImage();
  });

  modalCloseBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  // Touch swipe navigation on modal stage
  let touchStartX = 0;
  let touchStartY = 0;
  let touchIgnored = false;
  if (modalStage) {
    modalStage.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches.length !== 1 || e.target.closest(".modal-thumbs")) {
          touchIgnored = true;
          return;
        }
        touchIgnored = false;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      },
      { passive: true }
    );
    modalStage.addEventListener(
      "touchend",
      (e) => {
        if (touchIgnored || !modal.classList.contains("open") || !e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          modalScreenIdx += dx < 0 ? 1 : -1;
          updateModalImage();
        }
      },
      { passive: true }
    );
  }

  function setMobileMenuOpen(isOpen) {
    if (!navToggleBtn || !mobileNavMenu) return;
    navToggleBtn.setAttribute("aria-expanded", String(isOpen));
    navToggleBtn.classList.toggle("is-open", isOpen);
    mobileNavMenu.hidden = !isOpen;
  }

  if (navToggleBtn && mobileNavMenu) {
    navToggleBtn.addEventListener("click", () => {
      const nextState = mobileNavMenu.hidden;
      setMobileMenuOpen(nextState);
    });

    mobileNavMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMobileMenuOpen(false));
    });

    document.addEventListener("click", (e) => {
      if (!mobileNavMenu.hidden && navbar && !navbar.contains(e.target)) {
        setMobileMenuOpen(false);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 900 && !mobileNavMenu.hidden) {
        setMobileMenuOpen(false);
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileNavMenu && !mobileNavMenu.hidden && !modal.classList.contains("open")) {
      setMobileMenuOpen(false);
      return;
    }
    if (!modal.classList.contains("open")) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") {
      modalScreenIdx -= 1;
      updateModalImage();
    }
    if (e.key === "ArrowRight") {
      modalScreenIdx += 1;
      updateModalImage();
    }
  });

  function printResume() {
    setMobileMenuOpen(false);
    document.body.classList.remove("print-portfolio");
    window.print();
  }

  function printPortfolio() {
    setMobileMenuOpen(false);
    document.body.classList.add("print-portfolio");
    const cleanup = () => document.body.classList.remove("print-portfolio");
    window.addEventListener("afterprint", cleanup, { once: true });
    window.print();
    setTimeout(cleanup, 1500);
  }

  document.getElementById("printPortfolioBtn").addEventListener("click", printPortfolio);
  document.getElementById("printResumeBtn").addEventListener("click", printResume);
  document.getElementById("printResumeBottom").addEventListener("click", printResume);
  if (mobilePrintPortfolioBtn) mobilePrintPortfolioBtn.addEventListener("click", printPortfolio);
  if (mobilePrintResumeBtn) mobilePrintResumeBtn.addEventListener("click", printResume);

  renderProjects();
  renderExperienceAndSkills();
  renderResumeSheet();
})();
