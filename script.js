(function () {
  "use strict";

  const projects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];

  /* ------------------------------------------------------------------------
     Mobile Navigation Toggle
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById("menu-toggle");
  const navWrap = document.getElementById("primary-nav");

  if (menuToggle && navWrap) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navWrap.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  /* ------------------------------------------------------------------------
     SVG Helpers (consistent 1.5px stroke)
     ------------------------------------------------------------------------ */
  const ICONS = {
    github: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>`,
    external: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>`,
    arrowRight: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ------------------------------------------------------------------------
     Project Card Renderer
     ------------------------------------------------------------------------ */
  function createProjectCard(project, index = 0) {
    const card = document.createElement("article");
    card.className = "project-card reveal-up";
    card.dataset.category = project.category || "Full-Stack";
    card.style.transitionDelay = `${Math.min(index * 45, 320)}ms`;
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Inspect ${project.title} details`);

    const liveBadge = project.live
      ? `<span class="live-indicator">Live</span>`
      : "";

    const visibleStack = project.stack.slice(0, 4);
    const extraCount = project.stack.length - visibleStack.length;
    const stackHtml =
      visibleStack.map((item) => `<span class="stack-tag">${escapeHtml(item)}</span>`).join("") +
      (extraCount > 0 ? `<span class="stack-tag">+${extraCount}</span>` : "");

    const githubLink = project.github
      ? `<a href="${escapeHtml(project.github)}" target="_blank" rel="noopener noreferrer" class="link-action" data-stop-drawer="true">${ICONS.github} Code</a>`
      : "";

    const liveLink = project.live
      ? `<a href="${escapeHtml(project.live)}" target="_blank" rel="noopener noreferrer" class="link-action primary-link" data-stop-drawer="true">Live ${ICONS.external}</a>`
      : "";

    card.innerHTML = `
      <div>
        <div class="project-card-top">
          <span class="project-badge">${escapeHtml(project.badge)}</span>
          ${liveBadge}
        </div>
        <h3 class="project-title">${escapeHtml(project.title)}</h3>
        <p class="project-subtitle">${escapeHtml(project.subtitle)}</p>
        <p class="project-summary">${escapeHtml(project.summary)}</p>
        <div class="project-stack">${stackHtml}</div>
      </div>
      <div class="project-footer">
        <div class="project-links">
          ${githubLink}
          ${liveLink}
        </div>
        <span class="link-action details-arrow">Details ${ICONS.arrowRight}</span>
      </div>
    `;

    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });

    card.addEventListener("click", (e) => {
      if (e.target.closest("[data-stop-drawer='true']")) return;
      openDrawer(project);
    });

    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        if (e.target.closest("[data-stop-drawer='true']")) return;
        e.preventDefault();
        openDrawer(project);
      }
    });

    return card;
  }

  /* ------------------------------------------------------------------------
     Project Detail Drawer
     ------------------------------------------------------------------------ */
  let lastFocusedEl = null;
  let drawerBackdrop = null;
  let drawerPanel = null;

  function ensureDrawer() {
    if (drawerPanel) return;

    drawerBackdrop = document.createElement("div");
    drawerBackdrop.className = "drawer-backdrop";
    drawerBackdrop.setAttribute("aria-hidden", "true");

    drawerPanel = document.createElement("aside");
    drawerPanel.className = "drawer-panel";
    drawerPanel.setAttribute("role", "dialog");
    drawerPanel.setAttribute("aria-modal", "true");
    drawerPanel.setAttribute("aria-hidden", "true");
    drawerPanel.inert = true;
    drawerPanel.setAttribute("aria-labelledby", "drawer-title");
    drawerPanel.innerHTML = `
      <div class="drawer-header">
        <div>
          <span class="project-badge" id="drawer-badge"></span>
          <h2 id="drawer-title" class="section-title" style="margin-top: 12px;"></h2>
          <p id="drawer-subtitle" class="project-subtitle" style="font-size: 14px; margin-top: 4px;"></p>
        </div>
        <button type="button" class="drawer-close" id="drawer-close-btn" aria-label="Close project details">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
      </div>
      <p id="drawer-summary" style="color: var(--text); font-size: 15.5px; line-height: 1.65;"></p>
      <p id="drawer-details" style="color: var(--text-secondary); font-size: 14.5px; line-height: 1.65;"></p>
      <div>
        <span class="contact-label" style="display: block; margin-bottom: 10px;">Tech Stack</span>
        <div id="drawer-stack" class="project-stack" style="margin-top: 0;"></div>
      </div>
      <div id="drawer-actions" style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: auto; padding-top: 20px; border-top: 1px solid var(--border);"></div>
    `;

    document.body.appendChild(drawerBackdrop);
    document.body.appendChild(drawerPanel);

    drawerBackdrop.addEventListener("click", closeDrawer);
    drawerPanel.querySelector("#drawer-close-btn").addEventListener("click", closeDrawer);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawerPanel.classList.contains("open")) {
        closeDrawer();
      }
    });
  }

  function openDrawer(project) {
    ensureDrawer();
    lastFocusedEl = document.activeElement;

    drawerPanel.querySelector("#drawer-badge").textContent = project.badge;
    drawerPanel.querySelector("#drawer-title").textContent = project.title;
    drawerPanel.querySelector("#drawer-subtitle").textContent = project.subtitle;
    drawerPanel.querySelector("#drawer-summary").textContent = project.summary;
    drawerPanel.querySelector("#drawer-details").textContent = project.details;

    const stackEl = drawerPanel.querySelector("#drawer-stack");
    stackEl.innerHTML = project.stack
      .map((item) => `<span class="stack-tag">${escapeHtml(item)}</span>`)
      .join("");

    const actionsEl = drawerPanel.querySelector("#drawer-actions");
    const buttons = [];
    if (project.live) {
      buttons.push(
        `<a href="${escapeHtml(project.live)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Open Live Site ${ICONS.external}</a>`
      );
    }
    if (project.github) {
      buttons.push(
        `<a href="${escapeHtml(project.github)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">${ICONS.github} View Repository</a>`
      );
    }
    if (!project.live && !project.github) {
      buttons.push(
        `<span style="font-size: 13px; color: var(--text-tertiary);">Local workspace project — repository not yet published.</span>`
      );
    }
    actionsEl.innerHTML = buttons.join("");

    drawerBackdrop.classList.add("open");
    drawerPanel.classList.add("open");
    drawerPanel.setAttribute("aria-hidden", "false");
    drawerPanel.inert = false;
    document.body.style.overflow = "hidden";
    drawerPanel.querySelector("#drawer-close-btn").focus();
  }

  function closeDrawer() {
    if (!drawerPanel) return;
    drawerBackdrop.classList.remove("open");
    drawerPanel.classList.remove("open");
    drawerPanel.setAttribute("aria-hidden", "true");
    drawerPanel.inert = true;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  /* ------------------------------------------------------------------------
     Home Page: Featured Projects & More Projects Preview
     ------------------------------------------------------------------------ */
  const featuredGrid = document.getElementById("featured-projects-grid");
  if (featuredGrid && projects.length > 0) {
    const featured = projects.filter((p) => p.featured).slice(0, 4);
    featured.forEach((project, idx) => featuredGrid.appendChild(createProjectCard(project, idx)));
  }

  const moreProjectsGrid = document.getElementById("more-projects-grid");
  if (moreProjectsGrid && projects.length > 0) {
    const moreIds = ["chatter", "alignme", "skillbridge", "luminapath", "nexoraai", "quickbite"];
    const moreList = moreIds
      .map((id) => projects.find((p) => p.id === id))
      .filter(Boolean);
    moreList.forEach((project, idx) => moreProjectsGrid.appendChild(createProjectCard(project, idx)));
  }

  document.querySelectorAll("[data-open-project]").forEach((el) => {
    el.addEventListener("click", () => {
      const id = el.getAttribute("data-open-project");
      const found = projects.find((p) => p.id === id);
      if (found) openDrawer(found);
    });
  });

  /* ------------------------------------------------------------------------
     Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
  );

  function observeReveals(root = document) {
    root.querySelectorAll(".reveal-up").forEach((el, idx) => {
      if (!el.style.transitionDelay) {
        el.style.transitionDelay = `${Math.min(idx * 55, 280)}ms`;
      }
      revealObserver.observe(el);
    });
  }

  observeReveals();

  /* ------------------------------------------------------------------------
     Cursor Spotlight Glow for All Interactive Cards
     ------------------------------------------------------------------------ */
  document
    .querySelectorAll(".surface-card, .stack-group, .capability-item, .hackathon-card, .process-card")
    .forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
        card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
      });
    });

  /* ------------------------------------------------------------------------
     Projects Page: Filterable & Searchable Catalog
     ------------------------------------------------------------------------ */
  const allProjectsGrid = document.getElementById("all-projects-grid");
  const filterPillsEl = document.getElementById("filter-pills");
  const searchInput = document.getElementById("project-search");
  const resultsCountEl = document.getElementById("results-count");

  if (allProjectsGrid && filterPillsEl) {
    const categories = ["All", "AI & ML", "Full-Stack", "Hackathons", "Security", "Frontend & 3D"];
    let activeCategory = "All";
    let searchQuery = "";

    function countForCategory(cat) {
      if (cat === "All") return projects.length;
      return projects.filter((p) => p.tags.includes(cat)).length;
    }

    function renderFilters() {
      filterPillsEl.innerHTML = "";
      categories.forEach((cat) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "filter-pill";
        btn.setAttribute("aria-pressed", String(cat === activeCategory));
        btn.innerHTML = `${escapeHtml(cat)} <span class="filter-count tabular-nums">${countForCategory(cat)}</span>`;
        btn.addEventListener("click", () => {
          activeCategory = cat;
          renderFilters();
          renderProjects();
        });
        filterPillsEl.appendChild(btn);
      });
    }

    function renderProjects() {
      const q = searchQuery.trim().toLowerCase();
      const filtered = projects.filter((p) => {
        const matchesCat = activeCategory === "All" || p.tags.includes(activeCategory);
        if (!matchesCat) return false;
        if (!q) return true;
        const haystack = `${p.title} ${p.subtitle} ${p.summary} ${p.badge} ${p.stack.join(" ")}`.toLowerCase();
        return haystack.includes(q);
      });

      allProjectsGrid.innerHTML = "";
      if (resultsCountEl) {
        resultsCountEl.textContent = `Showing ${filtered.length} of ${projects.length} projects`;
      }

      if (filtered.length === 0) {
        const empty = document.createElement("div");
        empty.className = "empty-state";
        empty.style.gridColumn = "1 / -1";
        empty.innerHTML = `
          <p style="font-size: 16px; color: var(--text); font-weight: 600; margin-bottom: 6px;">No matching projects</p>
          <p style="font-size: 14px; margin-bottom: 16px;">Try clearing your search or switching back to all categories.</p>
          <button type="button" class="btn btn-secondary btn-sm" id="reset-filters-btn">Reset filters</button>
        `;
        allProjectsGrid.appendChild(empty);
        empty.querySelector("#reset-filters-btn").addEventListener("click", () => {
          activeCategory = "All";
          searchQuery = "";
          if (searchInput) searchInput.value = "";
          renderFilters();
          renderProjects();
        });
        return;
      }

      filtered.forEach((project, idx) => {
        const card = createProjectCard(project, idx);
        allProjectsGrid.appendChild(card);
        requestAnimationFrame(() => {
          card.classList.add("is-visible");
        });
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        renderProjects();
      });
    }

    renderFilters();
    renderProjects();
  }

  /* ------------------------------------------------------------------------
     Contact Form Handler
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contact-form");
  const formFeedback = document.getElementById("form-feedback");

  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = contactForm.querySelector("#contact-email").value.trim();
      const phone = contactForm.querySelector("#contact-phone").value.trim();
      const message = contactForm.querySelector("#contact-message").value.trim();

      if (!email || !message) {
        formFeedback.style.color = "#f87171";
        formFeedback.textContent = "Please enter your email address and a brief message.";
        return;
      }

      const subject = encodeURIComponent(`Portfolio Inquiry from ${email}`);
      const body = encodeURIComponent(
        `From: ${email}${phone ? `\nPhone: ${phone}` : ""}\n\n${message}`
      );
      window.location.href = `mailto:kamatmihir.cse@gmail.com?subject=${subject}&body=${body}`;
      formFeedback.style.color = "var(--live)";
      formFeedback.textContent = "Opening your email client with the pre-filled message.";
    });
  }
})();
