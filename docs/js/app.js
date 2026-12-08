/* ==========================================================================
   BetterGov Philippines Design System — Interactive Portal & Workbench Engine
   ========================================================================== */

(function () {
  "use strict";

  // --------------------------------------------------------------------------
  // Data Definitions
  // --------------------------------------------------------------------------
  const PH_COLORS = [
    { name: "Sovereign Blue", hex: "#296ef1", token: "--bg-blue", role: "Primary civic action, institutional trust, featured offering panel", text: "#ffffff" },
    { name: "Valor Red", hex: "#f93b3e", token: "--bg-red", role: "Urgent advisories, emergency banners, destructive confirmations", text: "#ffffff" },
    { name: "Sun Gold", hex: "#f9cb11", token: "--bg-yellow", role: "Highlights, maintenance warnings, Philippine sun accent (pair with Deep Ink text)", text: "#000d10" },
    { name: "Parchment White", hex: "#f0ede7", token: "--bg-parchment", role: "Warm editorial secondary surface, official .gov.ph banner", text: "#000d10" },
    { name: "Obsidian Black", hex: "#100f13", token: "--bg-obsidian", role: "High-contrast reference ink and dark accent neutral", text: "#ffffff" }
  ];

  const NEUTRAL_COLORS = [
    { name: "Deep Ink", hex: "#000d10", token: "--color-deep-ink", role: "Primary text, filled CTAs, icon strokes, terminal footer", text: "#ffffff" },
    { name: "Pure White", hex: "#ffffff", token: "--color-pure-white", role: "Page canvas, standard cards, text on dark surfaces", text: "#000d10" },
    { name: "Cool Ash", hex: "#8e8e95", token: "--color-cool-ash", role: "Secondary body copy, muted helper labels, footer links", text: "#ffffff" },
    { name: "Pebble", hex: "#d5d3d4", token: "--color-pebble", role: "1px hairline borders and section dividers", text: "#000d10" },
    { name: "Midnight Hull", hex: "#0f0f1c", token: "--color-midnight-hull", role: "Full-bleed dark support & multilingual contrast bands", text: "#ffffff" },
    { name: "Charcoal Deck", hex: "#151623", token: "--color-charcoal-deck", role: "Elevated dark panels with subtle indigo cast", text: "#ffffff" }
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

  /* Hyer Editorial Monochrome & Surface Stack */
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

  // --------------------------------------------------------------------------
  // Toast Helper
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
  // Client-Side Router (Porsche DS v4 Navigation)
  // --------------------------------------------------------------------------
  const sections = document.querySelectorAll(".page-section");
  const navItems = document.querySelectorAll(".nav-item[data-route]");
  const sidebar = document.getElementById("sidebar");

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

  // Mobile Menu Toggle
  const menuToggle = document.getElementById("menuToggle");
  if (menuToggle) {
    menuToggle.addEventListener("click", () => sidebar.classList.toggle("is-open"));
  }

  // Sidebar Search Filter
  const navSearch = document.getElementById("navSearch");
  if (navSearch) {
    navSearch.addEventListener("input", () => {
      const q = navSearch.value.trim().toLowerCase();
      navItems.forEach((item) => {
        const match = item.textContent.toLowerCase().includes(q);
        item.style.display = match ? "flex" : "none";
      });
    });
  }

  // --------------------------------------------------------------------------
  // Render Swatches
  // --------------------------------------------------------------------------
  function renderSwatches(containerId, list) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = list
      .map(
        (c) => `
      <div class="swatch-card" data-copy-hex="${c.hex}" title="Click to copy ${c.hex}">
        <div class="swatch-card__color" style="background:${c.hex};color:${c.text};${c.hex === "#ffffff" ? "border-bottom:1px solid var(--color-pebble);" : ""}">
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

  // --------------------------------------------------------------------------
  // Render Typography Specimen + Live Tester
  // --------------------------------------------------------------------------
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

  // --------------------------------------------------------------------------
  // Render Spacing Scale
  // --------------------------------------------------------------------------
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
  // Interactive Button Workbench
  // --------------------------------------------------------------------------
  const wbBtnVariant = document.getElementById("wbBtnVariant");
  const wbBtnSize = document.getElementById("wbBtnSize");
  const wbBtnState = document.getElementById("wbBtnState");
  const wbBtnSurface = document.getElementById("wbBtnSurface");
  const wbBtnStage = document.getElementById("wbBtnStage");
  const wbBtnCode = document.getElementById("wbBtnCode");

  function updateBtnWorkbench() {
    if (!wbBtnStage) return;
    const v = wbBtnVariant.value;
    const s = wbBtnSize.value;
    const st = wbBtnState.value;
    const classes = ["bg-btn", `bg-btn--${v}`];
    if (s === "sm") classes.push("bg-btn--sm");
    const disabledAttr = st === "disabled" ? " disabled" : "";
    const labels = {
      ink: "Access eGov PH",
      blue: "Apply for PhilSys ID",
      red: "Report Emergency",
      yellow: "View Public Advisory",
      "ghost-dark": "Browse Agencies",
      "ghost-white": "View All Services"
    };
    const html = `<button class="${classes.join(" ")}"${disabledAttr}>${labels[v] || "Action"}</button>`;
    wbBtnStage.innerHTML = html;
    wbBtnCode.textContent = html;
  }

  if (wbBtnVariant) {
    [wbBtnVariant, wbBtnSize, wbBtnState].forEach((el) => el.addEventListener("change", updateBtnWorkbench));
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

  // --------------------------------------------------------------------------
  // Interactive Featured Card Workbench
  // --------------------------------------------------------------------------
  const wbCardTone = document.getElementById("wbCardTone");
  const wbCardStage = document.getElementById("wbCardStage");
  const wbCardCode = document.getElementById("wbCardCode");

  function updateCardWorkbench() {
    if (!wbCardStage) return;
    const tone = wbCardTone.value;
    const cls = tone === "blue" ? "bg-featured-card" : `bg-featured-card bg-featured-card--${tone}`;
    const btnCls = tone === "yellow" ? "bg-btn bg-btn--ink" : "bg-btn bg-btn--ghost-white";
    const html = `<div class="${cls}">
  <div class="bg-featured-card__eyebrow">Republic of the Philippines · Featured Service</div>
  <h3 class="bg-featured-card__title">Unified Citizen Portal.</h3>
  <p class="bg-featured-card__body">One verified identity for PhilSys, PSA civil registry, DFA passports, and local government permits — delivered in a single hard-edged architectural panel.</p>
  <button class="${btnCls}">Launch Service</button>
</div>`;
    wbCardStage.innerHTML = html;
    wbCardCode.textContent = html;
  }

  if (wbCardTone) {
    wbCardTone.addEventListener("change", updateCardWorkbench);
    updateCardWorkbench();
  }

  // --------------------------------------------------------------------------
  // Accordion Interaction
  // --------------------------------------------------------------------------
  document.querySelectorAll(".bg-accordion__trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const expanded = trigger.getAttribute("aria-expanded") === "true";
      trigger.setAttribute("aria-expanded", String(!expanded));
      trigger.querySelector("span:last-child").textContent = expanded ? "+" : "−";
      const panel = trigger.nextElementSibling;
      if (panel) panel.hidden = expanded;
    });
  });

  // --------------------------------------------------------------------------
  // Token Export Switcher
  // --------------------------------------------------------------------------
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

  // --------------------------------------------------------------------------
  // Copy Code Buttons
  // --------------------------------------------------------------------------
  document.addEventListener("click", (e) => {
    const copyBtn = e.target.closest("[data-copy-target]");
    if (!copyBtn) return;
    const target = document.getElementById(copyBtn.dataset.copyTarget);
    if (target) copyText(target.textContent, "Code copied to clipboard");
  });

  // Initial route from URL hash
  const initialRoute = (window.location.hash || "#overview").replace("#", "");
  navigate(initialRoute);
})();
