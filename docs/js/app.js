/* ==========================================================================
   BetterGov Philippines Design System: PDS v4 Interactive Portal Engine
   ========================================================================== */

(function () {
  "use strict";

  const SEARCH_INDEX = [
    { title: "Overview", category: "Start", route: "overview", keywords: "home start designers developers pm" },
    { title: "Do's & Don'ts", category: "Start", route: "guidelines", keywords: "rules governance review checklist" },
    { title: "Color", category: "Styles", route: "colors", keywords: "blue red yellow white black philippine palette hex" },
    { title: "Typography", category: "Styles", route: "typography", keywords: "font scale helvetica heading body" },
    { title: "Spacing & Radius", category: "Foundations", route: "spacing", keywords: "grid 4px pill 1000px 0px layout" },
    { title: "Materials & Surfaces", category: "Foundations", route: "materials", keywords: "glass vibrancy blur translucent surface apple hig" },
    { title: "Accessibility", category: "Foundations", route: "accessibility", keywords: "wcag contrast voiceover dynamic type touch target" },
    { title: "Lucide Icons", category: "Foundations", route: "icons", keywords: "icon lucide svg stroke" },
    { title: "Button", category: "Components", route: "comp-buttons", keywords: "pill cta icon button configurator" },
    { title: "Cards & Tiles", category: "Components", route: "comp-cards", keywords: "card tile link-tile service-tile porsche panel hero highlight" },
    { title: "Selection & Controls", category: "Components", route: "comp-controls", keywords: "segmented switch toggle slider chip inset list ios apple" },
    { title: "Sheets & Overlays", category: "Components", route: "comp-overlays", keywords: "modal sheet popover toast dialog" },
    { title: "AI & Motion UI", category: "Components", route: "comp-ai", keywords: "ai orb voice wave beam stream libraries.dev animation" },
    { title: "Forms, Alerts & Table", category: "Components", route: "comp-forms", keywords: "input select error alert badge table" },
    { title: "Navigation & Search", category: "Patterns", route: "pat-nav", keywords: "breadcrumbs sidebar search cmd+k" },
    { title: "Loading & Feedback", category: "Patterns", route: "pat-feedback", keywords: "skeleton progress bar spinner loading" },
    { title: "Civic Page Templates", category: "Patterns", route: "patterns", keywords: "gov banner accordion multilingual footer" },
    { title: "Touch, Keyboard & Voice", category: "Inputs", route: "inputs", keywords: "touch keyboard voice dictation inputmode" },
    { title: "Design Tokens", category: "Developing", route: "tokens", keywords: "css variables tailwind json export" }
  ];

  const PH_COLORS = [
    { name: "Sovereign Blue", hex: "#296ef1", token: "--bg-blue", role: "Primary civic action, institutional trust, featured offering panel", text: "#ffffff" },
    { name: "Valor Red", hex: "#f93b3e", token: "--bg-red", role: "Urgent advisories, emergency banners, errors, destructive confirmations", text: "#ffffff" },
    { name: "Sun Gold", hex: "#f9cb11", token: "--bg-yellow", role: "Highlights and warnings (always pair with Deep Ink #000d10 text)", text: "#000d10" },
    { name: "Parchment White", hex: "#f0ede7", token: "--bg-parchment", role: "Warm secondary surface and official .gov.ph top banner", text: "#000d10" },
    { name: "Obsidian Black", hex: "#100f13", token: "--bg-obsidian", role: "High-contrast dark ink neutral", text: "#ffffff" }
  ];

  const NEUTRAL_COLORS = [
    { name: "Deep Ink", hex: "#000d10", token: "--color-deep-ink", role: "Primary text, filled CTAs, icon strokes, site footer", text: "#ffffff" },
    { name: "Pure White", hex: "#ffffff", token: "--color-pure-white", role: "Page canvas, standard cards, text on dark surfaces", text: "#000d10" },
    { name: "Cool Ash", hex: "#8e8e95", token: "--color-cool-ash", role: "Secondary body copy, muted labels, footer links", text: "#ffffff" },
    { name: "Pebble", hex: "#d5d3d4", token: "--color-pebble", role: "1px hairline borders and section dividers", text: "#000d10" },
    { name: "Midnight Hull", hex: "#0f0f1c", token: "--color-midnight-hull", role: "Full-width dark support & multilingual sections", text: "#ffffff" },
    { name: "Charcoal Deck", hex: "#151623", token: "--color-charcoal-deck", role: "Elevated dark panels in dark mode", text: "#ffffff" }
  ];

  const TYPE_SCALE = [
    { role: "hero", token: "--text-hero", size: "clamp(56px, 8vw, 187px)", specSize: "187px", lh: "0.80", tracking: "-3.74px", weight: 700 },
    { role: "display-xl", token: "--text-display-xl", size: "clamp(48px, 6vw, 131px)", specSize: "131px", lh: "1.00", tracking: "-2.62px", weight: 700 },
    { role: "display", token: "--text-display", size: "63px", specSize: "63px", lh: "1.00", tracking: "-1.26px", weight: 700 },
    { role: "heading-lg", token: "--text-heading-lg", size: "52px", specSize: "52px", lh: "1.00", tracking: "-0.52px", weight: 700 },
    { role: "heading", token: "--text-heading", size: "37px", specSize: "37px", lh: "1.00", tracking: "-0.37px", weight: 700 },
    { role: "heading-sm", token: "--text-heading-sm", size: "30px", specSize: "30px", lh: "1.00", tracking: "0px", weight: 700 },
    { role: "subheading", token: "--text-subheading", size: "23px", specSize: "23px", lh: "1.00", tracking: "-0.23px", weight: 700 },
    { role: "nav", token: "--text-nav", size: "20px", specSize: "20px", lh: "1.00", tracking: "0px", weight: 400 },
    { role: "body", token: "--text-body", size: "18px", specSize: "18px", lh: "1.61", tracking: "0px", weight: 400 },
    { role: "caption", token: "--text-caption", size: "17px", specSize: "17px", lh: "1.00", tracking: "0px", weight: 400 }
  ];

  const SPACING_SCALE = [11, 13, 15, 16, 17, 21, 22, 23, 31, 34, 38, 52, 53, 59, 68, 80, 119];

  const TOKEN_SNIPPETS = {
    css: {
      label: "tokens/tokens.css",
      code: `:root {
  /* Philippine Primary Palette */
  --bg-blue: #296ef1;
  --bg-red: #f93b3e;
  --bg-yellow: #f9cb11;
  --bg-parchment: #f0ede7;
  --bg-obsidian: #100f13;

  /* Neutral & Dark Surface Stack */
  --color-deep-ink: #000d10;
  --color-pure-white: #ffffff;
  --color-cool-ash: #8e8e95;
  --color-pebble: #d5d3d4;
  --color-midnight-hull: #0f0f1c;
  --color-charcoal-deck: #151623;

  /* Typography */
  --font-display: 'HelveticaNowDisplay', 'Helvetica Neue', 'Inter', sans-serif;
  --text-body: 18px;
  --leading-body: 1.61;
  --text-hero: 187px;
  --tracking-hero: -3.74px;

  /* Radii & Zero-Shadow Policy */
  --radius-pill: 1000px;
  --radius-none: 0px;
  --radius-circle: 100%;
  --shadow-none: none;
}`
    },
    tailwind: {
      label: "tokens/tailwind.css",
      code: `@theme {
  --color-bg-blue: #296ef1;
  --color-bg-red: #f93b3e;
  --color-bg-yellow: #f9cb11;
  --color-bg-parchment: #f0ede7;
  --color-bg-obsidian: #100f13;

  --color-deep-ink: #000d10;
  --color-pure-white: #ffffff;
  --color-cool-ash: #8e8e95;
  --color-pebble: #d5d3d4;
  --color-midnight-hull: #0f0f1c;
  --color-charcoal-deck: #151623;

  --font-display: 'HelveticaNowDisplay', 'Helvetica Neue', 'Inter', sans-serif;
  --radius-pill: 1000px;
  --radius-none: 0px;
}`
    },
    json: {
      label: "tokens/tokens.json",
      code: `{
  "color": {
    "philippine": {
      "sovereignBlue": { "$value": "#296ef1", "$type": "color" },
      "valorRed": { "$value": "#f93b3e", "$type": "color" },
      "sunGold": { "$value": "#f9cb11", "$type": "color" },
      "parchment": { "$value": "#f0ede7", "$type": "color" },
      "obsidian": { "$value": "#100f13", "$type": "color" }
    },
    "neutral": {
      "deepInk": { "$value": "#000d10", "$type": "color" },
      "pureWhite": { "$value": "#ffffff", "$type": "color" },
      "coolAsh": { "$value": "#8e8e95", "$type": "color" },
      "pebble": { "$value": "#d5d3d4", "$type": "color" },
      "midnightHull": { "$value": "#0f0f1c", "$type": "color" },
      "charcoalDeck": { "$value": "#151623", "$type": "color" }
    }
  }
}`
    }
  };

  let currentFramework = "html";

  // --------------------------------------------------------------------------
  // Toast & Copy Helpers
  // --------------------------------------------------------------------------
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2000);
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(label || "Copied to clipboard"));
    } else {
      showToast(label || "Copied");
    }
  }

  // --------------------------------------------------------------------------
  // Global Theme Switcher (PDS v4 Light / Dark Mode)
  // --------------------------------------------------------------------------
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const themeToggleLabel = document.getElementById("themeToggleLabel");
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const html = document.documentElement;
      const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
      html.setAttribute("data-theme", next);
      themeToggleLabel.textContent = next === "dark" ? "Light" : "Dark";
    });
  }

  // --------------------------------------------------------------------------
  // Collapsible Sidebar & Sidebar Accordions
  // --------------------------------------------------------------------------
  const sidebar = document.getElementById("sidebar");
  const sidebarToggle = document.getElementById("sidebarToggle");
  if (sidebarToggle) {
    sidebarToggle.addEventListener("click", () => {
      if (window.innerWidth <= 860) {
        sidebar.classList.toggle("is-open");
      } else {
        document.body.classList.toggle("sidebar-collapsed");
      }
    });
  }

  document.querySelectorAll(".nav-accordion__btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!expanded));
      btn.querySelector("span:last-child").textContent = expanded ? "+" : "−";
      const list = btn.nextElementSibling;
      if (list) list.hidden = expanded;
    });
  });

  // --------------------------------------------------------------------------
  // Client-Side Router
  // --------------------------------------------------------------------------
  const sections = document.querySelectorAll(".page-section");
  const navItems = document.querySelectorAll(".nav-item[data-route]");

  function navigate(route) {
    const target = document.getElementById("section-" + route);
    if (!target) return;
    sections.forEach((s) => s.classList.remove("is-active"));
    target.classList.add("is-active");
    navItems.forEach((btn) => btn.classList.toggle("is-active", btn.dataset.route === route));
    sidebar.classList.remove("is-open");
    window.scrollTo({ top: 0, behavior: "instant" });
    if (window.location.hash !== "#" + route) {
      history.replaceState(null, "", "#" + route);
    }
  }

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-route]");
    if (trigger) {
      e.preventDefault();
      navigate(trigger.dataset.route);
    }
  });

  // --------------------------------------------------------------------------
  // PDS v4 Component Tabs (Configurator | Usage | Props | Accessibility)
  // --------------------------------------------------------------------------
  document.querySelectorAll(".pds-tabs").forEach((tabBar) => {
    tabBar.addEventListener("click", (e) => {
      const btn = e.target.closest(".pds-tab[data-tab]");
      if (!btn) return;
      tabBar.querySelectorAll(".pds-tab").forEach((t) => t.classList.remove("is-active"));
      btn.classList.add("is-active");
      const section = tabBar.closest(".page-section");
      section.querySelectorAll(".pds-tab-panel").forEach((p) => p.classList.remove("is-active"));
      const panel = document.getElementById("tab-" + btn.dataset.tab);
      if (panel) panel.classList.add("is-active");
    });
  });

  // --------------------------------------------------------------------------
  // PDS v4 Command Search Modal (Cmd+K)
  // --------------------------------------------------------------------------
  const cmdModal = document.getElementById("cmdModal");
  const cmdInput = document.getElementById("cmdModalInput");
  const cmdList = document.getElementById("cmdModalList");
  const openSearchBtn = document.getElementById("openSearchBtn");

  function renderSearchResults(q) {
    const query = (q || "").trim().toLowerCase();
    const matches = SEARCH_INDEX.filter(
      (item) =>
        item.title.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.keywords.includes(query)
    );
    cmdList.innerHTML = matches.length
      ? matches
          .map(
            (m) =>
              `<button class="cmd-modal__item" type="button" data-search-route="${m.route}"><span>${m.title}</span><span class="cmd-modal__cat">${m.category}</span></button>`
          )
          .join("")
      : `<div style="padding:16px;font-size:14px;color:var(--portal-muted);">No matching documentation pages.</div>`;
  }

  function openSearch() {
    cmdModal.classList.add("is-open");
    cmdInput.value = "";
    renderSearchResults("");
    cmdInput.focus();
  }

  function closeSearch() {
    cmdModal.classList.remove("is-open");
  }

  if (openSearchBtn) openSearchBtn.addEventListener("click", openSearch);
  if (cmdModal) {
    cmdModal.addEventListener("click", (e) => {
      if (e.target === cmdModal) closeSearch();
      const item = e.target.closest("[data-search-route]");
      if (item) {
        navigate(item.dataset.searchRoute);
        closeSearch();
      }
    });
  }
  if (cmdInput) {
    cmdInput.addEventListener("input", () => renderSearchResults(cmdInput.value));
  }
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearch();
    } else if (e.key === "Escape" && cmdModal.classList.contains("is-open")) {
      closeSearch();
    }
  });

  // --------------------------------------------------------------------------
  // Render Swatches, Typography, Spacing
  // --------------------------------------------------------------------------
  function renderSwatches(containerId, list) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = list
      .map(
        (c) => `
      <div class="swatch-card" data-copy-hex="${c.hex}" title="Click to copy ${c.hex}">
        <div class="swatch-card__color" style="background:${c.hex};color:${c.text};${c.hex === "#ffffff" ? "border-bottom:1px solid var(--portal-border);" : ""}">
          <span style="font-family:var(--font-mono);font-size:13px;font-weight:700;">${c.hex}</span>
          <span class="swatch-card__badge">Copy</span>
        </div>
        <div class="swatch-card__info">
          <div class="swatch-card__name">${c.name}</div>
          <div class="swatch-card__token">${c.token}</div>
          <p class="swatch-card__role">${c.role}</p>
        </div>
      </div>`
      )
      .join("");

    el.addEventListener("click", (e) => {
      const card = e.target.closest("[data-copy-hex]");
      if (card) copyText(card.dataset.copyHex, `Copied ${card.dataset.copyHex}`);
    });
  }

  renderSwatches("phSwatchGrid", PH_COLORS);
  renderSwatches("neutralSwatchGrid", NEUTRAL_COLORS);

  const typeSpecimenList = document.getElementById("typeSpecimenList");
  const typeTesterInput = document.getElementById("typeTesterInput");
  function renderTypeSpecimens(sampleText) {
    if (!typeSpecimenList) return;
    const text = sampleText || "Republic of the Philippines.";
    typeSpecimenList.innerHTML = TYPE_SCALE.map(
      (t) => `
      <div class="type-row">
        <div>
          <div class="type-meta__token">${t.token}</div>
          <div class="type-meta__specs">${t.specSize} · wt ${t.weight} · lh ${t.lh} · ls ${t.tracking}</div>
        </div>
        <div class="type-sample" style="font-size:${t.size};font-weight:${t.weight};line-height:${t.lh};letter-spacing:${t.tracking};">
          ${text.replace(/</g, "&lt;")}
        </div>
      </div>`
    ).join("");
  }
  renderTypeSpecimens(typeTesterInput ? typeTesterInput.value : "");
  if (typeTesterInput) {
    typeTesterInput.addEventListener("input", () => renderTypeSpecimens(typeTesterInput.value));
  }

  const spacingList = document.getElementById("spacingScaleList");
  if (spacingList) {
    spacingList.innerHTML = SPACING_SCALE.map(
      (px) => `
      <div class="spacing-row">
        <code style="font-family:var(--font-mono);font-size:13px;color:var(--bg-blue);">--spacing-${px}</code>
        <span style="font-size:14px;font-weight:700;">${px}px</span>
        <div><div class="spacing-bar" style="width:${Math.min(px * 3, 360)}px;"></div></div>
      </div>`
    ).join("");
  }

  // --------------------------------------------------------------------------
  // Multi-Framework Code Generator (Synced with Topbar Framework Selector)
  // --------------------------------------------------------------------------
  const frameworkSelect = document.getElementById("frameworkSelect");
  const wbBtnVariant = document.getElementById("wbBtnVariant");
  const wbBtnSize = document.getElementById("wbBtnSize");
  const wbBtnState = document.getElementById("wbBtnState");
  const wbBtnLabel = document.getElementById("wbBtnLabel");
  const wbBtnSurface = document.getElementById("wbBtnSurface");
  const wbBtnStage = document.getElementById("wbBtnStage");
  const wbBtnCode = document.getElementById("wbBtnCode");
  const wbBtnFwLabel = document.getElementById("wbBtnFrameworkLabel");

  function formatButtonCode(cls, label, disabled) {
    const fw = currentFramework;
    const disHtml = disabled ? " disabled" : "";
    const disReact = disabled ? " disabled={true}" : "";
    if (fw === "react") return `<button className="${cls}"${disReact}>\n  ${label}\n</button>`;
    if (fw === "vue") return `<template>\n  <button class="${cls}"${disHtml}>${label}</button>\n</template>`;
    if (fw === "angular") return `<button class="${cls}" [disabled]="${disabled}">${label}</button>`;
    if (fw === "tailwind") {
      const bgMap = {
        blue: "bg-bg-blue text-pure-white",
        ink: "bg-deep-ink text-pure-white",
        red: "bg-bg-red text-pure-white",
        yellow: "bg-bg-yellow text-deep-ink",
        "ghost-dark": "bg-transparent text-deep-ink border border-deep-ink",
        "ghost-white": "bg-transparent text-pure-white border border-pure-white"
      };
      const v = wbBtnVariant.value;
      const pad = wbBtnSize.value === "sm" ? "px-[17px] py-[11px] text-[15px]" : "px-[22px] py-[15px] text-[17px]";
      return `<button class="rounded-pill font-bold leading-none ${pad} ${bgMap[v]}"${disHtml}>\n  ${label}\n</button>`;
    }
    return `<button class="${cls}"${disHtml}>${label}</button>`;
  }

  function updateBtnWorkbench() {
    if (!wbBtnStage) return;
    const v = wbBtnVariant.value;
    const s = wbBtnSize.value;
    const disabled = wbBtnState.value === "disabled";
    const label = (wbBtnLabel.value || "Action").replace(/</g, "&lt;");
    const classes = ["bg-btn", `bg-btn--${v}`];
    if (s === "sm") classes.push("bg-btn--sm");
    const cls = classes.join(" ");
    wbBtnStage.innerHTML = `<button class="${cls}"${disabled ? " disabled" : ""}>${label}</button>`;
    wbBtnFwLabel.textContent = currentFramework.toUpperCase();
    wbBtnCode.textContent = formatButtonCode(cls, label, disabled);
  }

  const wbCardTone = document.getElementById("wbCardTone");
  const wbCardTitle = document.getElementById("wbCardTitle");
  const wbCardStage = document.getElementById("wbCardStage");
  const wbCardCode = document.getElementById("wbCardCode");
  const wbCardFwLabel = document.getElementById("wbCardFrameworkLabel");

  function updateCardWorkbench() {
    if (!wbCardStage) return;
    const tone = wbCardTone.value;
    const title = (wbCardTitle.value || "Unified Citizen Portal.").replace(/</g, "&lt;");
    const cls = tone === "blue" ? "bg-featured-card" : `bg-featured-card bg-featured-card--${tone}`;
    const btnCls = tone === "yellow" ? "bg-btn bg-btn--ink" : "bg-btn bg-btn--ghost-white";
    const rawHtml = `<div class="${cls}">
  <div class="bg-featured-card__eyebrow">Republic of the Philippines · Featured Service</div>
  <h3 class="bg-featured-card__title">${title}</h3>
  <p class="bg-featured-card__body">One verified login for PhilSys, PSA civil registry, DFA passports, and local government permits, presented in a clean 0px featured panel.</p>
  <button class="${btnCls}">Launch Service</button>
</div>`;
    wbCardStage.innerHTML = rawHtml;
    wbCardFwLabel.textContent = currentFramework.toUpperCase();
    if (currentFramework === "react") {
      wbCardCode.textContent = rawHtml.replace(/class=/g, "className=");
    } else if (currentFramework === "vue") {
      wbCardCode.textContent = `<template>\n${rawHtml}\n</template>`;
    } else {
      wbCardCode.textContent = rawHtml;
    }
  }

  const wbTileTheme = document.getElementById("wbTileTheme");
  const wbTileRatio = document.getElementById("wbTileRatio");
  const wbTileAlign = document.getElementById("wbTileAlign");
  const wbTileDot = document.getElementById("wbTileDot");
  const wbTileTitle = document.getElementById("wbTileTitle");
  const wbTileCta = document.getElementById("wbTileCta");
  const wbTileStage = document.getElementById("wbTileStage");
  const wbTileCode = document.getElementById("wbTileCode");
  const wbTileFwLabel = document.getElementById("wbTileFrameworkLabel");

  function updateTileWorkbench() {
    if (!wbTileStage) return;
    const theme = wbTileTheme.value;
    const ratio = wbTileRatio.value;
    const align = wbTileAlign.value;
    const dot = wbTileDot.value;
    const title = (wbTileTitle.value || "PhilSys Digital National ID").replace(/</g, "&lt;");
    const cta = (wbTileCta.value || "Explore Service").replace(/</g, "&lt;");

    const tileClasses = ["bg-link-tile"];
    if (theme === "mist") tileClasses.push("bg-link-tile--mist");
    if (theme === "black") tileClasses.push("bg-link-tile--black");
    if (ratio !== "auto") tileClasses.push(`bg-link-tile--${ratio}`);
    if (align === "top") tileClasses.push("bg-link-tile--top");

    const dotMap = {
      blue: `<span class="bg-link-tile__dot" style="background:var(--bg-blue);"></span>`,
      red: `<span class="bg-link-tile__dot" style="background:var(--bg-red);"></span>`,
      yellow: `<span class="bg-link-tile__dot" style="background:var(--bg-yellow);"></span>`,
      none: ""
    };

    const rawHtml = `<a href="#service" class="${tileClasses.join(" ")}">
  <div class="bg-link-tile__header">
    <span class="bg-link-tile__kicker">${dotMap[dot]}Flagship Service</span>
  </div>
  <div class="bg-link-tile__content">
    <h3 class="bg-link-tile__title">${title}</h3>
    <p class="bg-link-tile__desc">Clean white and black card surface with 28px corners, zero gradients, and zero drop shadows.</p>
    <div class="bg-link-tile__footer">
      <span class="bg-link-tile__action-text">${cta}</span>
      <span class="bg-link-tile__arrow" aria-hidden="true">&rarr;</span>
    </div>
  </div>
</a>`;

    wbTileStage.style.background = theme === "mist" ? "#ffffff" : "#f5f5f7";
    wbTileStage.innerHTML = `<div style="max-width:440px;margin:0 auto;">${rawHtml}</div>`;
    wbTileFwLabel.textContent = currentFramework.toUpperCase();
    if (currentFramework === "react") {
      wbTileCode.textContent = rawHtml.replace(/class=/g, "className=");
    } else if (currentFramework === "vue") {
      wbTileCode.textContent = `<template>\n${rawHtml}\n</template>`;
    } else {
      wbTileCode.textContent = rawHtml;
    }
  }

  if (frameworkSelect) {
    frameworkSelect.addEventListener("change", () => {
      currentFramework = frameworkSelect.value;
      updateBtnWorkbench();
      updateCardWorkbench();
      updateTileWorkbench();
      showToast(`Code examples switched to ${currentFramework.toUpperCase()}`);
    });
  }

  if (wbTileTheme) {
    [wbTileTheme, wbTileRatio, wbTileAlign, wbTileDot].forEach((el) =>
      el.addEventListener("change", updateTileWorkbench)
    );
    [wbTileTitle, wbTileCta].forEach((el) => el.addEventListener("input", updateTileWorkbench));
    updateTileWorkbench();
  }

  // Service Tile Bookmark Toggle
  document.addEventListener("click", (e) => {
    const saveBtn = e.target.closest(".bg-service-tile__save");
    if (!saveBtn) return;
    const pressed = saveBtn.getAttribute("aria-pressed") === "true";
    saveBtn.setAttribute("aria-pressed", String(!pressed));
    const name = saveBtn.dataset.serviceName || "Service";
    showToast(!pressed ? `Saved ${name}` : `Removed ${name} from saved`);
  });

  if (wbBtnVariant) {
    [wbBtnVariant, wbBtnSize, wbBtnState].forEach((el) => el.addEventListener("change", updateBtnWorkbench));
    wbBtnLabel.addEventListener("input", updateBtnWorkbench);
    wbBtnSurface.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-surface]");
      if (!btn) return;
      wbBtnSurface.querySelectorAll("button").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      wbBtnStage.classList.remove("is-dark", "is-parchment");
      if (btn.dataset.surface === "dark") wbBtnStage.classList.add("is-dark");
      if (btn.dataset.surface === "parchment") wbBtnStage.classList.add("is-parchment");
    });
    updateBtnWorkbench();
  }

  if (wbCardTone) {
    wbCardTone.addEventListener("change", updateCardWorkbench);
    wbCardTitle.addEventListener("input", updateCardWorkbench);
    updateCardWorkbench();
  }

  // Accordion
  document.querySelectorAll(".bg-accordion__trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const expanded = trigger.getAttribute("aria-expanded") === "true";
      trigger.setAttribute("aria-expanded", String(!expanded));
      trigger.querySelector("span:last-child").textContent = expanded ? "+" : "−";
      const panel = trigger.nextElementSibling;
      if (panel) panel.hidden = expanded;
    });
  });

  // Token Export Switcher
  const tokenToggle = document.getElementById("tokenFormatToggle");
  const tokenCode = document.getElementById("tokenExportCode");
  const tokenLabel = document.getElementById("tokenFormatLabel");
  function renderTokens(fmt) {
    const data = TOKEN_SNIPPETS[fmt] || TOKEN_SNIPPETS.css;
    if (tokenLabel) tokenLabel.textContent = data.label;
    if (tokenCode) tokenCode.textContent = data.code;
  }
  if (tokenToggle) {
    tokenToggle.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-format]");
      if (!btn) return;
      tokenToggle.querySelectorAll("button").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderTokens(btn.dataset.format);
    });
    renderTokens("css");
  }

  // Copy Buttons
  document.addEventListener("click", (e) => {
    const copyBtn = e.target.closest("[data-copy-target]");
    if (!copyBtn) return;
    const target = document.getElementById(copyBtn.dataset.copyTarget);
    if (target) copyText(target.textContent, "Code copied to clipboard");
  });

  // Lucide Icons Library
  const LUCIDE_ICONS = [
    "home", "search", "user", "shield-check", "file-text", "calendar",
    "bell", "map-pin", "globe", "landmark", "id-card", "circle-check",
    "triangle-alert", "download", "upload", "lock", "mail", "phone",
    "settings", "columns-2", "layout-grid", "arrow-right", "chevron-down",
    "bookmark", "share-2", "printer", "circle-help", "info", "clock",
    "heart-handshake", "building-2", "folder"
  ];

  function refreshLucide() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons({ attrs: { "stroke-width": 1.75 } });
    }
  }

  function toPascalCase(str) {
    return str.split("-").map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join("");
  }

  const iconGrid = document.getElementById("iconLibraryGrid");
  const iconSearch = document.getElementById("iconSearchInput");
  function renderIcons(filter) {
    if (!iconGrid) return;
    const q = (filter || "").trim().toLowerCase();
    const list = LUCIDE_ICONS.filter((name) => name.includes(q));
    iconGrid.innerHTML = list
      .map((name) => `<button class="icon-tile" type="button" data-icon-name="${name}"><i data-lucide="${name}" width="22" height="22"></i><span>${name}</span></button>`)
      .join("");
    refreshLucide();
  }
  renderIcons("");
  if (iconSearch) iconSearch.addEventListener("input", () => renderIcons(iconSearch.value));
  if (iconGrid) {
    iconGrid.addEventListener("click", (e) => {
      const tile = e.target.closest("[data-icon-name]");
      if (!tile) return;
      const name = tile.dataset.iconName;
      const comp = toPascalCase(name);
      let snippet = `<i data-lucide="${name}"></i>`;
      if (currentFramework === "react") snippet = `<${comp} size={20} strokeWidth={1.75} />`;
      else if (currentFramework === "vue") snippet = `<${comp} :size="20" :stroke-width="1.75" />`;
      copyText(snippet, `Copied ${name} (${currentFramework.toUpperCase()})`);
    });
  }

  // Apple HIG Interactive Controls (Segmented, Chips, Slider, Sheet, Popover, Toast)
  const higSegmented = document.getElementById("higSegmented");
  if (higSegmented) {
    higSegmented.addEventListener("click", (e) => {
      const btn = e.target.closest(".bg-segmented__btn");
      if (!btn) return;
      higSegmented.querySelectorAll(".bg-segmented__btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
    });
  }

  const higChips = document.getElementById("higChips");
  if (higChips) {
    higChips.addEventListener("click", (e) => {
      const chip = e.target.closest(".bg-chip");
      if (chip) chip.classList.toggle("is-selected");
    });
  }

  const higSlider = document.getElementById("higSlider");
  const higSliderVal = document.getElementById("higSliderVal");
  if (higSlider && higSliderVal) {
    higSlider.addEventListener("input", () => {
      higSliderVal.textContent = higSlider.value + "%";
    });
  }

  const demoSheet = document.getElementById("demoSheet");
  const closeSheet = () => demoSheet && demoSheet.classList.remove("is-open");
  const openSheetBtn = document.getElementById("openSheetBtn");
  if (openSheetBtn) openSheetBtn.addEventListener("click", () => demoSheet.classList.add("is-open"));
  ["closeSheetBtn", "cancelSheetBtn"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", closeSheet);
  });
  const confirmSheetBtn = document.getElementById("confirmSheetBtn");
  if (confirmSheetBtn) {
    confirmSheetBtn.addEventListener("click", () => {
      closeSheet();
      showToast("PhilSys request submitted");
    });
  }
  if (demoSheet) {
    demoSheet.addEventListener("click", (e) => {
      if (e.target === demoSheet) closeSheet();
    });
  }

  const togglePopoverBtn = document.getElementById("togglePopoverBtn");
  const demoPopover = document.getElementById("demoPopover");
  if (togglePopoverBtn && demoPopover) {
    togglePopoverBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      demoPopover.classList.toggle("is-open");
    });
    document.addEventListener("click", () => demoPopover.classList.remove("is-open"));
  }

  const triggerToastBtn = document.getElementById("triggerToastBtn");
  if (triggerToastBtn) {
    triggerToastBtn.addEventListener("click", () => showToast("Saved to your BetterGov profile"));
  }

  // Libraries.dev Inspired AI & Motion UI Interactions
  const demoAiOrb = document.getElementById("demoAiOrb");
  const aiOrbStateBadge = document.getElementById("aiOrbStateBadge");
  const aiOrbControls = document.getElementById("aiOrbControls");
  if (aiOrbControls && demoAiOrb) {
    aiOrbControls.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-orb]");
      if (!btn) return;
      aiOrbControls.querySelectorAll("button").forEach((b) => b.classList.remove("is-selected"));
      btn.classList.add("is-selected");
      const mode = btn.dataset.orb;
      demoAiOrb.classList.remove("is-thinking", "is-listening");
      if (mode === "thinking") demoAiOrb.classList.add("is-thinking");
      if (mode === "listening") demoAiOrb.classList.add("is-listening");
      if (aiOrbStateBadge) aiOrbStateBadge.textContent = mode.charAt(0).toUpperCase() + mode.slice(1);
    });
  }

  const demoVoiceWave = document.getElementById("demoVoiceWave");
  const toggleVoiceBtn = document.getElementById("toggleVoiceBtn");
  if (toggleVoiceBtn && demoVoiceWave) {
    toggleVoiceBtn.addEventListener("click", () => {
      const active = demoVoiceWave.classList.toggle("is-active");
      toggleVoiceBtn.textContent = active ? "Pause Listening" : "Start Listening";
    });
  }

  const replayStreamBtn = document.getElementById("replayStreamBtn");
  const demoStreamText = document.getElementById("demoStreamText");
  let streamTimer = null;
  if (replayStreamBtn && demoStreamText) {
    const fullText = demoStreamText.textContent;
    replayStreamBtn.addEventListener("click", () => {
      clearInterval(streamTimer);
      const words = fullText.split(" ");
      let idx = 0;
      demoStreamText.textContent = "";
      streamTimer = setInterval(() => {
        demoStreamText.textContent += (idx === 0 ? "" : " ") + words[idx];
        idx++;
        if (idx >= words.length) clearInterval(streamTimer);
      }, 55);
    });
  }

  const initialRoute = (window.location.hash || "#overview").replace("#", "");
  navigate(initialRoute);
  refreshLucide();
})();
