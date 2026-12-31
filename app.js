(function () {
  const pageId = document.body.dataset.page || "index";
  const sidebar = document.getElementById("sidebar");
  const sidebarNav = document.getElementById("sidebarNav");
  const sidebarOverlay = document.getElementById("sidebarOverlay");
  const menuToggleBtn = document.getElementById("menuToggleBtn");
  const sidebarCollapseBtn = document.getElementById("sidebarCollapseBtn");
  const breadcrumbs = document.getElementById("breadcrumbs");
  const contentArea = document.getElementById("contentArea");
  const topbar = document.getElementById("topbar");
  const toastEl = document.getElementById("toast");

  let activeArea = "Tutte";
  let searchQuery = "";
  let toastTimer = null;

  const areas = ["Tutte", ...new Set(QUADERNI.map((q) => q.area))];

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function countStats(item) {
    const moduli = item.moduli || [];
    let capitoli = 0;
    let paragrafi = 0;
    moduli.forEach((m) => {
      const caps = m.capitoli || [];
      capitoli += caps.length;
      caps.forEach((c) => {
        paragrafi += (c.paragrafi || []).length;
      });
    });
    return { moduli: moduli.length, capitoli, paragrafi };
  }

  function matchesQuery(item, q) {
    if (!q) return true;
    const needle = q.toLowerCase().trim();
    if (
      item.materia.toLowerCase().includes(needle) ||
      item.titolo.toLowerCase().includes(needle) ||
      item.area.toLowerCase().includes(needle) ||
      (item.sintesi || "").toLowerCase().includes(needle)
    ) {
      return true;
    }
    return (item.moduli || []).some((m) => {
      if ((m.titolo || "").toLowerCase().includes(needle)) return true;
      return (m.capitoli || []).some((c) => {
        if ((c.titolo || "").toLowerCase().includes(needle)) return true;
        return (c.paragrafi || []).some((p) => (p.voce || "").toLowerCase().includes(needle));
      });
    });
  }

  function isMobile() {
    return window.innerWidth <= 820;
  }

  function closeMobileMenu() {
    sidebar.classList.remove("open");
    sidebarOverlay.classList.remove("show");
  }

  function toggleSidebar() {
    if (isMobile()) {
      const isOpen = sidebar.classList.toggle("open");
      sidebarOverlay.classList.toggle("show", isOpen);
    } else {
      const collapsed = document.body.classList.toggle("sidebar-collapsed");
      try {
        localStorage.setItem("q4_sidebar_collapsed", collapsed ? "1" : "0");
      } catch (_) {}
    }
  }

  // Ripristina stato sidebar su desktop
  try {
    if (!isMobile() && localStorage.getItem("q4_sidebar_collapsed") === "1") {
      document.body.classList.add("sidebar-collapsed");
    }
  } catch (_) {}

  if (menuToggleBtn) menuToggleBtn.addEventListener("click", toggleSidebar);
  if (sidebarCollapseBtn) sidebarCollapseBtn.addEventListener("click", toggleSidebar);
  if (sidebarOverlay) sidebarOverlay.addEventListener("click", closeMobileMenu);

  window.addEventListener("scroll", () => {
    topbar.classList.toggle("scrolled", window.scrollY > 8);
  });

  function renderSidebar() {
    sidebarNav.innerHTML = "";

    const homeLink = document.createElement("a");
    homeLink.href = "index.html";
    homeLink.className = "nav-item" + (pageId === "index" ? " active" : "");
    homeLink.innerHTML = `<span class="nav-icon-wrap">${ICONS.home}</span><span class="nav-item-text">Indice Generale</span>`;
    sidebarNav.appendChild(homeLink);

    const label = document.createElement("div");
    label.className = "sidebar-section-label";
    label.textContent = "Dispense";
    sidebarNav.appendChild(label);

    QUADERNI.forEach((item) => {
      const a = document.createElement("a");
      a.href = `${item.id}.html`;
      a.className = "nav-item" + (pageId === item.id ? " active" : "");
      a.innerHTML = `
        <span class="nav-icon-wrap" style="background:${item.accentBg};color:${item.accentInk};">
          ${ICONS[item.id] || ICONS.home}
        </span>
        <span class="nav-item-text">${escapeHtml(item.materia)}</span>
      `;
      sidebarNav.appendChild(a);
    });
  }

  function renderBreadcrumbs() {
    if (pageId === "index") {
      breadcrumbs.innerHTML = `<span class="crumb-current">Indice Generale</span>`;
      return;
    }
    const item = QUADERNI.find((q) => q.id === pageId);
    if (!item) return;
    breadcrumbs.innerHTML = `
      <a class="crumb-link" href="index.html">Indice</a>
      <span class="crumb-sep">/</span>
      <a class="crumb-link crumb-current" href="${item.id}.html">
        <span style="display:inline-flex;color:${item.accentInk};">${ICONS[item.id] || ""}</span>
        ${escapeHtml(item.materia)}
      </a>
    `;
  }

  function renderCardsHtml() {
    const filtered = QUADERNI.filter((q) => {
      const areaOk = activeArea === "Tutte" || q.area === activeArea;
      return areaOk && matchesQuery(q, searchQuery);
    });

    if (filtered.length === 0) {
      return `<div class="empty-state">Nessuna dispensa trovata per "<strong>${escapeHtml(searchQuery)}</strong>". Prova a cambiare filtro o parola chiave.</div>`;
    }

    return filtered
      .map((q) => {
        const st = countStats(q);
        const modLabel = st.moduli === 1 ? "1 modulo" : `${st.moduli} moduli`;
        const capLabel = `${st.capitoli} cap.`;
        return `
          <article class="notion-card">
            <div class="card-cover" style="background:${q.accentBg};">
              <div class="card-icon-badge" style="color:${q.accentInk};">
                ${ICONS[q.id] || ICONS.home}
              </div>
              <span class="card-code-tag" style="color:${q.accentInk};">${escapeHtml(q.codice)}</span>
            </div>
            <div class="card-body">
              <h2 class="card-title">${escapeHtml(q.materia)}</h2>
              <p class="card-sub">${escapeHtml(q.titolo)}</p>
              <div class="card-tags">
                <span class="notion-tag" style="background:${q.accentBg};color:${q.accentInk};">${escapeHtml(q.area)}</span>
                <span class="notion-tag neutral">${modLabel} · ${capLabel}</span>
              </div>
            </div>
            <div class="card-footer">
              <a class="card-link-btn" href="${escapeHtml(q.id)}.html">Apri scheda →</a>
              <a class="card-doc-link" href="${q.url}" target="_blank" rel="noopener noreferrer">Docs ↗</a>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderOverview() {
    document.title = "Quaderni & Dispense — 4Q SIA";

    const filterTabs = areas
      .map((a) => {
        const leg = QUADERNI.find((q) => q.area === a);
        const dot = leg ? `<span class="dot" style="background:${leg.dot};"></span>` : "";
        const active = a === activeArea ? " active" : "";
        return `<button type="button" class="filter-tab${active}" data-area="${escapeHtml(a)}">${dot}<span>${escapeHtml(a)}</span></button>`;
      })
      .join("");

    contentArea.innerHTML = `
      <div class="page-icon-hero" style="background:#F7F7F5;color:#37352F;">
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>
        </svg>
      </div>
      <h1 class="page-title">Archivio Quaderni e Dispense</h1>
      <p class="page-subtitle">
        Tutte le ${QUADERNI.length} dispense del trimestre della classe 4Q SIA raccolte in uno spazio pulito e ordinato. Seleziona una materia dalla barra laterale o dalle schede qui sotto.
      </p>

      <div class="notion-callout">
        <span class="notion-callout-icon">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>
          </svg>
        </span>
        <div>
          <strong>Cultura libera e gratuita:</strong> tutte le dispense di questo archivio sono liberamente consultabili su Google Docs senza costi né abbonamenti, perché la conoscenza deve essere alla portata di tutti.
        </div>
      </div>

      <div class="db-toolbar">
        <div class="db-filters" role="tablist" aria-label="Filtra per area">
          ${filterTabs}
        </div>
        <div class="search-box">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input type="search" id="searchInput" class="search-input" placeholder="Cerca materia o argomento…" value="${escapeHtml(searchQuery)}" />
          ${searchQuery ? `<button type="button" id="searchClear" class="search-clear" aria-label="Pulisci">×</button>` : ""}
        </div>
      </div>

      <div class="notion-grid" id="cardsGrid">
        ${renderCardsHtml()}
      </div>
    `;

    contentArea.querySelectorAll("[data-area]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeArea = btn.getAttribute("data-area");
        renderOverview();
      });
    });

    const searchInput = document.getElementById("searchInput");
    const cardsGrid = document.getElementById("cardsGrid");

    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      cardsGrid.innerHTML = renderCardsHtml();
    });

    const searchClear = document.getElementById("searchClear");
    if (searchClear) {
      searchClear.addEventListener("click", () => {
        searchQuery = "";
        renderOverview();
        const nextInput = document.getElementById("searchInput");
        if (nextInput) nextInput.focus();
      });
    }
  }

  function renderDocView(item) {
    document.title = `${item.materia} — Quaderni 4Q SIA`;
    const idx = QUADERNI.findIndex((q) => q.id === item.id);
    const prev = idx > 0 ? QUADERNI[idx - 1] : null;
    const next = idx < QUADERNI.length - 1 ? QUADERNI[idx + 1] : null;
    const st = countStats(item);

    // TUTTI gli argomenti dell'indice ridotti (chiusi) di default
    const togglesHtml = (item.moduli || [])
      .map((mod) => {
        const caps = mod.capitoli || [];
        const capsHtml = caps
          .map((cap) => {
            const parsHtml = (cap.paragrafi || [])
              .map(
                (p) => `<li class="par-row${p.livello === 3 ? " sub" : ""}">
                  <span class="par-code">${escapeHtml(p.codice)}</span>
                  <span>${escapeHtml(p.voce)}</span>
                </li>`
              )
              .join("");
            return `
              <div class="chapter-group">
                <div class="chapter-heading">${escapeHtml(cap.titolo)}</div>
                <ul class="par-list">${parsHtml}</ul>
              </div>`;
          })
          .join("");

        return `
          <details class="notion-toggle">
            <summary>
              <span class="toggle-left">
                <span class="toggle-triangle"></span>
                <span>${escapeHtml(mod.titolo)}</span>
              </span>
              <span class="toggle-count">${caps.length} cap.</span>
            </summary>
            <div class="toggle-content">${capsHtml}</div>
          </details>`;
      })
      .join("");

    contentArea.innerHTML = `
      <div class="page-icon-hero" style="background:${item.accentBg};color:${item.accentInk};">
        <div style="transform:scale(1.65);display:flex;">${ICONS[item.id] || ICONS.home}</div>
      </div>
      <h1 class="page-title">${escapeHtml(item.materia)}</h1>
      <p class="page-subtitle">${escapeHtml(item.titolo)}</p>

      <div class="properties-table">
        <div class="prop-row">
          <span class="prop-key">Codice</span>
          <span class="prop-val">${escapeHtml(item.codice)}</span>
        </div>
        <div class="prop-row">
          <span class="prop-key">Area</span>
          <span class="prop-val">
            <span class="notion-tag" style="background:${item.accentBg};color:${item.accentInk};">${escapeHtml(item.area)}</span>
          </span>
        </div>
        <div class="prop-row">
          <span class="prop-key">Struttura</span>
          <span class="prop-val">${st.moduli} ${st.moduli === 1 ? "modulo" : "moduli"} · ${st.capitoli} capitoli · ${st.paragrafi} paragrafi</span>
        </div>
        <div class="prop-row">
          <span class="prop-key">Accesso</span>
          <span class="prop-val">
            <span class="notion-tag neutral">${item.condiviso ? "Libero e gratuito" : "Personale"}</span>
          </span>
        </div>
      </div>

      <div class="action-row">
        <a class="btn-notion-primary" href="${item.url}" target="_blank" rel="noopener noreferrer">
          Apri su Google Docs
          <span>↗</span>
        </a>
        <button type="button" class="btn-notion-secondary" id="copyLinkBtn">Copia link</button>
      </div>

      <div class="section-header">
        <h2 class="section-title">Introduzione</h2>
      </div>
      <p class="prose-text">${escapeHtml(item.sintesi)}</p>

      ${
        togglesHtml
          ? `
      <div class="section-header">
        <h2 class="section-title">Indice degli argomenti</h2>
        ${st.moduli > 0 ? `<button type="button" class="toggle-all-btn" id="toggleAllBtn">Espandi tutto</button>` : ""}
      </div>
      <div class="notion-toggles" id="modulesList">${togglesHtml}</div>`
          : ""
      }

      <nav class="pager" aria-label="Navigazione tra dispense">
        ${
          prev
            ? `<a class="pager-btn" href="${escapeHtml(prev.id)}.html">
                <span>← Precedente</span>
                <strong>${escapeHtml(prev.materia)}</strong>
              </a>`
            : `<span></span>`
        }
        ${
          next
            ? `<a class="pager-btn next" href="${escapeHtml(next.id)}.html">
                <span>Successiva →</span>
                <strong>${escapeHtml(next.materia)}</strong>
              </a>`
            : `<span></span>`
        }
      </nav>
    `;

    const copyBtn = document.getElementById("copyLinkBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(item.url);
          showToast("Link copiato negli appunti");
        } catch (_) {
          showToast("Impossibile copiare automaticamente");
        }
      });
    }

    const toggleAllBtn = document.getElementById("toggleAllBtn");
    if (toggleAllBtn) {
      toggleAllBtn.addEventListener("click", () => {
        const boxes = Array.from(document.querySelectorAll("#modulesList .notion-toggle"));
        const allOpen = boxes.every((b) => b.open);
        boxes.forEach((b) => (b.open = !allOpen));
        toggleAllBtn.textContent = allOpen ? "Espandi tutto" : "Comprimi tutto";
      });
    }
  }

  renderSidebar();
  renderBreadcrumbs();
  if (pageId === "index") {
    renderOverview();
  } else {
    const item = QUADERNI.find((q) => q.id === pageId);
    if (item) {
      renderDocView(item);
    } else {
      renderOverview();
    }
  }
})();
