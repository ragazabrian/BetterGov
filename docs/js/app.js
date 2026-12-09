/* ==========================================================================
   BetterGov Philippines Design System: M3 Rail + Figma Auto Layout + UI Kit
   ========================================================================== */

(function () {
  "use strict";

  const SEARCH_INDEX = [
    { title: "Home", category: "Start", route: "overview", keywords: "home overview start hero" },
    { title: "Auto Layout in Code", category: "Foundations", route: "autolayout", keywords: "figma flex flexbox stack gap hug fill padding" },
    { title: "Styles (Color, Type, Spacing)", category: "Foundations", route: "styles", keywords: "color blue red yellow white black typography font spacing radius" },
    { title: "Components (Cards, Buttons, iOS Kit)", category: "Components", route: "components", keywords: "card tile button switch segmented chip modal list table alert" },
    { title: "Icons (Hugeicons Style)", category: "Foundations", route: "icons", keywords: "svg icon stroke hugeicons rounded" },
    { title: "Patterns & Gov Banner", category: "Patterns", route: "patterns", keywords: "banner accordion template gov.ph" },
    { title: "Design Tokens", category: "Engineering", route: "tokens", keywords: "css variables tailwind json export" },
    { title: "Do's & Don'ts", category: "Rules", route: "guidelines", keywords: "rules governance review checklist" }
  ];

  const PH_COLORS = [
    { name: "Philippine Blue", hex: "#296ef1", token: "--bg-blue", role: "Primary action pills, inline links, active indicators", text: "#ffffff" },
    { name: "Philippine Red", hex: "#f93b3e", token: "--bg-red", role: "Urgent alerts, errors, destructive confirmations", text: "#ffffff" },
    { name: "Philippine Yellow", hex: "#f9cb11", token: "--bg-yellow", role: "Advisories and highlights (pair with #1d1d1f text)", text: "#1d1d1f" },
    { name: "Parchment White", hex: "#f0ede7", token: "--bg-parchment", role: "Warm civic secondary neutral", text: "#1d1d1f" },
    { name: "Obsidian Black", hex: "#100f13", token: "--bg-obsidian", role: "High-contrast dark neutral", text: "#ffffff" }
  ];

  const NEUTRAL_COLORS = [
    { name: "Gallery White", hex: "#ffffff", token: "--color-gallery-white", role: "Primary page canvas and card surface", text: "#1d1d1f" },
    { name: "Studio Mist", hex: "#f5f5f7", token: "--color-studio-mist", role: "Alternate section backdrop behind white cards", text: "#1d1d1f" },
    { name: "Paper Frost", hex: "#fafafc", token: "--color-paper-frost", role: "Subtle navigation and utility surfaces", text: "#1d1d1f" },
    { name: "Hairline Silver", hex: "#d6d6d6", token: "--color-hairline-silver", role: "1px dividers and subtle separators", text: "#1d1d1f" },
    { name: "Apple Ink Black", hex: "#1d1d1f", token: "--color-ink", role: "Headlines, primary copy, dark cards, and footer", text: "#ffffff" },
    { name: "Slate", hex: "#707070", token: "--color-slate", role: "Secondary body copy and muted labels", text: "#ffffff" }
  ];

  const TYPE_SCALE = [
    { role: "hero", token: "--text-hero", size: "clamp(48px, 6vw, 80px)", specSize: "80px", lh: "1.05", tracking: "-1.2px", weight: 700 },
    { role: "heading-lg", token: "--text-heading-lg", size: "52px", specSize: "52px", lh: "1.05", tracking: "-0.52px", weight: 700 },
    { role: "heading", token: "--text-heading", size: "37px", specSize: "37px", lh: "1.08", tracking: "-0.37px", weight: 700 },
    { role: "heading-sm", token: "--text-heading-sm", size: "30px", specSize: "30px", lh: "1.10", tracking: "-0.2px", weight: 700 },
    { role: "subheading", token: "--text-subheading", size: "23px", specSize: "23px", lh: "1.15", tracking: "-0.23px", weight: 700 },
    { role: "body", token: "--text-body", size: "18px", specSize: "18px", lh: "1.61", tracking: "0px", weight: 400 },
    { role: "caption", token: "--text-caption", size: "14px", specSize: "14px", lh: "1.35", tracking: "0px", weight: 400 }
  ];

  const SPACING_SCALE = [4, 8, 12, 16, 20, 24, 28, 32, 40, 48, 64, 80];

  /* Hugeicons-style 24x24 rounded 1.5px stroke icons */
  const HUGE_ICONS = [
    { name: "Home", svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5.5 9.5V19a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V9.5"/></svg>` },
    { name: "Search", svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7.5"/><path d="M16.5 16.5L21 21"/></svg>` },
    { name: "User", svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>` },
    { name: "Shield", svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>` },
    { name: "Document", svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/></svg>` },
    { name: "Calendar", svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>` },
    { name: "Bell", svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 16v-5a6 6 0 1 0-12 0v5l-2 2h16l-2-2z"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>` },
    { name: "MapPin", svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-5.7 7-11a7 7 0 1 0-14 0c0 5.3 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>` },
    { name: "Globe", svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/></svg>` },
    { name: "Building", svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h6"/></svg>` },
    { name: "IDCard", svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="9" cy="12" r="2"/><path d="M14 10h4M14 14h3"/></svg>` },
    { name: "CheckCircle", svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/></svg>` },
    { name: "Alert", svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3L2.5 19.5a1.5 1.5 0 0 0 1.3 2.2h16.4a1.5 1.5 0 0 0 1.3-2.2L12 3z"/><path d="M12 10v4M12 17.5h.01"/></svg>` },
    { name: "Download", svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11"/><path d="M8 11l4 4 4-4"/><path d="M4 19h16"/></svg>` },
    { name: "Lock", svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="3"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>` },
    { name: "Mail", svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/></svg>` },
    { name: "Phone", svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 4h3l1.5 4-2 1.5a11 11 0 0 0 5.5 5.5l1.5-2 4 1.5v3a2 2 0 0 1-2 2A15 15 0 0 1 4.5 6a2 2 0 0 1 2-2z"/></svg>` },
    { name: "Settings", svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3h.1a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8v.1a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/></svg>` },
    { name: "AutoLayout", svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="7" height="16" rx="2.5"/><rect x="14" y="4" width="7" height="16" rx="2.5"/></svg>` },
    { name: "ArrowRight", svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg>` }
  ];

  const TOKEN_SNIPPETS = {
    css: {
      label: "tokens/tokens.css",
      code: `:root {
  /* Apple White & Black Gallery Surfaces */
  --color-gallery-white: #ffffff;
  --color-studio-mist: #f5f5f7;
  --color-paper-frost: #fafafc;
  --color-hairline-silver: #d6d6d6;
  --color-ink: #1d1d1f;
  --color-slate: #707070;

  /* Philippine Primary Accents */
  --bg-blue: #296ef1;
  --bg-red: #f93b3e;
  --bg-yellow: #f9cb11;

  /* Radii & Zero-Shadow Policy */
  --radius-cards: 28px;
  --radius-pill: 9999px;
  --shadow-none: none;
}`
    },
    tailwind: {
      label: "tokens/tailwind.css",
      code: `@theme {
  --color-gallery-white: #ffffff;
  --color-studio-mist: #f5f5f7;
  --color-ink: #1d1d1f;
  --color-slate: #707070;
  --color-bg-blue: #296ef1;
  --color-bg-red: #f93b3e;
  --color-bg-yellow: #f9cb11;
  --radius-cards: 28px;
  --radius-pill: 9999px;
}`
    },
    json: {
      label: "tokens/tokens.json",
      code: `{
  "surface": {
    "galleryWhite": { "$value": "#ffffff", "$type": "color" },
    "studioMist": { "$value": "#f5f5f7", "$type": "color" },
    "inkBlack": { "$value": "#1d1d1f", "$type": "color" }
  },
  "philippine": {
    "blue": { "$value": "#296ef1", "$type": "color" },
    "red": { "$value": "#f93b3e", "$type": "color" },
    "yellow": { "$value": "#f9cb11", "$type": "color" }
  },
  "radius": { "cards": "28px", "pill": "9999px" }
}`
    }
  };

  let currentFramework = "html";

  // Toast & Copy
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

  // Theme Toggle (M3 Rail Bottom)
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const html = document.documentElement;
      const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
      html.setAttribute("data-theme", next);
      showToast(`Switched to ${next} theme`);
    });
  }

  // Mobile Rail Toggle
  const m3Rail = document.getElementById("m3Rail");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", () => m3Rail.classList.toggle("is-open"));
  }

  // Router
  const sections = document.querySelectorAll(".page-section");
  const railItems = document.querySelectorAll(".m3-rail__item[data-route]");

  function navigate(route) {
    const target = document.getElementById("section-" + route);
    if (!target) return;
    sections.forEach((s) => s.classList.remove("is-active"));
    target.classList.add("is-active");
    railItems.forEach((btn) => btn.classList.toggle("is-active", btn.dataset.route === route));
    m3Rail.classList.remove("is-open");
    window.scrollTo({ top: 0, behavior: "instant" });
    if (window.location.hash !== "#" + route) history.replaceState(null, "", "#" + route);
  }

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-route]");
    if (trigger) {
      e.preventDefault();
      navigate(trigger.dataset.route);
    }
  });

  // Tabs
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

  // Segmented Control & Chips Interactive Demos
  document.querySelectorAll(".bg-segmented").forEach((seg) => {
    seg.addEventListener("click", (e) => {
      const btn = e.target.closest(".bg-segmented__btn");
      if (!btn) return;
      seg.querySelectorAll(".bg-segmented__btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
    });
  });

  const demoChips = document.getElementById("demoChips");
  if (demoChips) {
    demoChips.addEventListener("click", (e) => {
      const chip = e.target.closest(".bg-chip");
      if (chip) chip.classList.toggle("is-selected");
    });
  }

  // Sheet Modal
  const demoSheet = document.getElementById("demoSheet");
  const openSheetBtn = document.getElementById("openSheetBtn");
  const closeSheet = () => demoSheet && demoSheet.classList.remove("is-open");
  if (openSheetBtn) openSheetBtn.addEventListener("click", () => demoSheet.classList.add("is-open"));
  ["closeSheetBtn", "cancelSheetBtn"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", closeSheet);
  });
  const confirmSheetBtn = document.getElementById("confirmSheetBtn");
  if (confirmSheetBtn) {
    confirmSheetBtn.addEventListener("click", () => {
      closeSheet();
      showToast("Application submitted");
    });
  }
  if (demoSheet) {
    demoSheet.addEventListener("click", (e) => {
      if (e.target === demoSheet) closeSheet();
    });
  }

  // Command Search Modal (Cmd+K)
  const cmdModal = document.getElementById("cmdModal");
  const cmdInput = document.getElementById("cmdModalInput");
  const cmdList = document.getElementById("cmdModalList");
  const openSearchBtn = document.getElementById("openSearchBtn");

  function renderSearchResults(q) {
    const query = (q || "").trim().toLowerCase();
    const matches = SEARCH_INDEX.filter(
      (i) => i.title.toLowerCase().includes(query) || i.keywords.includes(query)
    );
    cmdList.innerHTML = matches.length
      ? matches.map((m) => `<button class="cmd-modal__item" type="button" data-search-route="${m.route}"><span>${m.title}</span><span class="cmd-modal__cat">${m.category}</span></button>`).join("")
      : `<div style="padding:16px;font-size:14px;color:var(--portal-muted);">No matching pages.</div>`;
  }

  function openSearch() {
    cmdModal.classList.add("is-open");
    cmdInput.value = "";
    renderSearchResults("");
    cmdInput.focus();
  }
  function closeSearch() { cmdModal.classList.remove("is-open"); }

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
  if (cmdInput) cmdInput.addEventListener("input", () => renderSearchResults(cmdInput.value));
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearch();
    } else if (e.key === "Escape") {
      closeSearch();
      closeSheet();
    }
  });

  // --------------------------------------------------------------------------
  // Figma Auto Layout Interactive Playground
  // --------------------------------------------------------------------------
  const alFrame = document.getElementById("alPreviewFrame");
  const alDir = document.getElementById("alDirection");
  const alGap = document.getElementById("alGap");
  const alPad = document.getElementById("alPadding");
  const alResize = document.getElementById("alResize");
  const alAlignGrid = document.getElementById("alAlignGrid");
  const alCodeOut = document.getElementById("alCodeOut");
  const alCodeLabel = document.getElementById("alCodeLabel");
  let alJustify = "center";
  let alAlign = "center";

  function updateAutoLayout() {
    if (!alFrame) return;
    const dir = alDir.value;
    const gap = alGap.value;
    const pad = alPad.value;
    const resize = alResize.value;

    alFrame.style.flexDirection = dir;
    alFrame.style.gap = gap + "px";
    alFrame.style.padding = pad + "px";
    alFrame.style.justifyContent = alJustify;
    alFrame.style.alignItems = alAlign;

    const childClass = resize === "fill" ? "bg-fill" : "bg-hug";
    const childStyle = resize === "fill"
      ? "flex:1 1 0%;min-width:0;padding:16px 20px;border-radius:16px;font-weight:700;font-size:14px;text-align:center;"
      : "padding:14px 20px;border-radius:16px;font-weight:700;font-size:14px;";

    alFrame.innerHTML = `
      <div class="${childClass}" style="${childStyle}background:#1d1d1f;color:#ffffff;">Item 1</div>
      <div class="${childClass}" style="${childStyle}background:#296ef1;color:#ffffff;">Item 2</div>
      <div class="${childClass}" style="${childStyle}background:#f5f5f7;color:#1d1d1f;">Item 3</div>
    `;

    const stackCls = dir === "row" ? "bg-hstack" : "bg-vstack";
    if (currentFramework === "tailwind") {
      const twDir = dir === "row" ? "flex-row" : "flex-col";
      const twChild = resize === "fill" ? "flex-1 min-w-0" : "w-fit";
      alCodeLabel.textContent = "TAILWIND V4";
      alCodeOut.textContent = `<div class="flex ${twDir} gap-[${gap}px] p-[${pad}px]" style="justify-content:${alJustify};align-items:${alAlign}">\n  <div class="${twChild}">Item 1</div>\n  <div class="${twChild}">Item 2</div>\n  <div class="${twChild}">Item 3</div>\n</div>`;
    } else {
      alCodeLabel.textContent = currentFramework.toUpperCase() + " (Auto Layout Flexbox)";
      const attr = currentFramework === "react" ? "className" : "class";
      alCodeOut.textContent = `<div ${attr}="${stackCls} bg-gap-${gap}" style="padding:${pad}px; justify-content:${alJustify}; align-items:${alAlign};">\n  <div ${attr}="${childClass}">Item 1</div>\n  <div ${attr}="${childClass}">Item 2</div>\n  <div ${attr}="${childClass}">Item 3</div>\n</div>`;
    }
  }

  if (alAlignGrid) {
    alAlignGrid.addEventListener("click", (e) => {
      const cell = e.target.closest(".figma-align-cell");
      if (!cell) return;
      alAlignGrid.querySelectorAll(".figma-align-cell").forEach((c) => c.classList.remove("is-active"));
      cell.classList.add("is-active");
      alJustify = cell.dataset.justify;
      alAlign = cell.dataset.align;
      updateAutoLayout();
    });
    [alDir, alGap, alPad, alResize].forEach((el) => el.addEventListener("change", updateAutoLayout));
    updateAutoLayout();
  }

  // --------------------------------------------------------------------------
  // Hugeicons-Style Library Grid
  // --------------------------------------------------------------------------
  const iconGrid = document.getElementById("iconLibraryGrid");
  const iconSearch = document.getElementById("iconSearchInput");
  function renderIcons(filter) {
    if (!iconGrid) return;
    const q = (filter || "").trim().toLowerCase();
    const list = HUGE_ICONS.filter((ic) => ic.name.toLowerCase().includes(q));
    iconGrid.innerHTML = list
      .map((ic) => `<button class="icon-tile" type="button" data-icon-name="${ic.name}">${ic.svg}<span>${ic.name}</span></button>`)
      .join("");
  }
  renderIcons("");
  if (iconSearch) iconSearch.addEventListener("input", () => renderIcons(iconSearch.value));
  if (iconGrid) {
    iconGrid.addEventListener("click", (e) => {
      const tile = e.target.closest("[data-icon-name]");
      if (!tile) return;
      const found = HUGE_ICONS.find((i) => i.name === tile.dataset.iconName);
      if (found) copyText(found.svg, `Copied ${found.name} SVG`);
    });
  }

  // Swatches, Type, Spacing
  function renderSwatches(id, list) {
    const el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = list
      .map(
        (c) => `<div class="swatch-card" data-copy-hex="${c.hex}">
          <div class="swatch-card__color" style="background:${c.hex};color:${c.text};">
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

  const typeList = document.getElementById("typeSpecimenList");
  const typeInput = document.getElementById("typeTesterInput");
  function renderType(txt) {
    if (!typeList) return;
    const s = (txt || "Republic of the Philippines.").replace(/</g, "&lt;");
    typeList.innerHTML = TYPE_SCALE.map(
      (t) => `<div class="type-row">
        <div><div class="type-meta__token">${t.token}</div><div class="type-meta__specs">${t.specSize} · wt ${t.weight} · lh ${t.lh}</div></div>
        <div class="type-sample" style="font-size:${t.size};font-weight:${t.weight};line-height:${t.lh};letter-spacing:${t.tracking};">${s}</div>
      </div>`
    ).join("");
  }
  renderType(typeInput ? typeInput.value : "");
  if (typeInput) typeInput.addEventListener("input", () => renderType(typeInput.value));

  const spacingList = document.getElementById("spacingScaleList");
  if (spacingList) {
    spacingList.innerHTML = SPACING_SCALE.map(
      (px) => `<div class="spacing-row"><code style="font-family:var(--font-mono);font-size:13px;color:var(--bg-blue);">--spacing-${px}</code><span style="font-size:14px;font-weight:700;">${px}px</span><div><div class="spacing-bar" style="width:${Math.min(px * 4, 340)}px;"></div></div></div>`
    ).join("");
  }

  // Card Configurator
  const wbTileTheme = document.getElementById("wbTileTheme");
  const wbTileDot = document.getElementById("wbTileDot");
  const wbTileTitle = document.getElementById("wbTileTitle");
  const wbTileCta = document.getElementById("wbTileCta");
  const wbTileStage = document.getElementById("wbTileStage");
  const wbTileCode = document.getElementById("wbTileCode");
  const wbTileFwLabel = document.getElementById("wbTileFrameworkLabel");

  function updateTileWorkbench() {
    if (!wbTileStage) return;
    const theme = wbTileTheme.value;
    const dot = wbTileDot.value;
    const title = (wbTileTitle.value || "PhilSys Digital National ID").replace(/</g, "&lt;");
    const cta = (wbTileCta.value || "Explore Service").replace(/</g, "&lt;");

    const cls = ["bg-link-tile"];
    if (theme === "mist") cls.push("bg-link-tile--mist");
    if (theme === "black") cls.push("bg-link-tile--black");

    const dotMap = {
      blue: `<span class="bg-link-tile__dot" style="background:var(--bg-blue);"></span>`,
      red: `<span class="bg-link-tile__dot" style="background:var(--bg-red);"></span>`,
      yellow: `<span class="bg-link-tile__dot" style="background:var(--bg-yellow);"></span>`,
      none: ""
    };

    const raw = `<a href="#service" class="${cls.join(" ")}">
  <div class="bg-link-tile__header">
    <span class="bg-link-tile__kicker">${dotMap[dot]}Flagship Service</span>
  </div>
  <div class="bg-link-tile__content">
    <h3 class="bg-link-tile__title">${title}</h3>
    <p class="bg-link-tile__desc">Clean white and black card surface with 28px corners, zero hover stroke, and zero drop shadow.</p>
    <div class="bg-link-tile__footer">
      <span class="bg-link-tile__action-text">${cta}</span>
      <span class="bg-link-tile__arrow" aria-hidden="true">&rarr;</span>
    </div>
  </div>
</a>`;
    wbTileStage.style.background = theme === "mist" ? "#ffffff" : "#f5f5f7";
    wbTileStage.innerHTML = `<div style="max-width:420px;margin:0 auto;">${raw}</div>`;
    wbTileFwLabel.textContent = currentFramework.toUpperCase();
    wbTileCode.textContent = currentFramework === "react" ? raw.replace(/class=/g, "className=") : raw;
  }

  // Button Configurator
  const wbBtnVariant = document.getElementById("wbBtnVariant");
  const wbBtnSize = document.getElementById("wbBtnSize");
  const wbBtnState = document.getElementById("wbBtnState");
  const wbBtnLabel = document.getElementById("wbBtnLabel");
  const wbBtnSurface = document.getElementById("wbBtnSurface");
  const wbBtnStage = document.getElementById("wbBtnStage");
  const wbBtnCode = document.getElementById("wbBtnCode");
  const wbBtnFwLabel = document.getElementById("wbBtnFrameworkLabel");

  function updateBtnWorkbench() {
    if (!wbBtnStage) return;
    const v = wbBtnVariant.value;
    const s = wbBtnSize.value;
    const disabled = wbBtnState.value === "disabled";
    const label = (wbBtnLabel.value || "Action").replace(/</g, "&lt;");
    const cls = ["bg-btn", `bg-btn--${v}`, s === "sm" ? "bg-btn--sm" : ""].filter(Boolean).join(" ");
    wbBtnStage.innerHTML = `<button class="${cls}"${disabled ? " disabled" : ""}>${label}</button>`;
    wbBtnFwLabel.textContent = currentFramework.toUpperCase();
    const attr = currentFramework === "react" ? "className" : "class";
    wbBtnCode.textContent = `<button ${attr}="${cls}"${disabled ? " disabled" : ""}>${label}</button>`;
  }

  const frameworkSelect = document.getElementById("frameworkSelect");
  if (frameworkSelect) {
    frameworkSelect.addEventListener("change", () => {
      currentFramework = frameworkSelect.value;
      updateBtnWorkbench();
      updateTileWorkbench();
      updateAutoLayout();
      showToast(`Code switched to ${currentFramework.toUpperCase()}`);
    });
  }

  if (wbTileTheme) {
    [wbTileTheme, wbTileDot].forEach((el) => el.addEventListener("change", updateTileWorkbench));
    [wbTileTitle, wbTileCta].forEach((el) => el.addEventListener("input", updateTileWorkbench));
    updateTileWorkbench();
  }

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

  // Service Card Save Toggle
  document.addEventListener("click", (e) => {
    const saveBtn = e.target.closest(".bg-service-tile__save");
    if (!saveBtn) return;
    const pressed = saveBtn.getAttribute("aria-pressed") === "true";
    saveBtn.setAttribute("aria-pressed", String(!pressed));
    showToast(!pressed ? `Saved ${saveBtn.dataset.serviceName}` : `Removed ${saveBtn.dataset.serviceName}`);
  });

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
    const d = TOKEN_SNIPPETS[fmt] || TOKEN_SNIPPETS.css;
    if (tokenLabel) tokenLabel.textContent = d.label;
    if (tokenCode) tokenCode.textContent = d.code;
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

  const initialRoute = (window.location.hash || "#overview").replace("#", "");
  navigate(initialRoute);
})();
