/* BetterGov.PH Design System · Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved. */
/* ==========================================================================
   BetterGov Philippines Design System: BetterGov.PH Interactive Portal Engine
   ========================================================================== */

(function () {
  "use strict";

  const SEARCH_INDEX = [
    { title: "Get Started", category: "Start", route: "overview", keywords: "get started overview designers developers pm civic cards" },
    { title: "Guides Library", category: "Start", route: "start-guides", keywords: "guides library playbooks figma ai context prompts handoff foundations" },
    { title: "AI-Ready Roadmap", category: "Start", route: "start-roadmap", keywords: "ai ready roadmap assessment maturity profile priorities checkpoints" },
    { title: "Design System Goals", category: "Start", route: "start-goals", keywords: "goals record problem evidence outcomes audience constraints non-goals workshop" },
    { title: "Borders & Radii", category: "Foundations", route: "found-border-radius", keywords: "border width hairline stroke radius corner nested concentric focus ring" },
    { title: "AI Context & MCP", category: "Developing", route: "dev-ai-context", keywords: "ai context mcp figma variables tokens handoff prompt guardrail" },
    { title: "Design Agents & Skills", category: "Developing", route: "dev-agents", keywords: "design agents skills template tests precedence automation review" },
    { title: "Color", category: "Styles", route: "colors", keywords: "blue red yellow white black philippine palette hex" },
    { title: "Typography", category: "Styles", route: "typography", keywords: "font scale helvetica heading body" },
    { title: "Spacing & Radius", category: "Foundations", route: "spacing", keywords: "grid 4px pill 1000px 0px layout" },
    { title: "Materials & Surfaces", category: "Foundations", route: "materials", keywords: "glass vibrancy blur translucent surface glass blur" },
    { title: "Accessibility", category: "Foundations", route: "accessibility", keywords: "wcag contrast voiceover dynamic type touch target" },
    { title: "Icons", category: "Foundations", route: "icons", keywords: "icon lucide svg stroke" },
    { title: "UX Writing & Content", category: "Foundations", route: "found-writing", keywords: "ux writing handbook content voice tone plain language microcopy" },
    { title: "Primitives & Semantics", category: "Foundations", route: "found-token-arch", keywords: "token architecture primitives semantic component layers modes dark light" },
    { title: "Elevation & Planes", category: "Foundations", route: "found-elevation", keywords: "elevation planes z-index shadow surface hairline level" },
    { title: "Motion & Density", category: "Foundations", route: "found-motion-density", keywords: "motion easing duration density compact comfortable spacing" },
    { title: "Navigation Bars & Rails", category: "Components", route: "comp-nav-bars", keywords: "navigation rail segmented control breadcrumb pagination tab bar" },
    { title: "Date, Time & Pickers", category: "Components", route: "comp-pickers", keywords: "date picker time slot appointment pht calendar" },
    { title: "Badges, Avatars & Progress", category: "Components", route: "comp-status", keywords: "badge avatar stack progress bar status pill indicator" },
    { title: "AttentionBox & Tooltips", category: "Components", route: "comp-attention", keywords: "attentionbox alert callout tooltip editable heading chip" },
    { title: "Tables & Batch Toolbars", category: "Components", route: "comp-batch-table", keywords: "table checkbox multi-select batch toolbar bulk actions" },
    { title: "Menus, Context & Popovers", category: "Components", route: "comp-menus", keywords: "context menu popover liquid glass translucent shortcut destructive" },
    { title: "Widgets & Live Activities", category: "Components", route: "comp-system-exp", keywords: "widget live activity queue pagasa bsp holiday system experience" },
    { title: "Design Kits & Resources", category: "Developing", route: "dev-resources", keywords: "design kit resources downloads tokens sprite svg release package" },
    { title: "API, Auth & Webhooks", category: "Developing", route: "dev-api-auth", keywords: "api oauth philsys jwt webhook signing secret rest" },
    { title: "Storage, Security & Testing", category: "Developing", route: "dev-security-test", keywords: "storage security privacy ra 10173 playwright testing audit" },
    { title: "Multi-Step Wizards", category: "Patterns", route: "pat-wizards", keywords: "wizard stepper onboarding multi-step booking flow" },
    { title: "Empty, Error & Offline", category: "Patterns", route: "pat-empty-states", keywords: "empty state error recovery offline rural bandwidth" },
    { title: "Pointer, Focus & Shortcuts", category: "Inputs", route: "inputs-keyboard", keywords: "keyboard shortcut focus ring tab accessibility" },
    { title: "PH Masks & Validation", category: "Inputs", route: "inputs-validation", keywords: "mask validation philippine mobile +63 bir tin philsys psn" },
    { title: "Gestures & Touch Targets", category: "Inputs", route: "inputs-gestures", keywords: "touch target 48px 44px mobile gesture ergonomics" },
    { title: "Interaction States", category: "Foundations", route: "found-states", keywords: "states default hover focus active disabled error loading matrix" },
    { title: "Data Visualization", category: "Foundations", route: "found-dataviz", keywords: "data visualization charts colors categorical budget bar telemetry" },
    { title: "Localization (8 PH)", category: "Foundations", route: "found-i18n", keywords: "internationalization localization i18n philippine languages expansion pst php" },
    { title: "Component Anatomy", category: "Developing", route: "dev-anatomy", keywords: "component anatomy specs redline slots properties api accessibility" },
    { title: "Component Status", category: "Developing", route: "dev-status", keywords: "component status lifecycle readiness matrix stable beta flutter web" },
    { title: "Governance & Metrics", category: "Developing", route: "dev-governance", keywords: "governance metrics adoption health contribution lifecycle pr readiness" },
    { title: "Buttons & Actions", category: "Components", route: "comp-buttons", keywords: "pill cta icon button configurator" },
    { title: "Cards & Tiles", category: "Components", route: "comp-cards", keywords: "card tile link-tile service-tile featured panel hero highlight" },
    { title: "Accessible Primitives", category: "Components", route: "comp-primitives", keywords: "radix primitives headless aria dropdown menu tooltip radio avatar" },
    { title: "Selection & Controls", category: "Components", route: "comp-controls", keywords: "segmented switch toggle slider chip inset list mobile controls" },
    { title: "Sheets & Overlays", category: "Components", route: "comp-overlays", keywords: "modal sheet drawer popover toast dialog alert" },
    { title: "AI & Conversational UI", category: "Components", route: "comp-ai", keywords: "ai orb voice wave beam stream chat animation" },
    { title: "Adaptive Effects", category: "Components", route: "comp-effects", keywords: "border beam voice glow mood recognition adaptive ui" },
    { title: "Motion Vault", category: "Components", route: "comp-motion-vault", keywords: "motion vault animation split text odometer phantom cursor trail particle galaxy stacking cards orbit carousel block transition tunnel loader 3d flip card" },
    { title: "Civic Portal Kit", category: "Components", route: "comp-civic", keywords: "bettergov.ph pst clock weather forex hotlines 911 8888 services directory budget transparency" },
    { title: "Data Display & Workspace", category: "Components", route: "comp-catalog", keywords: "kpi metric tag input star rating csat radial progress timeline avatar stack privacy ra 10173 attentionbox editableheading tipseen counter colorpicker" },
    { title: "Enterprise & Civic Flows", category: "Patterns", route: "pat-enterprise", keywords: "sortable table fee calculator checkout onboarding checklist helpful feedback" },
    { title: "Forms, Alerts & Table", category: "Components", route: "comp-forms", keywords: "input select error alert badge table" },
    { title: "Navigation & Search", category: "Patterns", route: "pat-nav", keywords: "breadcrumbs sidebar search cmd+k pagination" },
    { title: "Forms, Auth & Upload", category: "Patterns", route: "pat-flows", keywords: "wizard stepper otp login upload dropzone notification inbox" },
    { title: "Editorial & Community", category: "Patterns", route: "pat-editorial", keywords: "editorial community dark carbon warm clay zig-zag floating pill flood navigation" },
    { title: "Loading & Feedback", category: "Patterns", route: "pat-feedback", keywords: "skeleton progress bar spinner loading" },
    { title: "Civic Page Templates", category: "Patterns", route: "patterns", keywords: "gov banner accordion multilingual footer" },
    { title: "Touch, Keyboard & Voice", category: "Inputs", route: "inputs", keywords: "touch keyboard voice dictation inputmode" },
    { title: "Developer Guide", category: "Developing", route: "dev-guide", keywords: "developer implementation guide setup install react vue angular tailwind dark mode checklist" },
    { title: "Design Tokens", category: "Developing", route: "tokens", keywords: "css variables tailwind json export" },
    { title: "Layout, Text & A11y", category: "Developing", route: "dev-layout-text", keywords: "box flex heading textwithhighlight themeprovider clickable hiddentext sr-only" }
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

  const TYPE_SCALES = {
    desktop: [
      { role: "H1", token: "--text-h1", specSize: "64px", lh: "1.04", tracking: "-0.03em", weight: 600 },
      { role: "H2", token: "--text-h2", specSize: "48px", lh: "1.06", tracking: "-0.025em", weight: 600 },
      { role: "H3", token: "--text-h3", specSize: "36px", lh: "1.12", tracking: "-0.02em", weight: 600 },
      { role: "H4", token: "--text-h4", specSize: "28px", lh: "1.15", tracking: "-0.015em", weight: 600 },
      { role: "H5", token: "--text-h5", specSize: "22px", lh: "1.22", tracking: "-0.01em", weight: 500 },
      { role: "H6", token: "--text-h6", specSize: "18px", lh: "1.28", tracking: "0px", weight: 500 },
      { role: "P1", token: "--text-p1", specSize: "20px", lh: "1.55", tracking: "0px", weight: 400 },
      { role: "P2", token: "--text-p2", specSize: "18px", lh: "1.60", tracking: "0px", weight: 400 },
      { role: "P3", token: "--text-p3", specSize: "16px", lh: "1.55", tracking: "0px", weight: 400 },
      { role: "P4", token: "--text-p4", specSize: "15px", lh: "1.50", tracking: "0px", weight: 400 },
      { role: "P5", token: "--text-p5", specSize: "14px", lh: "1.45", tracking: "0px", weight: 400 },
      { role: "P6", token: "--text-p6", specSize: "12px", lh: "1.35", tracking: "0px", weight: 400 }
    ],
    tablet: [
      { role: "H1", token: "--text-h1", specSize: "48px", lh: "1.06", tracking: "-0.025em", weight: 600 },
      { role: "H2", token: "--text-h2", specSize: "38px", lh: "1.08", tracking: "-0.02em", weight: 600 },
      { role: "H3", token: "--text-h3", specSize: "30px", lh: "1.14", tracking: "-0.015em", weight: 600 },
      { role: "H4", token: "--text-h4", specSize: "24px", lh: "1.18", tracking: "-0.01em", weight: 600 },
      { role: "H5", token: "--text-h5", specSize: "20px", lh: "1.24", tracking: "-0.005em", weight: 500 },
      { role: "H6", token: "--text-h6", specSize: "17px", lh: "1.30", tracking: "0px", weight: 500 },
      { role: "P1", token: "--text-p1", specSize: "18px", lh: "1.55", tracking: "0px", weight: 400 },
      { role: "P2", token: "--text-p2", specSize: "17px", lh: "1.58", tracking: "0px", weight: 400 },
      { role: "P3", token: "--text-p3", specSize: "16px", lh: "1.55", tracking: "0px", weight: 400 },
      { role: "P4", token: "--text-p4", specSize: "15px", lh: "1.50", tracking: "0px", weight: 400 },
      { role: "P5", token: "--text-p5", specSize: "14px", lh: "1.45", tracking: "0px", weight: 400 },
      { role: "P6", token: "--text-p6", specSize: "12px", lh: "1.35", tracking: "0px", weight: 400 }
    ],
    mobile: [
      { role: "H1", token: "--text-h1", specSize: "36px", lh: "1.08", tracking: "-0.02em", weight: 600 },
      { role: "H2", token: "--text-h2", specSize: "30px", lh: "1.10", tracking: "-0.015em", weight: 600 },
      { role: "H3", token: "--text-h3", specSize: "24px", lh: "1.16", tracking: "-0.01em", weight: 600 },
      { role: "H4", token: "--text-h4", specSize: "20px", lh: "1.20", tracking: "-0.005em", weight: 600 },
      { role: "H5", token: "--text-h5", specSize: "18px", lh: "1.25", tracking: "0px", weight: 500 },
      { role: "H6", token: "--text-h6", specSize: "16px", lh: "1.30", tracking: "0px", weight: 500 },
      { role: "P1", token: "--text-p1", specSize: "17px", lh: "1.52", tracking: "0px", weight: 400 },
      { role: "P2", token: "--text-p2", specSize: "16px", lh: "1.55", tracking: "0px", weight: 400 },
      { role: "P3", token: "--text-p3", specSize: "15px", lh: "1.52", tracking: "0px", weight: 400 },
      { role: "P4", token: "--text-p4", specSize: "14px", lh: "1.48", tracking: "0px", weight: 400 },
      { role: "P5", token: "--text-p5", specSize: "13px", lh: "1.45", tracking: "0px", weight: 400 },
      { role: "P6", token: "--text-p6", specSize: "12px", lh: "1.35", tracking: "0px", weight: 400 }
    ]
  };

  const SPACING_SCALE = [11, 13, 15, 16, 17, 21, 22, 23, 31, 34, 38, 52, 53, 59, 68, 80, 119];

  const TOKEN_SNIPPETS = {
    css: {
      label: "tokens/tokens.css (Primitives + 12-Step Scales)",
      code: `:root {
  /* Neutral 12-Step Scale */
  --gray-1: #ffffff; --gray-3: #f5f5f7; --gray-6: #d6d6d6; --gray-10: #707070; --gray-12: #1d1d1f;

  /* Philippine Blue 12-Step Scale */
  --blue-2: #f4f8ff; --blue-3: #e8f0fe; --blue-9: #296ef1; --blue-10: #1d5bd6; --blue-11: #1648b3;

  /* Philippine Red & Yellow Anchors */
  --red-2: #fff6f6; --red-9: #f93b3e; --red-11: #b81d20;
  --yellow-2: #fffbeb; --yellow-9: #f9cb11; --yellow-12: #423100;

  /* Typography H1-H6 & P1-P6 (No Bold 700) */
  --text-h1: 64px; --text-h2: 48px; --text-h3: 36px;
  --text-p1: 20px; --text-p2: 18px; --text-p3: 16px;
  --radius-cards: 28px;
  --radius-pill: 9999px;
}`
    },
    semantic: {
      label: "tokens/semantic.css (Auto Light & Dark)",
      code: `:root {
  --sem-bg-canvas: var(--gray-1);
  --sem-bg-surface: var(--gray-3);
  --sem-bg-surface-hover: var(--gray-4);
  --sem-text-primary: var(--gray-12);
  --sem-text-secondary: var(--gray-10);
  --sem-action-primary: var(--blue-9);
  --sem-action-primary-hover: var(--blue-10);
  --sem-status-info-fg: var(--blue-11);
  --sem-status-warning-fg: var(--yellow-12);
  --sem-status-danger-fg: var(--red-11);
}

[data-theme="dark"] {
  --sem-bg-canvas: #000000;
  --sem-bg-surface: #1d1d1f;
  --sem-bg-surface-hover: #2c2c2e;
  --sem-text-primary: #ffffff;
  --sem-text-secondary: #a1a1a6;
}`
    },
    tailwind: {
      label: "tokens/tailwind.css (@theme)",
      code: `@theme {
  --color-canvas: var(--sem-bg-canvas);
  --color-surface: var(--sem-bg-surface);
  --color-ink: var(--sem-text-primary);
  --color-muted: var(--sem-text-secondary);
  --color-ph-blue: #296ef1;
  --color-ph-red: #f93b3e;
  --color-ph-yellow: #f9cb11;
  --radius-card: 28px;
  --radius-pill: 9999px;
}`
    },
    json: {
      label: "tokens/tokens.json (W3C Design Tokens)",
      code: `{
  "color": {
    "semantic": {
      "bgCanvas": { "$value": "{color.gray.1}", "$type": "color" },
      "bgSurface": { "$value": "{color.gray.3}", "$type": "color" },
      "textPrimary": { "$value": "{color.gray.12}", "$type": "color" },
      "actionPrimary": { "$value": "{color.blue.9}", "$type": "color" }
    },
    "scale": {
      "blue9": { "$value": "#296ef1", "$type": "color" },
      "red9": { "$value": "#f93b3e", "$type": "color" },
      "yellow9": { "$value": "#f9cb11", "$type": "color" }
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
  function showToast(msg, opts) {
    const o = opts || {};
    toastEl.innerHTML = "";
    if (o.variant === "success") {
      const dot = document.createElement("span");
      dot.className = "toast__dot";
      dot.setAttribute("aria-hidden", "true");
      toastEl.appendChild(dot);
    }
    const textNode = document.createElement("span");
    textNode.textContent = msg;
    toastEl.appendChild(textNode);
    if (o.actionLabel && typeof o.onAction === "function") {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "toast__undo-btn";
      btn.textContent = o.actionLabel;
      btn.addEventListener("click", () => {
        clearTimeout(toastTimer);
        o.onAction();
      });
      toastEl.appendChild(btn);
    }
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), o.duration || 2600);
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(label || "Copied to clipboard"));
    } else {
      showToast(label || "Copied");
    }
  }

  // --------------------------------------------------------------------------
  // Global Theme Switcher (Persistent Light / Dark Mode via localStorage)
  // --------------------------------------------------------------------------
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const themeToggleLabel = document.getElementById("themeToggleLabel");
  function syncThemeLabel() {
    const curr = document.documentElement.getAttribute("data-theme") || "light";
    if (themeToggleLabel) themeToggleLabel.textContent = curr === "dark" ? "Light" : "Dark";
  }
  syncThemeLabel();
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const html = document.documentElement;
      const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
      html.setAttribute("data-theme", next);
      try { localStorage.setItem("bettergov_theme", next); } catch (e) { }
      syncThemeLabel();
      if (typeof updateTileWorkbench === "function") updateTileWorkbench();
      if (typeof updateBtnWorkbench === "function") updateBtnWorkbench();
    });
  }

  // --------------------------------------------------------------------------
  // Collapsible Sidebar & Sidebar Accordions
  // --------------------------------------------------------------------------
  const sidebar = document.getElementById("sidebar");
  const sidebarToggle = document.getElementById("sidebarToggle");
  const sidebarBackdrop = document.getElementById("sidebarBackdrop");
  const mobileMenuTabBtn = document.getElementById("mobileMenuTabBtn");

  function setDrawerOpen(open) {
    if (!sidebar) return;
    sidebar.classList.toggle("is-open", open);
    if (sidebarBackdrop) sidebarBackdrop.classList.toggle("is-open", open);
    if (mobileMenuTabBtn) mobileMenuTabBtn.classList.toggle("is-active", open);
  }

  if (sidebarToggle) {
    sidebarToggle.addEventListener("click", () => {
      if (window.innerWidth <= 1024) {
        setDrawerOpen(!sidebar.classList.contains("is-open"));
      } else {
        document.body.classList.toggle("sidebar-collapsed");
      }
    });
  }
  if (sidebarBackdrop) {
    sidebarBackdrop.addEventListener("click", () => setDrawerOpen(false));
  }
  if (mobileMenuTabBtn) {
    mobileMenuTabBtn.addEventListener("click", () => setDrawerOpen(!sidebar.classList.contains("is-open")));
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
    let target = document.getElementById("section-" + route);
    if (!target || target.hidden) {
      route = "overview";
      target = document.getElementById("section-overview");
    }
    if (!target) return;
    sections.forEach((s) => s.classList.remove("is-active"));
    target.classList.add("is-active");
    document.body.classList.toggle("is-welcome-page", route === "welcome");
    navItems.forEach((btn) => btn.classList.toggle("is-active", btn.dataset.route === route));
    const mobBtns = document.querySelectorAll(".mobile-bottom-nav__btn[data-route]");
    mobBtns.forEach((b) => {
      const r = b.dataset.route;
      const match =
        r === route ||
        (r === "overview" && ["welcome", "overview", "guidelines"].includes(route)) ||
        (r === "colors" && ["colors", "typography", "spacing", "materials", "accessibility", "icons"].includes(route)) ||
        (r === "comp-buttons" && route.startsWith("comp-")) ||
        (r === "pat-nav" && (route.startsWith("pat-") || route === "patterns"));
      b.classList.toggle("is-active", match);
    });
    setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
    if (typeof syncOverviewScrollCue === "function") {
      syncOverviewScrollCue();
    }
    if (typeof triggerSectionReveals === "function") {
      triggerSectionReveals(target);
    }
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
  // Component Documentation Tabs (Configurator | Usage | Props | Accessibility)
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
  // Global Command Search Modal (Cmd+K)
  // --------------------------------------------------------------------------
  const cmdModal = document.getElementById("cmdModal");
  const cmdInput = document.getElementById("cmdModalInput");
  const cmdList = document.getElementById("cmdModalList");
  const openSearchBtn = document.getElementById("openSearchBtn");
  const closeSearchBtn = document.getElementById("closeSearchBtn");
  let cmdSelectedIdx = 0;

  function syncSelectedSearchItem() {
    if (!cmdList) return;
    const items = cmdList.querySelectorAll(".cmd-modal__item");
    items.forEach((el, i) => {
      const active = i === cmdSelectedIdx;
      el.classList.toggle("is-selected", active);
      el.setAttribute("aria-selected", String(active));
      if (active) el.scrollIntoView({ block: "nearest" });
    });
  }

  function renderSearchResults(q) {
    const query = (q || "").trim().toLowerCase();
    const matches = SEARCH_INDEX.filter(
      (item) =>
        item.title.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.keywords.includes(query)
    );
    cmdSelectedIdx = 0;
    cmdList.innerHTML = matches.length
      ? matches
        .map(
          (m, idx) =>
            `<button class="cmd-modal__item${idx === 0 ? " is-selected" : ""}" type="button" role="option" aria-selected="${idx === 0}" data-search-route="${m.route}"><span>${m.title}</span><span class="cmd-modal__cat">${m.category}</span></button>`
        )
        .join("")
      : `<div style="padding:20px 16px;font-size:14px;color:var(--portal-muted);text-align:center;">No matching documentation pages.</div>`;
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
  if (closeSearchBtn) closeSearchBtn.addEventListener("click", closeSearch);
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
    cmdInput.addEventListener("keydown", (e) => {
      const items = cmdList ? cmdList.querySelectorAll(".cmd-modal__item") : [];
      if (!items.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        cmdSelectedIdx = (cmdSelectedIdx + 1) % items.length;
        syncSelectedSearchItem();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        cmdSelectedIdx = (cmdSelectedIdx - 1 + items.length) % items.length;
        syncSelectedSearchItem();
      } else if (e.key === "Enter") {
        e.preventDefault();
        const chosen = items[cmdSelectedIdx];
        if (chosen) {
          navigate(chosen.dataset.searchRoute);
          closeSearch();
        }
      }
    });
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
          <span style="font-family:var(--font-mono);font-size:13px;font-weight:500;">${c.hex}</span>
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

  // Render 12-Step Functional Color Scales (Click any step to copy hex)
  const RADIX_RAMPS = [
    { name: "Gray", steps: ["#ffffff", "#fafafc", "#f5f5f7", "#ebebef", "#e1e1e6", "#d6d6d6", "#c7c7cc", "#aeaeb2", "#86868b", "#707070", "#48484a", "#1d1d1f"], darkFrom: 8 },
    { name: "PH Blue", steps: ["#fbfdff", "#f4f8ff", "#e8f0fe", "#d7e5fd", "#c1d6fc", "#a4c3fa", "#7fa9f7", "#538af4", "#296ef1", "#1d5bd6", "#1648b3", "#0d2a6b"], darkFrom: 7 },
    { name: "PH Red", steps: ["#fffcfc", "#fff6f6", "#ffebeb", "#ffd9da", "#ffc4c5", "#ffaaac", "#fe8a8c", "#fc6467", "#f93b3e", "#e0282b", "#b81d20", "#5c0d0f"], darkFrom: 7 },
    { name: "PH Yellow", steps: ["#fffef7", "#fffbeb", "#fff5cc", "#ffeca3", "#ffe175", "#fdd447", "#f9cb11", "#e3b706", "#f9cb11", "#d4a300", "#8c6900", "#423100"], darkFrom: 10 }
  ];

  const radixEl = document.getElementById("radixRamps");
  if (radixEl) {
    const groupHeader = `<div class="radix-ramp radix-group-header" aria-hidden="true">
      <div></div>
      <div class="radix-group-cell" style="grid-column:span 2;">Backgrounds</div>
      <div class="radix-group-cell" style="grid-column:span 3;">Interactive</div>
      <div class="radix-group-cell" style="grid-column:span 3;">Borders</div>
      <div class="radix-group-cell" style="grid-column:span 2;">Solid</div>
      <div class="radix-group-cell" style="grid-column:span 2;">Text</div>
    </div>`;
    const numHeader = `<div class="radix-ramp radix-num-header" aria-hidden="true">
      <div></div>
      ${Array.from({ length: 12 }, (_, i) => `<div class="radix-num-cell">${i + 1}</div>`).join("")}
    </div>`;
    const rows = RADIX_RAMPS.map(
      (r) => `<div class="radix-ramp">
        <div class="radix-ramp__label">${r.name}</div>
        ${r.steps.map((hex, i) => `<button type="button" class="radix-step" data-copy-hex="${hex}" aria-label="${r.name} ${i + 1}: ${hex}" title="${r.name} ${i + 1}: ${hex}" style="background:${hex};"></button>`).join("")}
      </div>`
    ).join("");
    radixEl.innerHTML = `<div class="radix-ramp-table">${groupHeader}${numHeader}${rows}</div>`;
    radixEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-copy-hex]");
      if (btn) copyText(btn.dataset.copyHex, `Copied ${btn.dataset.copyHex}`);
    });
  }

  const typeSpecimenList = document.getElementById("typeSpecimenList");
  const typeTesterInput = document.getElementById("typeTesterInput");
  const typeViewportSwitch = document.getElementById("typeViewportSwitch");
  let currentTypeVp = "desktop";

  function renderTypeSpecimens(sampleText) {
    if (!typeSpecimenList) return;
    const text = sampleText || "Republic of the Philippines.";
    const scale = TYPE_SCALES[currentTypeVp] || TYPE_SCALES.desktop;
    typeSpecimenList.innerHTML = scale
      .map(
        (t) => `
      <div class="type-row">
        <div>
          <div class="type-meta__token">${t.role} · ${t.token}</div>
          <div class="type-meta__specs">${t.specSize} · wt ${t.weight} · lh ${t.lh} · ls ${t.tracking}</div>
        </div>
        <div class="type-sample" style="font-size:${t.specSize};font-weight:${t.weight};line-height:${t.lh};letter-spacing:${t.tracking};">
          ${text.replace(/</g, "&lt;")}
        </div>
      </div>`
      )
      .join("");
  }
  renderTypeSpecimens(typeTesterInput ? typeTesterInput.value : "");
  if (typeTesterInput) {
    typeTesterInput.addEventListener("input", () => renderTypeSpecimens(typeTesterInput.value));
  }
  if (typeViewportSwitch) {
    typeViewportSwitch.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-vp]");
      if (!btn) return;
      typeViewportSwitch.querySelectorAll("button").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      currentTypeVp = btn.dataset.vp;
      renderTypeSpecimens(typeTesterInput ? typeTesterInput.value : "");
    });
  }

  const spacingList = document.getElementById("spacingScaleList");
  if (spacingList) {
    spacingList.innerHTML = SPACING_SCALE.map(
      (px) => `
      <div class="spacing-row">
        <code style="font-family:var(--font-mono);font-size:13px;color:var(--bg-blue);">--spacing-${px}</code>
        <span style="font-size:14px;font-weight:500;">${px}px</span>
        <div><div class="spacing-bar" style="width:${Math.min(px * 3, 360)}px;"></div></div>
      </div>`
    ).join("");
  }

  // --------------------------------------------------------------------------
  // 1,600-Variant Interactive Button Configurator (Multi-Framework)
  // --------------------------------------------------------------------------
  const frameworkSelect = document.getElementById("frameworkSelect");
  const wbBtnStyle = document.getElementById("wbBtnStyle");
  const wbBtnColor = document.getElementById("wbBtnColor");
  const wbBtnSize = document.getElementById("wbBtnSize");
  const wbBtnShape = document.getElementById("wbBtnShape");
  const wbBtnIcon = document.getElementById("wbBtnIcon");
  const wbBtnState = document.getElementById("wbBtnState");
  const wbBtnLabel = document.getElementById("wbBtnLabel");
  const wbBtnSurface = document.getElementById("wbBtnSurface");
  const wbBtnStage = document.getElementById("wbBtnStage");
  const wbBtnCode = document.getElementById("wbBtnCode");
  const wbBtnFwLabel = document.getElementById("wbBtnFrameworkLabel");

  function updateBtnWorkbench() {
    if (!wbBtnStage || !wbBtnStyle) return;
    const style = wbBtnStyle.value;
    const color = wbBtnColor.value;
    const size = wbBtnSize.value;
    const shape = wbBtnShape.value;
    const icon = wbBtnIcon.value;
    const state = wbBtnState.value;
    const label = (wbBtnLabel.value || "Action").replace(/</g, "&lt;");

    const classes = [
      "bg-m3-btn",
      `bg-m3-btn--${style}`,
      `bg-m3-btn--${color}`,
      `bg-m3-btn--${size}`,
      `bg-m3-btn--${shape}`
    ];
    if (icon === "only") classes.push("bg-m3-btn--icon");
    const cls = classes.join(" ");

    const iconSizeMap = { xs: 14, sm: 16, md: 18, lg: 20, xl: 22 };
    const sz = iconSizeMap[size] || 18;
    const iconMarkup = `<i data-lucide="arrow-right" width="${sz}" height="${sz}"></i>`;
    const leadIconMarkup = `<i data-lucide="shield-check" width="${sz}" height="${sz}"></i>`;

    let inner = label;
    if (state === "loading") {
      inner = icon === "only" ? `<span class="bg-spinner"></span>` : `<span class="bg-spinner"></span><span>Loading...</span>`;
    } else if (icon === "leading") {
      inner = `${leadIconMarkup}<span>${label}</span>`;
    } else if (icon === "trailing") {
      inner = `<span>${label}</span>${iconMarkup}`;
    } else if (icon === "only") {
      inner = leadIconMarkup;
    }

    const disabledAttr = state === "disabled" ? " disabled" : "";
    const pressedAttr = state === "selected" ? ` aria-pressed="true"` : "";
    const ariaLabel = icon === "only" ? ` aria-label="${label}"` : "";
    const html = `<button class="${cls}"${disabledAttr}${pressedAttr}${ariaLabel}>${inner}</button>`;

    wbBtnStage.innerHTML = html;
    refreshLucide();
    wbBtnFwLabel.textContent = currentFramework.toUpperCase();

    if (currentFramework === "react") {
      wbBtnCode.textContent = html.replace(/class=/g, "className=");
    } else if (currentFramework === "vue") {
      wbBtnCode.textContent = `<template>\n  ${html}\n</template>`;
    } else {
      wbBtnCode.textContent = html;
    }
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
    const title = (wbTileTitle.value || "PhilSys Digital National ID").replace(/</g, "&lt;");
    const cta = (wbTileCta.value || "Explore Service").replace(/</g, "&lt;");

    const tileClasses = ["bg-link-tile"];
    if (theme === "mist") tileClasses.push("bg-link-tile--mist");
    if (theme === "black") tileClasses.push("bg-link-tile--black");
    if (ratio !== "auto") tileClasses.push(`bg-link-tile--${ratio}`);
    if (align === "top") tileClasses.push("bg-link-tile--top");

    const rawHtml = `<a href="#service" class="${tileClasses.join(" ")}">
  <div class="bg-link-tile__header">
    <span class="bg-link-tile__kicker">Flagship Service</span>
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

    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    wbTileStage.style.background = isDark ? "#000000" : (theme === "mist" ? "#ffffff" : "#f5f5f7");
    wbTileStage.innerHTML = `<div style="max-width:420px;margin:0 auto;">${rawHtml}</div>`;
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
    [wbTileTheme, wbTileRatio, wbTileAlign].forEach((el) =>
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

  if (wbBtnStyle) {
    [wbBtnStyle, wbBtnColor, wbBtnSize, wbBtnShape, wbBtnIcon, wbBtnState].forEach((el) =>
      el.addEventListener("change", updateBtnWorkbench)
    );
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

  // iOS Stepper & Bottom Action Sheet
  const demoStepper = document.getElementById("demoStepper");
  const stepperVal = document.getElementById("stepperVal");
  if (demoStepper && stepperVal) {
    let count = 2;
    demoStepper.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-step]");
      if (!btn) return;
      count = Math.max(1, Math.min(20, count + parseInt(btn.dataset.step, 10)));
      stepperVal.textContent = String(count);
    });
  }

  const demoBottomSheet = document.getElementById("demoBottomSheet");
  const openBottomSheetBtn = document.getElementById("openBottomSheetBtn");
  if (openBottomSheetBtn && demoBottomSheet) {
    openBottomSheetBtn.addEventListener("click", () => demoBottomSheet.classList.add("is-open"));
    demoBottomSheet.addEventListener("click", (e) => {
      if (e.target === demoBottomSheet) demoBottomSheet.classList.remove("is-open");
      const action = e.target.closest("[data-close-bs]");
      if (action) {
        demoBottomSheet.classList.remove("is-open");
        if (action.dataset.closeBs) showToast(action.dataset.closeBs);
      }
    });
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

  // Interactive Controls (Segmented, Chips, Slider, Sheet, Popover, Toast)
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
    triggerToastBtn.addEventListener("click", () => showToast("Saved to your BetterGov.PH profile"));
  }
  const triggerSuccessToastBtn = document.getElementById("triggerSuccessToastBtn");
  if (triggerSuccessToastBtn) {
    triggerSuccessToastBtn.addEventListener("click", () =>
      showToast("PhilSys digital ID verified successfully", { variant: "success" })
    );
  }
  const triggerUndoToastBtn = document.getElementById("triggerUndoToastBtn");
  if (triggerUndoToastBtn) {
    triggerUndoToastBtn.addEventListener("click", () =>
      showToast("Draft archived", {
        actionLabel: "Undo",
        duration: 5000,
        onAction: () => showToast("Draft restored", { variant: "success" })
      })
    );
  }

  // Destructive Alert Dialog
  const demoDestructiveSheet = document.getElementById("demoDestructiveSheet");
  const openDestructiveSheetBtn = document.getElementById("openDestructiveSheetBtn");
  const closeDestructive = () => demoDestructiveSheet && demoDestructiveSheet.classList.remove("is-open");
  if (openDestructiveSheetBtn && demoDestructiveSheet) {
    openDestructiveSheetBtn.addEventListener("click", () => demoDestructiveSheet.classList.add("is-open"));
    ["closeDestructiveBtn", "cancelDestructiveBtn"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("click", closeDestructive);
    });
    const confirmDestructiveBtn = document.getElementById("confirmDestructiveBtn");
    if (confirmDestructiveBtn) {
      confirmDestructiveBtn.addEventListener("click", () => {
        closeDestructive();
        showToast("Digital credential revoked");
      });
    }
    demoDestructiveSheet.addEventListener("click", (e) => {
      if (e.target === demoDestructiveSheet) closeDestructive();
    });
  }

  // Side Inspector Drawer
  const demoSideDrawer = document.getElementById("demoSideDrawer");
  const openSideDrawerBtn = document.getElementById("openSideDrawerBtn");
  const closeDrawer = () => demoSideDrawer && demoSideDrawer.classList.remove("is-open");
  if (openSideDrawerBtn && demoSideDrawer) {
    openSideDrawerBtn.addEventListener("click", () => demoSideDrawer.classList.add("is-open"));
    ["closeDrawerBtn", "closeDrawerFooterBtn"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("click", closeDrawer);
    });
    const drawerDownloadBtn = document.getElementById("drawerDownloadBtn");
    if (drawerDownloadBtn) {
      drawerDownloadBtn.addEventListener("click", () => {
        closeDrawer();
        showToast("Downloaded official receipt PDF");
      });
    }
    demoSideDrawer.addEventListener("click", (e) => {
      if (e.target === demoSideDrawer) closeDrawer();
    });
  }

  // Interactive Context Action Menu
  const demoContextZone = document.getElementById("demoContextZone");
  const demoContextMenu = document.getElementById("demoContextMenu");
  const closeContextMenu = () => {
    if (!demoContextMenu || !demoContextZone) return;
    demoContextMenu.hidden = true;
    demoContextZone.setAttribute("aria-expanded", "false");
  };
  if (demoContextZone && demoContextMenu) {
    const toggleCtx = (e) => {
      e.preventDefault();
      e.stopPropagation();
      const willOpen = demoContextMenu.hidden;
      demoContextMenu.hidden = !willOpen;
      demoContextZone.setAttribute("aria-expanded", String(willOpen));
    };
    demoContextZone.addEventListener("contextmenu", toggleCtx);
    demoContextZone.addEventListener("click", toggleCtx);
    demoContextMenu.addEventListener("click", (e) => {
      const item = e.target.closest("[data-ctx-action]");
      if (!item) return;
      const actionMsg = item.getAttribute("data-ctx-action");
      closeContextMenu();
      if (actionMsg === "Record archived") {
        showToast("Record archived", {
          actionLabel: "Undo",
          duration: 5000,
          onAction: () => showToast("Record restored", { variant: "success" })
        });
      } else {
        showToast(actionMsg, { variant: "success" });
      }
    });
    document.addEventListener("click", (e) => {
      if (!demoContextMenu.hidden && !e.target.closest(".bg-context-wrap")) {
        closeContextMenu();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeSheet();
      closeDestructive();
      closeDrawer();
      closeContextMenu();
    }
  });

  // 3D Dotted Particle Sphere AI Orb (3D Particle Sphere Thinking Orb)
  const orbCanvas = document.getElementById("demoAiOrbCanvas");
  const aiOrbStateBadge = document.getElementById("aiOrbStateBadge");
  const aiOrbCaption = document.getElementById("aiOrbCaption");
  const aiOrbControls = document.getElementById("aiOrbControls");
  let orbMode = "thinking";

  if (orbCanvas && orbCanvas.getContext) {
    const ctx = orbCanvas.getContext("2d");
    const N = 110;
    const pts = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = golden * i;
      pts.push({ x: Math.cos(theta) * r, y, z: Math.sin(theta) * r, idx: i });
    }

    let t = 0;
    function drawOrb() {
      const w = orbCanvas.width;
      const h = orbCanvas.height;
      ctx.clearRect(0, 0, w, h);
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      const speed = orbMode === "idle" ? 0.006 : orbMode === "thinking" ? 0.012 : 0.015;
      t += speed;

      const cosY = Math.cos(t);
      const sinY = Math.sin(t);
      const tilt = orbMode === "thinking" ? 0.45 : 0.2;
      const cosX = Math.cos(tilt);
      const sinX = Math.sin(tilt);
      const baseR = 52;

      const projected = pts.map((p) => {
        let x = p.x * cosY - p.z * sinY;
        let z = p.x * sinY + p.z * cosY;
        let y = p.y * cosX - z * sinX;
        z = p.y * sinX + z * cosX;

        let radial = 1;
        if (orbMode === "listening") {
          radial = 1 + 0.14 * Math.sin(t * 3.2 + p.y * 5);
        } else if (orbMode === "thinking") {
          radial = 1 + 0.05 * Math.sin(t * 1.6 + p.idx * 0.25);
        }
        return { sx: w / 2 + x * baseR * radial, sy: h / 2 + y * baseR * radial, z, y: p.y, idx: p.idx };
      });

      projected.sort((a, b) => a.z - b.z);

      projected.forEach((p) => {
        const depth = (p.z + 1.2) / 2.2;
        const alpha = 0.28 + depth * 0.72;
        let rad = 1.2 + depth * 2.2;
        let color = `rgba(41,110,241,${alpha})`;

        if (orbMode === "idle") {
          // Calm Sovereign Blue sphere with soft Sky Blue & Sun Gold polar accents
          const absY = Math.abs(p.y);
          if (absY > 0.72) {
            color = `rgba(249,203,17,${alpha})`;
            rad *= 1.12;
          } else if (p.idx % 3 === 0) {
            color = isDark ? `rgba(127,169,247,${alpha})` : `rgba(83,138,244,${alpha})`;
          } else {
            color = `rgba(41,110,241,${alpha})`;
          }
        } else if (orbMode === "thinking") {
          // Kinetic spiral wave sweeping Blue -> Sun Gold -> Valor Red across the 3D sphere
          const wave = Math.sin(t * 2.0 - p.y * 4.0 + p.idx * 0.12);
          if (wave > 0.65) {
            color = `rgba(249,59,62,${alpha})`;
            rad *= 1.32;
          } else if (wave > 0.1) {
            color = `rgba(249,203,17,${alpha})`;
            rad *= 1.18;
          } else {
            color = `rgba(41,110,241,${alpha})`;
          }
        } else if (orbMode === "listening") {
          // Audio-reactive equatorial bands: Valor Red equator, Sun Gold mid, Sovereign Blue poles
          const band = Math.abs(p.y);
          if (band < 0.28) {
            color = `rgba(249,59,62,${alpha})`;
            rad *= 1.3;
          } else if (band < 0.55) {
            color = `rgba(249,203,17,${alpha})`;
          } else {
            color = `rgba(41,110,241,${alpha})`;
          }
        }

        ctx.beginPath();
        ctx.arc(p.sx, p.sy, rad, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
      });

      requestAnimationFrame(drawOrb);
    }
    requestAnimationFrame(drawOrb);
  }

  if (aiOrbControls) {
    const orbMeta = {
      idle: { label: "Idle", badge: "bg-badge bg-badge--neutral", caption: "Ready and waiting for your request." },
      thinking: { label: "Thinking", badge: "bg-badge bg-badge--blue", caption: "Checking Philippine agency records..." },
      listening: { label: "Listening", badge: "bg-badge bg-badge--red", caption: "Listening to your voice..." }
    };
    aiOrbControls.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-orb]");
      if (!btn) return;
      aiOrbControls.querySelectorAll("button").forEach((b) => b.classList.remove("is-selected"));
      btn.classList.add("is-selected");
      orbMode = btn.dataset.orb;
      const meta = orbMeta[orbMode] || orbMeta.idle;
      if (aiOrbStateBadge) {
        aiOrbStateBadge.textContent = meta.label;
        aiOrbStateBadge.className = meta.badge;
      }
      if (aiOrbCaption) aiOrbCaption.textContent = meta.caption;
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

  // --------------------------------------------------------------------------
  // Philippine Multilingual i18n Engine (8 Major Philippine Languages)
  // --------------------------------------------------------------------------
  const I18N = {
    en: {
      name: "English",
      nav_start: "Start", nav_welcome: "Welcome", nav_overview: "Get Started", nav_rules: "Do's & Don'ts",
      nav_foundations: "Foundations", nav_color: "Color", nav_typography: "Typography",
      nav_spacing: "Layout & Spacing", nav_materials: "Materials & Surfaces",
      nav_a11y: "Accessibility", nav_icons: "Icons",
      nav_components: "Components", nav_button: "Buttons & Actions", nav_cards: "Cards & Tiles",
      nav_controls: "Selection & Controls", nav_overlays: "Sheets & Overlays",
      nav_ai: "AI & Conversational UI", nav_forms: "Forms, Alerts & Tables",
      nav_patterns: "Patterns", nav_pat_nav: "Navigation & Search",
      nav_pat_feedback: "Loading & Feedback", nav_pat_templates: "Civic Page Templates",
      nav_inputs: "Inputs", nav_input_modes: "Touch, Keyboard & Voice",
      nav_developing: "Developing", nav_tokens: "Design Tokens",
      gov_banner: "<strong>Republic of the Philippines:</strong> BetterGov.PH Unified Design System",
      gov_meta: "WCAG 2.1 AA · Zero-Shadow System",
      hero_badge: "v1.0 Release",
      hero_title: "BetterGov.PH<br>Design System.",
      hero_desc: "The shared UI foundation for Philippine government websites and digital apps. Use one consistent palette, type scale, and interactive component library so every team ships accessible citizen services faster.",
      hero_cta_1: "Explore Components", hero_cta_2: "Get Design Tokens",
      tile_1_kicker: "Designing", tile_1_title: "For Designers", tile_1_desc: "Philippine primary colors, type scale, spacing grid, and clear surface rules ready for design workflows.", tile_1_link: "View Styles &rarr;",
      tile_2_kicker: "Developing", tile_2_title: "For Developers", tile_2_desc: "Copy-paste HTML, React, Vue, Angular, and Tailwind v4 snippets synced with CSS tokens.", tile_2_link: "Get Tokens &rarr;",
      tile_3_kicker: "Product & QA", tile_3_title: "For Product Managers", tile_3_desc: "Clear Do's & Don'ts, WCAG 2.1 AA checklists, and predictable agency UI standards.", tile_3_link: "Read Guidelines &rarr;",
      tile_4_kicker: "Interactive", tile_4_title: "Configurator", tile_4_desc: "Test components live across Light, Mist, and Dark surfaces and export clean code.", tile_4_link: "Open Workbench &rarr;",
      civic_cards_heading: "Civic Service Cards.", civic_cards_cta: "Open Cards Configurator",
      card_1_kicker: "Flagship Service", card_1_title: "PhilSys Digital National ID", card_1_desc: "Verify your identity and access official government portals with one national digital ID.", card_1_cta: "Explore Service",
      card_2_kicker: "24/7 Online", card_2_title: "PSA Civil Registry & Passports", card_2_desc: "Book consular appointments and order official certificates with nationwide delivery.", card_2_cta: "Book Appointment",
      card_3_kicker: "Public Advisory", card_3_title: "PAGASA & NDRRMC Bulletins", card_3_desc: "Real-time weather warnings, flood alerts, and LGU suspension announcements.", card_3_cta: "View Advisories",
      lang_band_badge: "Multilingual Citizen Access", lang_band_title: "Built for Every Filipino.",
      lang_band_desc: "Click any Philippine language below (or use the top bar switcher) to translate the interface live across major Philippine languages."
    },
    fil: {
      name: "Filipino (Tagalog)",
      nav_start: "Simula", nav_welcome: "Maligayang Pagdating", nav_overview: "Magsimula", nav_rules: "Mga Alituntunin",
      nav_foundations: "Pundasyon", nav_color: "Kulay", nav_typography: "Tipograpiya",
      nav_spacing: "Espasyo at Layout", nav_materials: "Materyales at Ibabaw",
      nav_a11y: "Aksesibilidad", nav_icons: "Mga Icon",
      nav_components: "Mga Bahagi", nav_button: "Pindutan", nav_cards: "Mga Card at Tile",
      nav_controls: "Pagpili at Kontrol", nav_overlays: "Mga Sheet at Overlay",
      nav_ai: "AI at Motion UI", nav_forms: "Form, Alerto at Talahanayan",
      nav_patterns: "Mga Pattern", nav_pat_nav: "Nabigasyon at Paghahanap",
      nav_pat_feedback: "Pag-load at Tugon", nav_pat_templates: "Template ng Pahina",
      nav_inputs: "Pagpasok", nav_input_modes: "Pindot, Keyboard at Boses",
      nav_developing: "Pagbuo", nav_tokens: "Mga Design Token",
      gov_banner: "<strong>Republika ng Pilipinas:</strong> Pinag-isang Sistema ng Disenyo ng BetterGov.PH",
      gov_meta: "WCAG 2.1 AA · Walang Anino",
      hero_badge: "Bersyon 1.0",
      hero_title: "BetterGov.PH<br>Sistema ng Disenyo.",
      hero_desc: "Ang pinag-isang pundasyon ng UI para sa mga website at digital na app ng gobyerno ng Pilipinas. Gumamit ng iisang kulay, laki ng teksto, at mga handang bahagi upang mas mabilis makapaghatid ng serbisyo sa mamamayan.",
      hero_cta_1: "Tingnan ang mga Bahagi", hero_cta_2: "Kunin ang mga Token",
      tile_1_kicker: "Pagdidisenyo", tile_1_title: "Para sa mga Designer", tile_1_desc: "Mga pangunahing kulay ng Pilipinas, tipograpiya, at malinaw na panuntunan para sa Figma.", tile_1_link: "Tingnan ang Estilo &rarr;",
      tile_2_kicker: "Pagprograma", tile_2_title: "Para sa mga Developer", tile_2_desc: "Handang kopyahin na HTML, React, Vue, Angular, at Tailwind v4 na naka-sync sa CSS tokens.", tile_2_link: "Kunin ang Tokens &rarr;",
      tile_3_kicker: "Produkto at QA", tile_3_title: "Para sa Product Manager", tile_3_desc: "Malinaw na dapat at hindi dapat gawin, checklist ng WCAG 2.1 AA, at pamantayan ng ahensya.", tile_3_link: "Basahin ang Gabay &rarr;",
      tile_4_kicker: "Interaktibo", tile_4_title: "Configurator", tile_4_desc: "Subukan nang live ang mga bahagi sa Maliwanag at Madilim na tema at kopyahin ang code.", tile_4_link: "Buksan ang Workbench &rarr;",
      civic_cards_heading: "Mga Card ng Serbisyong Publiko.", civic_cards_cta: "Buksan ang Cards Configurator",
      card_1_kicker: "Pangunahing Serbisyo", card_1_title: "PhilSys Digital National ID", card_1_desc: "Patunayan ang iyong pagkakakilanlan at gumamit ng mga opisyal na portal gamit ang isang digital ID.", card_1_cta: "Tingnan ang Serbisyo",
      card_2_kicker: "24/7 Online", card_2_title: "PSA Civil Registry at Pasaporte", card_2_desc: "Magpa-appointment sa konsulado at umorder ng opisyal na sertipiko na ihahatid sa buong bansa.", card_2_cta: "Magpa-Appointment",
      card_3_kicker: "Abiso sa Publiko", card_3_title: "Mga Abiso ng PAGASA at NDRRMC", card_3_desc: "Mga babala sa panahon, alerto sa baha, at anunsyo ng suspensyon mula sa LGU.", card_3_cta: "Tingnan ang mga Abiso",
      lang_band_badge: "Serbisyo sa Bawat Wika", lang_band_title: "Ginawa para sa Bawat Pilipino.",
      lang_band_desc: "Pumindot ng kahit anong wika ng Pilipinas sa ibaba (o sa itaas) upang agad maisalin ang buong pahina."
    },
    ceb: {
      name: "Cebuano (Bisaya)",
      nav_start: "Sugod", nav_welcome: "Maayong Pag-abot", nav_overview: "Pagsugod", nav_rules: "Mga Lagda",
      nav_foundations: "Pundasyon", nav_color: "Kolor", nav_typography: "Tipograpiya",
      nav_spacing: "Espasyo ug Layout", nav_materials: "Materyales",
      nav_a11y: "Aksesibilidad", nav_icons: "Mga Icon",
      nav_components: "Mga Bahin", nav_button: "Butones", nav_cards: "Mga Card ug Tile",
      nav_controls: "Pagpili ug Kontrol", nav_overlays: "Mga Sheet ug Overlay",
      nav_ai: "AI ug Motion UI", nav_forms: "Form, Alerto ug Talaan",
      nav_patterns: "Mga Pattern", nav_pat_nav: "Nabigasyon ug Pangita",
      nav_pat_feedback: "Pag-load ug Tubag", nav_pat_templates: "Template sa Panid",
      nav_inputs: "Pagsulod", nav_input_modes: "Hikap, Keyboard ug Tingog",
      nav_developing: "Paghimo", nav_tokens: "Mga Design Token",
      gov_banner: "<strong>Republika sa Pilipinas:</strong> Nahiusang Sistema sa Disenyo sa BetterGov.PH",
      gov_meta: "WCAG 2.1 AA · Walay Anino",
      hero_badge: "Bersyon 1.0",
      hero_title: "BetterGov.PH<br>Sistema sa Disenyo.",
      hero_desc: "Ang hiniusang pundasyon sa UI alang sa mga website ug digital app sa gobyerno sa Pilipinas. Gamita ang usa ka paleta sa kolor ug mga andam nga bahin aron mas paspas ang serbisyo sa katawhan.",
      hero_cta_1: "Tan-awa ang mga Bahin", hero_cta_2: "Kuhaa ang mga Token",
      tile_1_kicker: "Pagdisenyo", tile_1_title: "Alang sa mga Designer", tile_1_desc: "Mga nag-unang kolor sa Pilipinas, tipograpiya, ug tin-aw nga lagda nga andam alang sa Figma.", tile_1_link: "Tan-awa ang Estilo &rarr;",
      tile_2_kicker: "Pagprograma", tile_2_title: "Alang sa mga Developer", tile_2_desc: "Andam kopyahon nga HTML, React, Vue, Angular, ug Tailwind v4 nga konektado sa CSS tokens.", tile_2_link: "Kuhaa ang Tokens &rarr;",
      tile_3_kicker: "Produkto ug QA", tile_3_title: "Alang sa Product Manager", tile_3_desc: "Tin-aw nga angay ug dili angay buhaton, checklist sa WCAG 2.1 AA, ug sumbanan sa ahensya.", tile_3_link: "Basaha ang Giya &rarr;",
      tile_4_kicker: "Interaktibo", tile_4_title: "Configurator", tile_4_desc: "Sulayi ang mga bahin sa Hayag ug Ngitngit nga tema ug kopyaha dayon ang code.", tile_4_link: "Ablihi ang Workbench &rarr;",
      civic_cards_heading: "Mga Card sa Serbisyong Publiko.", civic_cards_cta: "Ablihi ang Cards Configurator",
      card_1_kicker: "Nag-unang Serbisyo", card_1_title: "PhilSys Digital National ID", card_1_desc: "Pamatud-i ang imong pagkatawo ug gamita ang mga opisyal nga portal gamit ang usa ka digital ID.", card_1_cta: "Susiha ang Serbisyo",
      card_2_kicker: "24/7 Online", card_2_title: "PSA Civil Registry ug Pasaporte", card_2_desc: "Magpa-appointment ug mag-order og opisyal nga sertipiko nga ihatod sa tibuok nasud.", card_2_cta: "Magpa-Appointment",
      card_3_kicker: "Pahibalo sa Publiko", card_3_title: "Mga Pahibalo sa PAGASA ug NDRRMC", card_3_desc: "Mga pasidaan sa panahon, alerto sa baha, ug pahibalo sa LGU.", card_3_cta: "Tan-awa ang Pahibalo",
      lang_band_badge: "Serbisyo sa Matag Pinulongan", lang_band_title: "Gihimo alang sa Matag Pilipino.",
      lang_band_desc: "Pislita ang bisan unsang pinulongan sa Pilipinas sa ubos aron mahubad dayon ang tibuok panid."
    },
    ilo: {
      name: "Ilocano",
      nav_start: "Rugi", nav_overview: "Pakabuklan", nav_rules: "Pagannurotan",
      nav_foundations: "Pundasion", nav_color: "Maris", nav_typography: "Tipograpia",
      nav_spacing: "Espasio ken Layout", nav_materials: "Materyales",
      nav_a11y: "Aksesibilidad", nav_icons: "Dagiti Icon",
      nav_components: "Dagiti Paset", nav_button: "Buton", nav_cards: "Dagiti Card ken Tile",
      nav_controls: "Panagpili ken Kontrol", nav_overlays: "Dagiti Sheet ken Overlay",
      nav_ai: "AI ken Motion UI", nav_forms: "Form, Alerto ken Tabla",
      nav_patterns: "Dagiti Pattern", nav_pat_nav: "Nabigasion ken Panagbirok",
      nav_pat_feedback: "Panag-load ken Sungbat", nav_pat_templates: "Template ti Panid",
      nav_inputs: "Panagiserrek", nav_input_modes: "Sagid, Keyboard ken Timek",
      nav_developing: "Panagaramid", nav_tokens: "Dagiti Design Token",
      gov_banner: "<strong>Republika ti Pilipinas:</strong> Nagkaykaysa a Sistema ti Disenio ti BetterGov.PH",
      gov_meta: "WCAG 2.1 AA · Awan Anniniwan",
      hero_badge: "Bersion 1.0",
      hero_title: "BetterGov.PH<br>Sistema ti Disenio.",
      hero_desc: "Ti nagkaykaysa a pundasion ti UI para kadagiti website ken app ti gobierno ti Pilipinas. Agaramat iti maysa a maris ken komponente tapno napardas ti serbisio iti umili.",
      hero_cta_1: "Kitaen dagiti Paset", hero_cta_2: "Alaen dagiti Token",
      tile_1_kicker: "Panagdisenio", tile_1_title: "Para kadagiti Designer", tile_1_desc: "Dagiti kangrunaan a maris ti Pilipinas, tipograpia, ken nalawag a pagannurotan para iti Figma.", tile_1_link: "Kitaen ti Estilo &rarr;",
      tile_2_kicker: "Panagprograma", tile_2_title: "Para kadagiti Developer", tile_2_desc: "Nakagana a kopiaen nga HTML, React, Vue, Angular, ken Tailwind v4 a naisilpo iti CSS tokens.", tile_2_link: "Alaen ti Tokens &rarr;",
      tile_3_kicker: "Produkto ken QA", tile_3_title: "Para iti Product Manager", tile_3_desc: "Nalawag a rumbeng ken saan a rumbeng nga aramiden ken pagannurotan ti WCAG 2.1 AA.", tile_3_link: "Basaen ti Giya &rarr;",
      tile_4_kicker: "Interaktibo", tile_4_title: "Configurator", tile_4_desc: "Padasen dagiti paset iti Nalawag ken Nasipnget a tema ket kopiaen ti code.", tile_4_link: "Lukatan ti Workbench &rarr;",
      civic_cards_heading: "Dagiti Card ti Serbisio Publiko.", civic_cards_cta: "Lukatan ti Cards Configurator",
      card_1_kicker: "Kangrunaan a Serbisio", card_1_title: "PhilSys Digital National ID", card_1_desc: "Paneknekan ti pakabigbigam ken agaramat kadagiti opisyal a portal babaen iti maysa a digital ID.", card_1_cta: "Kitaen ti Serbisio",
      card_2_kicker: "24/7 Online", card_2_title: "PSA Civil Registry ken Pasaporte", card_2_desc: "Agpa-appointment ken ag-order kadagiti opisyal a sertipiko a maitulod iti intero a pagilian.", card_2_cta: "Agpa-Appointment",
      card_3_kicker: "Pakaammo iti Publiko", card_3_title: "Dagiti Pakaammo ti PAGASA ken NDRRMC", card_3_desc: "Dagiti ballaag iti paniempo, layus, ken pakaammo manipud kadagiti LGU.", card_3_cta: "Kitaen ti Pakaammo",
      lang_band_badge: "Serbisio iti Tunggal Pagsasao", lang_band_title: "Naaramid para iti Tunggal Pilipino.",
      lang_band_desc: "Pinduten ti aniaman a pagsasao ti Pilipinas iti baba tapno maipatarus a dagus daytoy a panid."
    },
    hil: {
      name: "Hiligaynon (Ilonggo)",
      nav_start: "Sugod", nav_overview: "Kabilugan", nav_rules: "Mga Sulundan",
      nav_foundations: "Pundasyon", nav_color: "Duag", nav_typography: "Tipograpiya",
      nav_spacing: "Espasyo kag Layout", nav_materials: "Materyales",
      nav_a11y: "Aksesibilidad", nav_icons: "Mga Icon",
      nav_components: "Mga Bahin", nav_button: "Buton", nav_cards: "Mga Card kag Tile",
      nav_controls: "Pagpili kag Kontrol", nav_overlays: "Mga Sheet kag Overlay",
      nav_ai: "AI kag Motion UI", nav_forms: "Form, Alerto kag Talaan",
      nav_patterns: "Mga Pattern", nav_pat_nav: "Nabigasyon kag Pagpangita",
      nav_pat_feedback: "Pag-load kag Sabat", nav_pat_templates: "Template sang Pahina",
      nav_inputs: "Pagsulod", nav_input_modes: "Tandog, Keyboard kag Tingog",
      nav_developing: "Paghimo", nav_tokens: "Mga Design Token",
      gov_banner: "<strong>Republika sang Pilipinas:</strong> Nahiusa nga Sistema sang Disenyo sang BetterGov.PH.PH",
      gov_meta: "WCAG 2.1 AA · Wala Landong",
      hero_badge: "Bersyon 1.0",
      hero_title: "BetterGov.PH<br>Sistema sang Disenyo.",
      hero_desc: "Ang nahiusa nga pundasyon sang UI para sa mga website kag digital app sang gobyerno sang Pilipinas. Gamita ang isa ka duag kag mga handa nga bahin para mas madasig ang serbisyo sa pumuluyo.",
      hero_cta_1: "Lantawa ang mga Bahin", hero_cta_2: "Kuhaa ang mga Token",
      tile_1_kicker: "Pagdisenyo", tile_1_title: "Para sa mga Designer", tile_1_desc: "Mga panguna nga duag sang Pilipinas, tipograpiya, kag maathag nga sulundan para sa Figma.", tile_1_link: "Lantawa ang Estilo &rarr;",
      tile_2_kicker: "Pagprograma", tile_2_title: "Para sa mga Developer", tile_2_desc: "Handa kopyahon nga HTML, React, Vue, Angular, kag Tailwind v4 nga naka-sync sa CSS tokens.", tile_2_link: "Kuhaa ang Tokens &rarr;",
      tile_3_kicker: "Produkto kag QA", tile_3_title: "Para sa Product Manager", tile_3_desc: "Maathag nga dapat kag indi dapat himuon, checklist sang WCAG 2.1 AA, kag talaksan sang ahensya.", tile_3_link: "Basaha ang Giya &rarr;",
      tile_4_kicker: "Interaktibo", tile_4_title: "Configurator", tile_4_desc: "Tilawi ang mga bahin sa Masanag kag Madulom nga tema kag kopyaha ang code.", tile_4_link: "Buksi ang Workbench &rarr;",
      civic_cards_heading: "Mga Card sang Serbisyo Publiko.", civic_cards_cta: "Buksi ang Cards Configurator",
      card_1_kicker: "Panguna nga Serbisyo", card_1_title: "PhilSys Digital National ID", card_1_desc: "Pamatud-i ang imo pagkatawo kag gamita ang opisyal nga mga portal paagi sa isa ka digital ID.", card_1_cta: "Lantawa ang Serbisyo",
      card_2_kicker: "24/7 Online", card_2_title: "PSA Civil Registry kag Pasaporte", card_2_desc: "Magpa-appointment kag mag-order sang opisyal nga sertipiko nga ginadul-ong sa bug-os nga pungsod.", card_2_cta: "Magpa-Appointment",
      card_3_kicker: "Pahibalo sa Publiko", card_3_title: "Mga Pahibalo sang PAGASA kag NDRRMC", card_3_desc: "Mga paandam sa panahon, alerto sa baha, kag pahibalo halin sa LGU.", card_3_cta: "Lantawa ang Pahibalo",
      lang_band_badge: "Serbisyo sa Kada Lenggwahe", lang_band_title: "Ginhimo para sa Kada Pilipino.",
      lang_band_desc: "Pinduta ang bisan ano nga lenggwahe sang Pilipinas sa idalom agud malubad dayon ang pahina."
    },
    bik: {
      name: "Bikol",
      nav_start: "Poon", nav_overview: "Kabilugan", nav_rules: "Mga Patakaran",
      nav_foundations: "Pundasyon", nav_color: "Kolor", nav_typography: "Tipograpiya",
      nav_spacing: "Espasyo asin Layout", nav_materials: "Materyales",
      nav_a11y: "Aksesibilidad", nav_icons: "Mga Icon",
      nav_components: "Mga Parte", nav_button: "Buton", nav_cards: "Mga Card asin Tile",
      nav_controls: "Pagpili asin Kontrol", nav_overlays: "Mga Sheet asin Overlay",
      nav_ai: "AI asin Motion UI", nav_forms: "Form, Alerto asin Talaan",
      nav_patterns: "Mga Pattern", nav_pat_nav: "Nabigasyon asin Paghanap",
      nav_pat_feedback: "Pag-load asin Simbag", nav_pat_templates: "Template kan Pahina",
      nav_inputs: "Paglaog", nav_input_modes: "Duta, Keyboard asin Tingog",
      nav_developing: "Paggibo", nav_tokens: "Mga Design Token",
      gov_banner: "<strong>Republika kan Pilipinas:</strong> Sararong Sistema nin Disenyo kan BetterGov.PH",
      gov_meta: "WCAG 2.1 AA · Mayong Anino",
      hero_badge: "Bersyon 1.0",
      hero_title: "BetterGov.PH<br>Sistema nin Disenyo.",
      hero_desc: "An sararong pundasyon nin UI para sa mga website asin digital app kan gobyerno kan Pilipinas. Maggamit nin sarong paleta asin andam na parte tanganing mas marikas an serbisyo sa namamanwaan.",
      hero_cta_1: "Hilingon an mga Parte", hero_cta_2: "Kuanon an mga Token",
      tile_1_kicker: "Pagdisenyo", tile_1_title: "Para sa mga Designer", tile_1_desc: "Mga panginot na kolor kan Pilipinas, tipograpiya, asin malinaw na patakaran para sa Figma.", tile_1_link: "Hilingon an Estilo &rarr;",
      tile_2_kicker: "Pagprograma", tile_2_title: "Para sa mga Developer", tile_2_desc: "Andam kopyahon na HTML, React, Vue, Angular, asin Tailwind v4 na naka-sync sa CSS tokens.", tile_2_link: "Kuanon an Tokens &rarr;",
      tile_3_kicker: "Produkto asin QA", tile_3_title: "Para sa Product Manager", tile_3_desc: "Malinaw na dapat asin dai dapat gibuhon, checklist kan WCAG 2.1 AA, asin pamantayan kan ahensya.", tile_3_link: "Basahon an Giya &rarr;",
      tile_4_kicker: "Interaktibo", tile_4_title: "Configurator", tile_4_desc: "Purbahan an mga parte sa Maliwanag asin Madiklom na tema asin kopyahon an code.", tile_4_link: "Buksan an Workbench &rarr;",
      civic_cards_heading: "Mga Card nin Serbisyong Publiko.", civic_cards_cta: "Buksan an Cards Configurator",
      card_1_kicker: "Panginot na Serbisyo", card_1_title: "PhilSys Digital National ID", card_1_desc: "Patunayan an saimong pagkatawo asin maggamit kan opisyal na portal gamit an sarong digital ID.", card_1_cta: "Hilingon an Serbisyo",
      card_2_kicker: "24/7 Online", card_2_title: "PSA Civil Registry asin Pasaporte", card_2_desc: "Magpa-appointment asin mag-order nin opisyal na sertipiko na ihahatod sa bilog na nasyon.", card_2_cta: "Magpa-Appointment",
      card_3_kicker: "Paisi sa Publiko", card_3_title: "Mga Paisi kan PAGASA asin NDRRMC", card_3_desc: "Mga patanid sa panahon, alerto sa baha, asin anunsyo hale sa LGU.", card_3_cta: "Hilingon an Paisi",
      lang_band_badge: "Serbisyo sa Lambang Tataramon", lang_band_title: "Gibo para sa Lambang Pilipino.",
      lang_band_desc: "Pinduton an arin man na tataramon kan Pilipinas sa ibaba tanganing maisalin tulos an pahina."
    },
    war: {
      name: "Waray",
      nav_start: "Tikang", nav_overview: "Kabug-osan", nav_rules: "Mga Surundon",
      nav_foundations: "Pundasyon", nav_color: "Kolor", nav_typography: "Tipograpiya",
      nav_spacing: "Espasyo ngan Layout", nav_materials: "Materyales",
      nav_a11y: "Aksesibilidad", nav_icons: "Mga Icon",
      nav_components: "Mga Bahin", nav_button: "Buton", nav_cards: "Mga Card ngan Tile",
      nav_controls: "Pagpili ngan Kontrol", nav_overlays: "Mga Sheet ngan Overlay",
      nav_ai: "AI ngan Motion UI", nav_forms: "Form, Alerto ngan Talaan",
      nav_patterns: "Mga Pattern", nav_pat_nav: "Nabigasyon ngan Pamiling",
      nav_pat_feedback: "Pag-load ngan Baton", nav_pat_templates: "Template han Pahina",
      nav_inputs: "Pagsulod", nav_input_modes: "Kapot, Keyboard ngan Tingog",
      nav_developing: "Paghimo", nav_tokens: "Mga Design Token",
      gov_banner: "<strong>Republika han Pilipinas:</strong> Nahiusa nga Sistema han Disenyo han BetterGov.PH",
      gov_meta: "WCAG 2.1 AA · Waray Lambong",
      hero_badge: "Bersyon 1.0",
      hero_title: "BetterGov.PH<br>Sistema han Disenyo.",
      hero_desc: "An nahiusa nga pundasyon han UI para han mga website ngan digital app han gobyerno han Pilipinas. Gamita an usa nga kolor ngan andam nga bahin para mas malaksi an serbisyo ha katawhan.",
      hero_cta_1: "Kitaa an mga Bahin", hero_cta_2: "Kuhaa an mga Token",
      tile_1_kicker: "Pagdisenyo", tile_1_title: "Para han mga Designer", tile_1_desc: "Mga nangunguna nga kolor han Pilipinas, tipograpiya, ngan klaro nga surundon para ha Figma.", tile_1_link: "Kitaa an Estilo &rarr;",
      tile_2_kicker: "Pagprograma", tile_2_title: "Para han mga Developer", tile_2_desc: "Andam kopyahon nga HTML, React, Vue, Angular, ngan Tailwind v4 nga konektado ha CSS tokens.", tile_2_link: "Kuhaa an Tokens &rarr;",
      tile_3_kicker: "Produkto ngan QA", tile_3_title: "Para han Product Manager", tile_3_desc: "Klaro nga angay ngan diri angay buhaton, checklist han WCAG 2.1 AA, ngan surundon han ahensya.", tile_3_link: "Basaha an Giya &rarr;",
      tile_4_kicker: "Interaktibo", tile_4_title: "Configurator", tile_4_desc: "Sulayi an mga bahin ha Masanag ngan Madulom nga tema ngan kopyaha an code.", tile_4_link: "Abrihi an Workbench &rarr;",
      civic_cards_heading: "Mga Card han Serbisyo Publiko.", civic_cards_cta: "Abrihi an Cards Configurator",
      card_1_kicker: "Nangunguna nga Serbisyo", card_1_title: "PhilSys Digital National ID", card_1_desc: "Pamatud-i an imo pagkatawo ngan gamita an opisyal nga portal gamit an usa nga digital ID.", card_1_cta: "Kitaa an Serbisyo",
      card_2_kicker: "24/7 Online", card_2_title: "PSA Civil Registry ngan Pasaporte", card_2_desc: "Magpa-appointment ngan mag-order hin opisyal nga sertipiko nga ihahatod ha bug-os nga nasud.", card_2_cta: "Magpa-Appointment",
      card_3_kicker: "Pahibaro ha Publiko", card_3_title: "Mga Pahibaro han PAGASA ngan NDRRMC", card_3_desc: "Mga pahimangno ha panahon, alerto ha baha, ngan pahibaro tikang ha LGU.", card_3_cta: "Kitaa an Pahibaro",
      lang_band_badge: "Serbisyo ha Kada Yinaknan", lang_band_title: "Ginhimo para ha Kada Pilipino.",
      lang_band_desc: "Pinduta an bisan ano nga yinaknan han Pilipinas ha ubos para maihubad dayon an pahina."
    },
    pam: {
      name: "Kapampangan",
      nav_start: "Umpisa", nav_overview: "Kabilugan", nav_rules: "Tuntunan",
      nav_foundations: "Pundasyun", nav_color: "Kule", nav_typography: "Tipograpiya",
      nav_spacing: "Espasyu at Layout", nav_materials: "Materyales",
      nav_a11y: "Aksesibilidad", nav_icons: "Deng Icon",
      nav_components: "Deng Dake", nav_button: "Butones", nav_cards: "Deng Card at Tile",
      nav_controls: "Pamili at Kontrol", nav_overlays: "Deng Sheet at Overlay",
      nav_ai: "AI at Motion UI", nav_forms: "Form, Alerto at Talaan",
      nav_patterns: "Deng Pattern", nav_pat_nav: "Nabigasyun at Pamanyaliksik",
      nav_pat_feedback: "Pag-load at Pakibat", nav_pat_templates: "Template ning Pahina",
      nav_inputs: "Pamanlub", nav_input_modes: "Tapik, Keyboard at Siwala",
      nav_developing: "Pamangawa", nav_tokens: "Deng Design Token",
      gov_banner: "<strong>Republika ning Pilipinas:</strong> Makisanmetung a Sistema ning Disenyu ning BetterGov.PH.PH",
      gov_meta: "WCAG 2.1 AA · Alang Anino",
      hero_badge: "Bersyun 1.0",
      hero_title: "BetterGov.PH<br>Sistema ning Disenyu.",
      hero_desc: "Ing makisanmetung a pundasyun ning UI para kareng website at digital app ning gubyernu ning Pilipinas. Gumamit metung a kule at makasadyang dake ban mas mabilis ing serbisyu kareng memalen.",
      hero_cta_1: "Lawen deng Dake", hero_cta_2: "Kuanan deng Token",
      tile_1_kicker: "Pamagdisenyu", tile_1_title: "Para kareng Designer", tile_1_desc: "Deng pekamaragul a kule ning Pilipinas, tipograpiya, at malino a tuntunan para king Figma.", tile_1_link: "Lawen ing Estilo &rarr;",
      tile_2_kicker: "Pamagprograma", tile_2_title: "Para kareng Developer", tile_2_desc: "Makasadyang kopyan a HTML, React, Vue, Angular, at Tailwind v4 a makakabit kareng CSS tokens.", tile_2_link: "Kuanan deng Tokens &rarr;",
      tile_3_kicker: "Produkto at QA", tile_3_title: "Para kareng Product Manager", tile_3_desc: "Malino a dapat at e dapat gawan, checklist ning WCAG 2.1 AA, at pamantayan ning ahensya.", tile_3_link: "Basan ing Giya &rarr;",
      tile_4_kicker: "Interaktibo", tile_4_title: "Configurator", tile_4_desc: "Subukan deng dake king Maslag at Madalumdum a tema at kopyan ing code.", tile_4_link: "Buklat ing Workbench &rarr;",
      civic_cards_heading: "Deng Card ning Serbisyung Publiko.", civic_cards_cta: "Buklat ing Cards Configurator",
      card_1_kicker: "Pekamaragul a Serbisyu", card_1_title: "PhilSys Digital National ID", card_1_desc: "Patunayan ing kekang pagkatau at gumamit kareng opisyal a portal kapamilatan ning metung a digital ID.", card_1_cta: "Lawen ing Serbisyu",
      card_2_kicker: "24/7 Online", card_2_title: "PSA Civil Registry at Pasaporte", card_2_desc: "Magpa-appointment at mag-order opisyal a sertipiku a idala king mabilug a bansa.", card_2_cta: "Magpa-Appointment",
      card_3_kicker: "Pabalu king Publiko", card_3_title: "Deng Pabalu ning PAGASA at NDRRMC", card_3_desc: "Deng babala king panaun, alerto king albug, at anunsyu manibat kareng LGU.", card_3_cta: "Lawen deng Pabalu",
      lang_band_badge: "Serbisyu king Balang Amanu", lang_band_title: "Gewa para king Balang Pilipinu.",
      lang_band_desc: "Pindutan ing nanumang amanu ning Pilipinas king lalam ban agad malikas ining pahina."
    }
  };

  const langSelect = document.getElementById("langSelect");

  // Universal Full-Site Phrase Translator (covers ALL pages, headings, tabs, cards, alerts & copy)
  const FULL_COPY_MAP = {
    "Consistent Across Every National and Local Portal.": {
      fil: "Pare-pareho sa Bawat Pambansa at Lokal na Portal.",
      ceb: "Managsama sa Matag Nasudnon ug Lokal nga Portal.",
      ilo: "Agpapada iti Tunggal Nasudnon ken Lokal a Portal.",
      hil: "Palareho sa Kada Pungsodnon kag Lokal nga Portal.",
      bik: "Parareho sa Lambang Nasyonal asin Lokal na Portal.",
      war: "Magpapareho ha Kada Nasudnon ngan Lokal nga Portal.",
      pam: "Pare-parehu king Balang Pambansa at Lokal a Portal."
    },
    "System Highlights.": {
      fil: "Mga Tampok ng Sistema.",
      ceb: "Mga Highlight sa Sistema.",
      ilo: "Dagiti Tampok ti Sistema.",
      hil: "Mga Tampok sang Sistema.",
      bik: "Mga Tampok kan Sistema.",
      war: "Mga Tampok han Sistema.",
      pam: "Deng Tampok ning Sistema."
    },
    "Inspect Page Templates": {
      fil: "Tingnan ang mga Template",
      ceb: "Tan-awa ang mga Template",
      ilo: "Kitaen dagiti Template",
      hil: "Lantawa ang mga Template",
      bik: "Hilingon an mga Template",
      war: "Kitaa an mga Template",
      pam: "Lawen deng Template"
    },
    "5 Philippine Primary Colors": {
      fil: "5 Pangunahing Kulay ng Pilipinas",
      ceb: "5 Nag-unang Kolor sa Pilipinas",
      ilo: "5 Kangrunaan a Maris ti Pilipinas",
      hil: "5 Panguna nga Duag sang Pilipinas",
      bik: "5 Panginot na Kolor kan Pilipinas",
      war: "5 Nangunguna nga Kolor han Pilipinas",
      pam: "5 Pekamaragul a Kule ning Pilipinas"
    },
    "Multi-Framework Ready": {
      fil: "Handa sa Iba't Ibang Framework",
      ceb: "Andam sa Nagkalain-laing Framework",
      ilo: "Nakagana iti Nadumaduma a Framework",
      hil: "Handa sa Nanarisari nga Framework",
      bik: "Andam sa Iba-ibang Framework",
      war: "Andam ha Magkalainlain nga Framework",
      pam: "Makasadya kareng Miayaliwang Framework"
    },
    "Zero Drop Shadows": {
      fil: "Walang Drop Shadow",
      ceb: "Walay Drop Shadow",
      ilo: "Awan ti Drop Shadow",
      hil: "Wala Drop Shadow",
      bik: "Mayong Drop Shadow",
      war: "Waray Drop Shadow",
      pam: "Alang Drop Shadow"
    },
    "WCAG 2.1 AA by Default": {
      fil: "WCAG 2.1 AA bilang Pamantayan",
      ceb: "WCAG 2.1 AA nga Sumbanan",
      ilo: "WCAG 2.1 AA a Pagannurotan",
      hil: "WCAG 2.1 AA nga Talaksan",
      bik: "WCAG 2.1 AA na Pamantayan",
      war: "WCAG 2.1 AA nga Surundon",
      pam: "WCAG 2.1 AA a Pamantayan"
    },
    "Color.": { fil: "Kulay.", ceb: "Kolor.", ilo: "Maris.", hil: "Duag.", bik: "Kolor.", war: "Kolor.", pam: "Kule." },
    "Typography.": { fil: "Tipograpiya.", ceb: "Tipograpiya.", ilo: "Tipograpia.", hil: "Tipograpiya.", bik: "Tipograpiya.", war: "Tipograpiya.", pam: "Tipograpiya." },
    "Spacing & Radius.": { fil: "Espasyo at Radius.", ceb: "Espasyo ug Radius.", ilo: "Espasio ken Radius.", hil: "Espasyo kag Radius.", bik: "Espasyo asin Radius.", war: "Espasyo ngan Radius.", pam: "Espasyu at Radius." },
    "Materials & Surfaces.": { fil: "Materyales at Ibabaw.", ceb: "Materyales ug Ibabaw.", ilo: "Materyales ken Rabaw.", hil: "Materyales kag Ibabaw.", bik: "Materyales asin Ibabaw.", war: "Materyales ngan Ibabaw.", pam: "Materyales at Babo." },
    "Accessibility.": { fil: "Aksesibilidad.", ceb: "Aksesibilidad.", ilo: "Aksesibilidad.", hil: "Aksesibilidad.", bik: "Aksesibilidad.", war: "Aksesibilidad.", pam: "Aksesibilidad." },
    "Lucide Icons.": { fil: "Mga Icon.", ceb: "Mga Icon.", ilo: "Dagiti Icon.", hil: "Mga Icon.", bik: "Mga Icon.", war: "Mga Icon.", pam: "Deng Icon." },
    "Button.": { fil: "Pindutan.", ceb: "Butones.", ilo: "Buton.", hil: "Buton.", bik: "Buton.", war: "Buton.", pam: "Butones." },
    "Cards & Tiles.": { fil: "Mga Card at Tile.", ceb: "Mga Card ug Tile.", ilo: "Dagiti Card ken Tile.", hil: "Mga Card kag Tile.", bik: "Mga Card asin Tile.", war: "Mga Card ngan Tile.", pam: "Deng Card at Tile." },
    "Selection & Controls.": { fil: "Pagpili at Kontrol.", ceb: "Pagpili ug Kontrol.", ilo: "Panagpili ken Kontrol.", hil: "Pagpili kag Kontrol.", bik: "Pagpili asin Kontrol.", war: "Pagpili ngan Kontrol.", pam: "Pamili at Kontrol." },
    "Sheets & Overlays.": { fil: "Mga Sheet at Overlay.", ceb: "Mga Sheet ug Overlay.", ilo: "Dagiti Sheet ken Overlay.", hil: "Mga Sheet kag Overlay.", bik: "Mga Sheet asin Overlay.", war: "Mga Sheet ngan Overlay.", pam: "Deng Sheet at Overlay." },
    "AI & Motion UI.": { fil: "AI at Motion UI.", ceb: "AI ug Motion UI.", ilo: "AI ken Motion UI.", hil: "AI kag Motion UI.", bik: "AI asin Motion UI.", war: "AI ngan Motion UI.", pam: "AI at Motion UI." },
    "Forms, Alerts & Table.": { fil: "Form, Alerto at Talahanayan.", ceb: "Form, Alerto ug Talaan.", ilo: "Form, Alerto ken Tabla.", hil: "Form, Alerto kag Talaan.", bik: "Form, Alerto asin Talaan.", war: "Form, Alerto ngan Talaan.", pam: "Form, Alerto at Talaan." },
    "Navigation & Search.": { fil: "Nabigasyon at Paghahanap.", ceb: "Nabigasyon ug Pangita.", ilo: "Nabigasion ken Panagbirok.", hil: "Nabigasyon kag Pagpangita.", bik: "Nabigasyon asin Paghanap.", war: "Nabigasyon ngan Pamiling.", pam: "Nabigasyun at Pamanyaliksik." },
    "Loading & Feedback.": { fil: "Pag-load at Tugon.", ceb: "Pag-load ug Tubag.", ilo: "Panag-load ken Sungbat.", hil: "Pag-load kag Sabat.", bik: "Pag-load asin Simbag.", war: "Pag-load ngan Baton.", pam: "Pag-load at Pakibat." },
    "Civic Page Templates.": { fil: "Template ng Pahina ng Gobyerno.", ceb: "Template sa Panid sa Gobyerno.", ilo: "Template ti Panid ti Gobierno.", hil: "Template sang Pahina sang Gobyerno.", bik: "Template kan Pahina kan Gobyerno.", war: "Template han Pahina han Gobyerno.", pam: "Template ning Pahina ning Gubyernu." },
    "Touch, Keyboard & Voice.": { fil: "Pindot, Keyboard at Boses.", ceb: "Hikap, Keyboard ug Tingog.", ilo: "Sagid, Keyboard ken Timek.", hil: "Tandog, Keyboard kag Tingog.", bik: "Duta, Keyboard asin Tingog.", war: "Kapot, Keyboard ngan Tingog.", pam: "Tapik, Keyboard at Siwala." },
    "Do's & Don'ts.": { fil: "Mga Dapat at Hindi Dapat.", ceb: "Angay ug Dili Angay.", ilo: "Rumbeng ken Saan a Rumbeng.", hil: "Dapat kag Indi Dapat.", bik: "Dapat asin Dai Dapat.", war: "Angay ngan Diri Angay.", pam: "Dapat at E Dapat." },
    "Design Tokens.": { fil: "Mga Design Token.", ceb: "Mga Design Token.", ilo: "Dagiti Design Token.", hil: "Mga Design Token.", bik: "Mga Design Token.", war: "Mga Design Token.", pam: "Deng Design Token." },
    "Configurator": { fil: "Configurator", ceb: "Configurator", ilo: "Configurator", hil: "Configurator", bik: "Configurator", war: "Configurator", pam: "Configurator" },
    "Usage": { fil: "Paggamit", ceb: "Paggamit", ilo: "Panagusar", hil: "Paggamit", bik: "Paggamit", war: "Paggamit", pam: "Pamangamit" },
    "Props & Tokens": { fil: "Mga Prop at Token", ceb: "Mga Prop ug Token", ilo: "Dagiti Prop ken Token", hil: "Mga Prop kag Token", bik: "Mga Prop asin Token", war: "Mga Prop ngan Token", pam: "Deng Prop at Token" },
    "Accessibility": { fil: "Aksesibilidad", ceb: "Aksesibilidad", ilo: "Aksesibilidad", hil: "Aksesibilidad", bik: "Aksesibilidad", war: "Aksesibilidad", pam: "Aksesibilidad" },
    "Philippine Primary Colors": { fil: "Mga Pangunahing Kulay ng Pilipinas", ceb: "Nag-unang Kolor sa Pilipinas", ilo: "Kangrunaan a Maris ti Pilipinas", hil: "Panguna nga Duag sang Pilipinas", bik: "Panginot na Kolor kan Pilipinas", war: "Nangunguna nga Kolor han Pilipinas", pam: "Pekamaragul a Kule ning Pilipinas" },
    "Neutral & Dark Surfaces": { fil: "Neutral at Madilim na Ibabaw", ceb: "Neutral ug Ngitngit nga Ibabaw", ilo: "Neutral ken Nasipnget a Rabaw", hil: "Neutral kag Madulom nga Ibabaw", bik: "Neutral asin Madiklom na Ibabaw", war: "Neutral ngan Madulom nga Ibabaw", pam: "Neutral at Madalumdum a Babo" },
    "Public Service Alerts": { fil: "Mga Alerto sa Serbisyo Publiko", ceb: "Mga Alerto sa Serbisyo Publiko", ilo: "Dagiti Alerto iti Serbisio Publiko", hil: "Mga Alerto sa Serbisyo Publiko", bik: "Mga Alerto sa Serbisyong Publiko", war: "Mga Alerto ha Serbisyo Publiko", pam: "Deng Alerto king Serbisyung Publiko" },
    "Form Controls": { fil: "Mga Kontrol sa Form", ceb: "Mga Kontrol sa Form", ilo: "Dagiti Kontrol iti Form", hil: "Mga Kontrol sa Form", bik: "Mga Kontrol sa Form", war: "Mga Kontrol ha Form", pam: "Deng Kontrol king Form" },
    "Agency Service Status Table": { fil: "Talahanayan ng Katayuan ng Ahensya", ceb: "Talaan sa Kahimtang sa Ahensya", ilo: "Tabla ti Kasasaad ti Ahensia", hil: "Talaan sang Kahimtangan sang Ahensya", bik: "Talaan kan Kamugtakan kan Ahensya", war: "Talaan han Kahimtang han Ahensya", pam: "Talaan ning Kabilyan ning Ahensya" },
    "Citizen Assistant & Mobile Patterns": { fil: "Katulong ng Mamamayan at Mobile Pattern", ceb: "Katabang sa Katawhan ug Mobile Pattern", ilo: "Katulongan ti Umili ken Mobile Pattern", hil: "Bulig sa Pumuluyo kag Mobile Pattern", bik: "Katabang kan Namamanwaan asin Mobile Pattern", war: "Bulig ha Katawhan ngan Mobile Pattern", pam: "Saup kareng Memalen at Mobile Pattern" },
    "Citizen To-dos": { fil: "Mga Gawain ng Mamamayan", ceb: "Mga Buluhaton sa Katawhan", ilo: "Dagiti Aramid ti Umili", hil: "Mga Hilikuton sang Pumuluyo", bik: "Mga Gibuhon kan Namamanwaan", war: "Mga Buruhaton han Katawhan", pam: "Deng Obra ning Memalen" },
    "Copy Code": { fil: "Kopyahin ang Code", ceb: "Kopyaha ang Code", ilo: "Kopiaen ti Code", hil: "Kopyaha ang Code", bik: "Kopyahon an Code", war: "Kopyaha an Code", pam: "Kopyan ing Code" },
    "Copy Tokens": { fil: "Kopyahin ang Tokens", ceb: "Kopyaha ang Tokens", ilo: "Kopiaen ti Tokens", hil: "Kopyaha ang Tokens", bik: "Kopyahon an Tokens", war: "Kopyaha an Tokens", pam: "Kopyan deng Tokens" },
    "Open Sheet Modal": { fil: "Buksan ang Sheet Modal", ceb: "Ablihi ang Sheet Modal", ilo: "Lukatan ti Sheet Modal", hil: "Buksi ang Sheet Modal", bik: "Buksan an Sheet Modal", war: "Abrihi an Sheet Modal", pam: "Buklat ing Sheet Modal" },
    "Toggle Popover": { fil: "Buksan ang Popover", ceb: "Ablihi ang Popover", ilo: "Lukatan ti Popover", hil: "Buksi ang Popover", bik: "Buksan an Popover", war: "Abrihi an Popover", pam: "Buklat ing Popover" },
    "Show Toast Notification": { fil: "Ipakita ang Abiso", ceb: "Ipakita ang Pahibalo", ilo: "Ipakita ti Pakaammo", hil: "Ipakita ang Pahibalo", bik: "Ipahiling an Paisi", war: "Ipakita an Pahibaro", pam: "Ipakit ing Pabalu" },
    "Replay Stream": { fil: "Ulitin ang Stream", ceb: "Usba ang Stream", ilo: "Uliten ti Stream", hil: "Liwata ang Stream", bik: "Utrohon an Stream", war: "Utroha an Stream", pam: "Ulitan ing Stream" },
    "Search docs...": { fil: "Maghanap sa docs...", ceb: "Pangita sa docs...", ilo: "Agbirok iti docs...", hil: "Mangita sa docs...", bik: "Maghanap sa docs...", war: "Pamiling ha docs...", pam: "Manintun king docs..." },

    // Welcome Page
    "Republic of the Philippines · Design Standard": {
      fil: "Republika ng Pilipinas · Pamantayan sa Disenyo",
      ceb: "Republika sa Pilipinas · Sumbanan sa Disenyo",
      ilo: "Republika ti Pilipinas · Pagannurotan ti Disenio",
      hil: "Republika sang Pilipinas · Talaksan sang Disenyo",
      bik: "Republika kan Pilipinas · Pamantayan sa Disenyo",
      war: "Republika han Pilipinas · Surundon han Disenyo",
      pam: "Republika ning Pilipinas · Pamantayan king Disenyu"
    },
    "Design public services citizens actually trust.": {
      fil: "Magdisenyo ng serbisyong publiko na tunay na pinagkakatiwalaan ng mamamayan.",
      ceb: "Pagdisenyo og serbisyo publiko nga tinuod nga gisaligan sa katawhan.",
      ilo: "Agdisenio kadagiti serbisio publiko a pudno a pagtalkan dagiti umili.",
      hil: "Magdisenyo sang serbisyo publiko nga matuod nga ginasaligan sang pumuluyo.",
      bik: "Magdisenyo nin serbisyong publiko na tunay na pinagtitiwalaan kan namamanwaan.",
      war: "Pagdisenyo hin serbisyo publiko nga tinuod nga ginsasarigan han katawhan.",
      pam: "Magdisenyung serbisyung publiko a tutuung pagkatiwalan dareng memalen."
    },
    "One coherent design language for every Philippine national agency and local government portal. Built for speed, accessibility, and clarity across eight Philippine languages.": {
      fil: "Isang malinaw na wika ng disenyo para sa bawat pambansang ahensya at lokal na portal ng pamahalaan. Binuo para sa bilis, aksesibilidad, at linaw sa walong wika ng Pilipinas.",
      ceb: "Usa ka klaro nga pinulongan sa disenyo alang sa matag nasudnong ahensya ug lokal nga portal sa gobyerno. Gihimo alang sa katulin, aksesibilidad, ug katin-aw sa walo ka pinulongan sa Pilipinas.",
      ilo: "Maysa a nalawag a pagsasao ti disenio para iti tunggal nasudnon nga ahensia ken lokal a portal ti gobierno. Naaramid para iti kapardas, aksesibilidad, ken kinalawag kadagiti walo a pagsasao ti Pilipinas.",
      hil: "Isa ka maathag nga lenggwahe sang disenyo para sa kada pungsodnon nga ahensya kag lokal nga portal sang gobyerno. Ginhimo para sa kadasigon, aksesibilidad, kag katin-aw sa walo ka pulong sang Pilipinas.",
      bik: "Sarong malinaw na tataramon nin disenyo para sa lambang nasyonal na ahensya asin lokal na portal kan gobyerno. Ginibo para sa rikas, aksesibilidad, asin linaw sa walong tataramon kan Pilipinas.",
      war: "Usa nga klaro nga yinaknan han disenyo para ha kada nasudnon nga ahensya ngan lokal nga portal han gobyerno. Ginhimo para ha kalaksi, aksesibilidad, ngan katin-aw ha walo nga yinaknan han Pilipinas.",
      pam: "Metung a malino a salita ning disenyu para king balang pambansang ahensya at lokal a portal ning gubyernu. Megawa para king bilis, aksesibilidad, at linaw kareng walung amanu ning Pilipinas."
    },
    "Get Started": { fil: "Magsimula", ceb: "Pagsugod", ilo: "Mangrugi", hil: "Magsugod", bik: "Magpuon", war: "Pagtikang", pam: "Magsimula" },
    "Developer Guide": { fil: "Gabay ng Developer", ceb: "Giya sa Developer", ilo: "Pagsurotan ti Developer", hil: "Giya sang Developer", bik: "Giya kan Developer", war: "Giya han Developer", pam: "Giya ning Developer" },
    "Read the Developer Guide →": { fil: "Basahin ang Gabay ng Developer →", ceb: "Basaha ang Giya sa Developer →", ilo: "Basaen ti Pagsurotan ti Developer →", hil: "Basaha ang Giya sang Developer →", bik: "Basahon an Giya kan Developer →", war: "Basaha an Giya han Developer →", pam: "Basan ing Giya ning Developer →" },
    "8 Philippine Languages": { fil: "8 Wika ng Pilipinas", ceb: "8 Pinulongan sa Pilipinas", ilo: "8 Pagsasao ti Pilipinas", hil: "8 Pulong sang Pilipinas", bik: "8 Tataramon kan Pilipinas", war: "8 Yinaknan han Pilipinas", pam: "8 Amanu ning Pilipinas" },
    "12-Step Color System": { fil: "12-Hakbang na Sistema ng Kulay", ceb: "12-Lakang nga Sistema sa Kolor", ilo: "12-Addang a Sistema ti Maris", hil: "12-Tikang nga Sistema sang Duag", bik: "12-Lakang na Sistema nin Kolor", war: "12-Pitad nga Sistema han Kolor", pam: "12-Takbang a Sistema ning Kule" },

    // Get Started (Editorial Overview Presentation)
    "01 · Design Ethos": { fil: "01 · Prinsipyo sa Disenyo", ceb: "01 · Prinsipyo sa Disenyo", ilo: "01 · Prinsipio ti Disenio", hil: "01 · Prinsipyo sang Disenyo", bik: "01 · Prinsipyo sa Disenyo", war: "01 · Prinsipyo han Disenyo", pam: "01 · Prinsipyu king Disenyu" },
    "More than guidelines. A unified civic foundation.": {
      fil: "Higit pa sa mga gabay. Isang pinag-isang pundasyong sibiko.",
      ceb: "Labaw pa sa mga giya. Usa ka hiniusang pundasyong sibiko.",
      ilo: "Ad-adda ngem dagiti pagannurotan. Maysa a nagkaykaysa a pundasion sibiko.",
      hil: "Labaw pa sa mga giya. Isa ka nahiusa nga pundasyon sibiko.",
      bik: "Labi pa sa mga giya. Sarong pinag-sarong pundasyong sibiko.",
      war: "Labaw pa ha mga giya. Usa nga nagkaurusa nga pundasyon sibiko.",
      pam: "Migit pa kareng giya. Metung a makayabe a pundasyung sibiko."
    },
    "BetterGov.PH brings together principles, tokens, and production components so every national agency and local government unit ships consistent, trustworthy digital services.": {
      fil: "Pinagsasama ng BetterGov.PH ang mga prinsipyo, token, at handang component upang ang bawat pambansang ahensya at LGU ay makapaghatid ng pare-pareho at mapagkakatiwalaang serbisyong digital.",
      ceb: "Gihiusa sa BetterGov.PH ang mga prinsipyo, token, ug andam nga component aron ang matag nasudnong ahensya ug LGU makahatag og managsama ug kasaligan nga serbisyong digital.",
      ilo: "Pagkaykaysaen ti BetterGov.PH dagiti prinsipio, token, ken nakagana a component tapno tunggal nasudnon nga ahensia ken LGU ket makaited iti agpapada ken mapagtalkan a serbisio digital.",
      hil: "Ginahiusa sang BetterGov.PH ang mga prinsipyo, token, kag handa nga component agud ang kada pungsodnon nga ahensya kag LGU makahatag sang palareho kag masaligan nga serbisyo digital.",
      bik: "Pinagsasaro kan BetterGov.PH an mga prinsipyo, token, asin andam na component tanganing an lambang nasyonal na ahensya asin LGU makapagtao nin parareho asin mapagtitiwalaan na serbisyong digital.",
      war: "Gintatarampo han BetterGov.PH an mga prinsipyo, token, ngan andam nga component basi an kada nasudnon nga ahensya ngan LGU makahatag hin magpapareho ngan masasarigan nga serbisyo digital.",
      pam: "Piyayabe ning BetterGov.PH deng prinsipyu, token, at makasadyang component ban ing balang pambansang ahensya at LGU makapamye pare-parehu at pagkatiwalan a serbisyung digital."
    },
    "Read UX Writing Handbook →": { fil: "Basahin ang Gabay sa UX Writing →", ceb: "Basaha ang Giya sa UX Writing →", ilo: "Basaen ti Pagsurotan ti UX Writing →", hil: "Basaha ang Giya sa UX Writing →", bik: "Basahon an Giya sa UX Writing →", war: "Basaha an Giya ha UX Writing →", pam: "Basan ing Giya king UX Writing →" },
    "Clarity Over Decoration": { fil: "Linaw Bago Dekorasyon", ceb: "Katin-aw Labaw sa Dekorasyon", ilo: "Kinalawag Ngem Dekorasion", hil: "Katin-aw Labaw sa Dekorasyon", bik: "Linaw Bago Dekorasyon", war: "Katin-aw Labaw ha Dekorasyon", pam: "Linaw Bago Dekorasyun" },
    "Zero drop shadows, generous whitespace, and crisp hairline dividers keep citizen tasks focused and calm.": {
      fil: "Walang drop shadow, maluwag na espasyo, at malinis na linya upang manatiling nakatuon at kalmado ang bawat gawain ng mamamayan.",
      ceb: "Walay drop shadow, luag nga espasyo, ug limpyo nga linya aron magpabiling tutok ug kalmado ang buluhaton sa katawhan.",
      ilo: "Awan ti drop shadow, nalawa nga espasio, ken nadalus a linia tapno agtalinaed a natalna ken natutok ti aramid ti umili.",
      hil: "Wala drop shadow, malapad nga espasyo, kag matinlo nga linya agud magpabilin nga nakatutok kag kalmado ang hilikuton sang pumuluyo.",
      bik: "Mayong drop shadow, mahiwas na espasyo, asin malinig na linya tanganing magdanay na nakatutok asin kalmado an gibuhon kan namamanwaan.",
      war: "Waray drop shadow, haluag nga espasyo, ngan limpyo nga linya basi magpabilin nga tutok ngan kalmado an buruhaton han katawhan.",
      pam: "Alang drop shadow, malualas a espasyu, at malinis a gulis ban manatiling makatutuk at kalmadu ing obra ning memalen."
    },
    "Accessible by Default": { fil: "Aksesible bilang Pamantayan", ceb: "Aksesible nga Sumbanan", ilo: "Aksesible a Pagannurotan", hil: "Aksesible nga Talaksan", bik: "Aksesible na Pamantayan", war: "Aksesible nga Surundon", pam: "Aksesible a Pamantayan" },
    "Every token, focus state, and interactive primitive meets WCAG 2.1 AA contrast and keyboard standards.": {
      fil: "Bawat token, focus state, at interactive na primitive ay nakakatugon sa pamantayang WCAG 2.1 AA para sa contrast at keyboard.",
      ceb: "Matag token, focus state, ug interactive primitive mosunod sa sumbanan sa WCAG 2.1 AA alang sa contrast ug keyboard.",
      ilo: "Tunggal token, focus state, ken interactive a primitive ket makatungpal iti pagannurotan ti WCAG 2.1 AA para iti contrast ken keyboard.",
      hil: "Kada token, focus state, kag interactive primitive nagasunod sa talaksan sang WCAG 2.1 AA para sa contrast kag keyboard.",
      bik: "Lambang token, focus state, asin interactive primitive nakakaabot sa pamantayan kan WCAG 2.1 AA para sa contrast asin keyboard.",
      war: "Kada token, focus state, ngan interactive primitive nasunod ha surundon han WCAG 2.1 AA para ha contrast ngan keyboard.",
      pam: "Balang token, focus state, at interactive primitive makatupad king pamantayan ning WCAG 2.1 AA para king contrast at keyboard."
    },
    "Single Token Source": { fil: "Iisang Pinagmulan ng Token", ceb: "Usa ka Tinubdan sa Token", ilo: "Maysa a Gubuayan ti Token", hil: "Isa ka Ginhikanan sang Token", bik: "Sarong Gikanan nin Token", war: "Usa nga Tinikangan han Token", pam: "Metung a Penibatan ning Token" },
    "CSS custom properties, Tailwind v4 themes, and W3C JSON stay synchronized across every framework.": {
      fil: "Ang mga CSS variable, Tailwind v4 theme, at W3C JSON ay laging magkakatugma sa bawat framework.",
      ceb: "Ang mga CSS variable, Tailwind v4 theme, ug W3C JSON magpabiling nagkahiusa sa matag framework.",
      ilo: "Dagiti CSS variable, Tailwind v4 theme, ken W3C JSON ket agtalinaed nga agtunos iti tunggal framework.",
      hil: "Ang mga CSS variable, Tailwind v4 theme, kag W3C JSON nagapabilin nga nagahisanto sa kada framework.",
      bik: "An mga CSS variable, Tailwind v4 theme, asin W3C JSON nagdadanay na magkatugma sa lambang framework.",
      war: "An mga CSS variable, Tailwind v4 theme, ngan W3C JSON nagpapabilin nga magkapareho ha kada framework.",
      pam: "Deng CSS variable, Tailwind v4 theme, at W3C JSON manatiling makatugma kareng balang framework."
    },
    "Eight Philippine Languages": { fil: "Walong Wika ng Pilipinas", ceb: "Walo ka Pinulongan sa Pilipinas", ilo: "Walo a Pagsasao ti Pilipinas", hil: "Walo ka Pulong sang Pilipinas", bik: "Walong Tataramon kan Pilipinas", war: "Walo nga Yinaknan han Pilipinas", pam: "Walung Amanu ning Pilipinas" },
    "Flexible layouts and spacious typography adapt seamlessly from English to Filipino, Cebuano, and regional languages.": {
      fil: "Ang mga flexible na layout at maluwag na tipograpiya ay madaling umaangkop mula Ingles hanggang Filipino, Cebuano, at iba pang wikang panrehiyon.",
      ceb: "Ang flexible nga layout ug luag nga tipograpiya dali nga mohaom gikan sa Ingles ngadto sa Filipino, Cebuano, ug rehiyonal nga mga pinulongan.",
      ilo: "Dagiti flexible a layout ken nalawa a tipograpia ket nalaka nga umannurot manipud Ingles agingga iti Filipino, Cebuano, ken rehional a pagsasao.",
      hil: "Ang flexible nga layout kag malapad nga tipograpiya madasig nga nagabagay halin sa Ingles pakadto sa Filipino, Cebuano, kag rehiyonal nga mga pulong.",
      bik: "An flexible na layout asin mahiwas na tipograpiya madaling nag-aangay poon Ingles sagkod Filipino, Cebuano, asin mga tataramon sa rehiyon.",
      war: "An flexible nga layout ngan haluag nga tipograpiya madali nga nabagay tikang ha Ingles ngadto ha Filipino, Cebuano, ngan rehiyonal nga yinaknan.",
      pam: "Deng flexible a layout at malualas a tipograpiya malagwang mibagay manibat Ingles angga king Filipino, Cebuano, at aliwang amanu king rehiyun."
    },
    "02 · System Architecture": { fil: "02 · Arkitektura ng Sistema", ceb: "02 · Arkitektura sa Sistema", ilo: "02 · Arkitektura ti Sistema", hil: "02 · Arkitektura sang Sistema", bik: "02 · Arkitektura kan Sistema", war: "02 · Arkitektura han Sistema", pam: "02 · Arkitektura ning Sistema" },
    "Explore the System.": { fil: "Tuklasin ang Sistema.", ceb: "Susiha ang Sistema.", ilo: "Sukisoken ti Sistema.", hil: "Usisaa ang Sistema.", bik: "Tuklason an Sistema.", war: "Usisaa an Sistema.", pam: "Suryan ing Sistema." },
    "4 Core Pillars · Multi-Framework": { fil: "4 Pangunahing Haligi · Multi-Framework", ceb: "4 Panguna nga Haligi · Multi-Framework", ilo: "4 Kangrunaan a Adigi · Multi-Framework", hil: "4 Panguna nga Haligi · Multi-Framework", bik: "4 Panginot na Haligi · Multi-Framework", war: "4 Nangunguna nga Harigi · Multi-Framework", pam: "4 Pekamaragul a Asias · Multi-Framework" },
    "Foundations": { fil: "Pundasyon", ceb: "Pundasyon", ilo: "Pundasion", hil: "Pundasyon", bik: "Pundasyon", war: "Pundasyon", pam: "Pundasyun" },
    "Components": { fil: "Mga Component", ceb: "Mga Component", ilo: "Dagiti Component", hil: "Mga Component", bik: "Mga Component", war: "Mga Component", pam: "Deng Component" },
    "Patterns & Flows": { fil: "Mga Pattern at Daloy", ceb: "Mga Pattern ug Dagan", ilo: "Dagiti Pattern ken Taray", hil: "Mga Pattern kag Dalagan", bik: "Mga Pattern asin Daloy", war: "Mga Pattern ngan Dalagan", pam: "Deng Pattern at Agos" },
    "Design Tokens & Code": { fil: "Mga Design Token at Code", ceb: "Mga Design Token ug Code", ilo: "Dagiti Design Token ken Code", hil: "Mga Design Token kag Code", bik: "Mga Design Token asin Code", war: "Mga Design Token ngan Code", pam: "Deng Design Token at Code" },
    "Browse Foundations": { fil: "Tingnan ang Pundasyon", ceb: "Tan-awa ang Pundasyon", ilo: "Kitaen ti Pundasion", hil: "Lantawa ang Pundasyon", bik: "Hilingon an Pundasyon", war: "Kitaa an Pundasyon", pam: "Lawen ing Pundasyun" },
    "Explore Components": { fil: "Tuklasin ang mga Component", ceb: "Susiha ang mga Component", ilo: "Sukisoken dagiti Component", hil: "Usisaa ang mga Component", bik: "Tuklason an mga Component", war: "Usisaa an mga Component", pam: "Suryan deng Component" },
    "View Patterns": { fil: "Tingnan ang mga Pattern", ceb: "Tan-awa ang mga Pattern", ilo: "Kitaen dagiti Pattern", hil: "Lantawa ang mga Pattern", bik: "Hilingon an mga Pattern", war: "Kitaa an mga Pattern", pam: "Lawen deng Pattern" },
    "Inspect Tokens": { fil: "Suriin ang mga Token", ceb: "Susiha ang mga Token", ilo: "Sukisoken dagiti Token", hil: "Usisaa ang mga Token", bik: "Suriin an mga Token", war: "Usisaa an mga Token", pam: "Suryan deng Token" },
    "03 · Highlights & Releases": { fil: "03 · Mga Tampok at Bagong Labas", ceb: "03 · Mga Highlight ug Bag-ong Pagpagawas", ilo: "03 · Dagiti Tampok ken Baro a Ruwar", hil: "03 · Mga Tampok kag Bag-o nga Pagpagwa", bik: "03 · Mga Tampok asin Bagong Luwas", war: "03 · Mga Tampok ngan Bag-o nga Pagpagawas", pam: "03 · Deng Tampok at Bayung Lual" },
    "What's New in BetterGov.PH.": { fil: "Ano ang Bago sa BetterGov.PH.", ceb: "Unsa ang Bag-o sa BetterGov.PH.", ilo: "Ania ti Baro iti BetterGov.PH.", hil: "Ano ang Bag-o sa BetterGov.PH.", bik: "Ano an Bago sa BetterGov.PH.", war: "Ano an Bag-o ha BetterGov.PH.", pam: "Nanu ing Bayu king BetterGov.PH." },
    "Workspace & CSAT Kit": { fil: "Workspace at CSAT Kit", ceb: "Workspace ug CSAT Kit", ilo: "Workspace ken CSAT Kit", hil: "Workspace kag CSAT Kit", bik: "Workspace asin CSAT Kit", war: "Workspace ngan CSAT Kit", pam: "Workspace at CSAT Kit" },
    "Developer Implementation Guide": { fil: "Gabay sa Implementasyon ng Developer", ceb: "Giya sa Implementasyon sa Developer", ilo: "Pagsurotan ti Implementasion ti Developer", hil: "Giya sa Implementasyon sang Developer", bik: "Giya sa Implementasyon kan Developer", war: "Giya ha Implementasyon han Developer", pam: "Giya king Implementasyun ning Developer" },
    "Contextual Do's & Don'ts": { fil: "Kontekstuwal na Dapat at Hindi Dapat", ceb: "Kontekstuwal nga Angay ug Dili Angay", ilo: "Kontekstuwal a Rumbeng ken Saan a Rumbeng", hil: "Kontekstuwal nga Dapat kag Indi Dapat", bik: "Kontekstuwal na Dapat asin Dai Dapat", war: "Kontekstuwal nga Angay ngan Diri Angay", pam: "Kontekstuwal a Dapat at E Dapat" },
    "Inspect Kit": { fil: "Suriin ang Kit", ceb: "Susiha ang Kit", ilo: "Sukisoken ti Kit", hil: "Usisaa ang Kit", bik: "Suriin an Kit", war: "Usisaa an Kit", pam: "Suryan ing Kit" },
    "Read Guide": { fil: "Basahin ang Gabay", ceb: "Basaha ang Giya", ilo: "Basaen ti Pagsurotan", hil: "Basaha ang Giya", bik: "Basahon an Giya", war: "Basaha an Giya", pam: "Basan ing Giya" },
    "View Standards": { fil: "Tingnan ang Pamantayan", ceb: "Tan-awa ang Sumbanan", ilo: "Kitaen dagiti Pagannurotan", hil: "Lantawa ang Talaksan", bik: "Hilingon an Pamantayan", war: "Kitaa an Surundon", pam: "Lawen ing Pamantayan" },
    "Standards": { fil: "Pamantayan", ceb: "Sumbanan", ilo: "Pagannurotan", hil: "Talaksan", bik: "Pamantayan", war: "Surundon", pam: "Pamantayan" },
    "Developing": { fil: "Pagbuo", ceb: "Paghimo", ilo: "Panagaramid", hil: "Paghimo", bik: "Pag gibo", war: "Paghimo", pam: "Pamaglalang" },
    "04 · Core Architecture": { fil: "04 · Pangunahing Arkitektura", ceb: "04 · Panguna nga Arkitektura", ilo: "04 · Kangrunaan nga Arkitektura", hil: "04 · Panguna nga Arkitektura", bik: "04 · Panginot na Arkitektura", war: "04 · Nangunguna nga Arkitektura", pam: "04 · Pekamaragul a Arkitektura" },
    "Community & Adoption": { fil: "Komunidad at Paggamit", ceb: "Komunidad ug Paggamit", ilo: "Komunidad ken Panagusar", hil: "Komunidad kag Paggamit", bik: "Komunidad asin Paggamit", war: "Komunidad ngan Paggamit", pam: "Komunidad at Pamangamit" },
    "Building a national or LGU portal?": { fil: "Bumubuo ng pambansa o LGU portal?", ceb: "Naghimo og nasudnon o LGU portal?", ilo: "Agaramid iti nasudnon wenno LGU portal?", hil: "Nagahimo sang pungsodnon ukon LGU portal?", bik: "Naggigibo nin nasyonal o LGU portal?", war: "Naghihimo hin nasudnon o LGU portal?", pam: "Gagawa kang pambansa o LGU portal?" },
    "Start with the implementation guide, inspect live design tokens, or explore the source repository.": {
      fil: "Magsimula sa gabay sa implementasyon, suriin ang live design tokens, o tingnan ang source repository.",
      ceb: "Pagsugod sa giya sa implementasyon, susiha ang live design tokens, o tan-awa ang source repository.",
      ilo: "Mangrugi iti pagsurotan ti implementasion, sukisoken dagiti live design token, wenno kitaen ti source repository.",
      hil: "Magsugod sa giya sa implementasyon, usisaa ang live design tokens, ukon lantawa ang source repository.",
      bik: "Magpuon sa giya sa implementasyon, suriin an live design tokens, o hilingon an source repository.",
      war: "Pagtikang ha giya ha implementasyon, usisaa an live design tokens, o kitaa an source repository.",
      pam: "Magsimula king giya king implementasyun, suryan deng live design tokens, o lawen ing source repository."
    },
    "GitHub Repository": { fil: "GitHub Repository", ceb: "GitHub Repository", ilo: "GitHub Repository", hil: "GitHub Repository", bik: "GitHub Repository", war: "GitHub Repository", pam: "GitHub Repository" },

    // Sidebar, Mobile Nav, Page Headers & Contextual Do's & Don'ts
    "Welcome": { fil: "Maligayang Pagdating", ceb: "Maayong Pag-abot", ilo: "Naragsak a Panagsangbay", hil: "Maayong Pag-abot", bik: "Maogmang Pag-abot", war: "Maupay nga Pag-abot", pam: "Malaus Ko Pu" },
    "Start": { fil: "Simula", ceb: "Sugod", ilo: "Rugi", hil: "Sugod", bik: "Puon", war: "Tikang", pam: "Simula" },
    "Patterns": { fil: "Mga Pattern", ceb: "Mga Pattern", ilo: "Dagiti Pattern", hil: "Mga Pattern", bik: "Mga Pattern", war: "Mga Pattern", pam: "Deng Pattern" },
    "Inputs": { fil: "Mga Input", ceb: "Mga Input", ilo: "Dagiti Input", hil: "Mga Input", bik: "Mga Input", war: "Mga Input", pam: "Deng Input" },
    "Home": { fil: "Tahanan", ceb: "Balay", ilo: "Pagtaengan", hil: "Balay", bik: "Harong", war: "Balay", pam: "Bale" },
    "Styles": { fil: "Estilo", ceb: "Estilo", ilo: "Estilo", hil: "Estilo", bik: "Estilo", war: "Estilo", pam: "Estilu" },
    "Menu": { fil: "Menu", ceb: "Menu", ilo: "Menu", hil: "Menu", bik: "Menu", war: "Menu", pam: "Menu" },
    "Icons.": { fil: "Mga Icon.", ceb: "Mga Icon.", ilo: "Dagiti Icon.", hil: "Mga Icon.", bik: "Mga Icon.", war: "Mga Icon.", pam: "Deng Icon." },
    "UX Writing & Content": { fil: "UX Writing at Nilalaman", ceb: "UX Writing ug Sulod", ilo: "UX Writing ken Linaon", hil: "UX Writing kag Unod", bik: "UX Writing asin Laog", war: "UX Writing ngan Sulod", pam: "UX Writing at Laman" },
    "UX Writing & Content.": { fil: "UX Writing at Nilalaman.", ceb: "UX Writing ug Sulod.", ilo: "UX Writing ken Linaon.", hil: "UX Writing kag Unod.", bik: "UX Writing asin Laog.", war: "UX Writing ngan Sulod.", pam: "UX Writing at Laman." },
    "Accessible Primitives": { fil: "Aksesibleng Primitive", ceb: "Aksesibleng Primitive", ilo: "Aksesible a Primitive", hil: "Aksesible nga Primitive", bik: "Aksesibleng Primitive", war: "Aksesible nga Primitive", pam: "Aksesibleng Primitive" },
    "Civic Portal Kit": { fil: "Civic Portal Kit", ceb: "Civic Portal Kit", ilo: "Civic Portal Kit", hil: "Civic Portal Kit", bik: "Civic Portal Kit", war: "Civic Portal Kit", pam: "Civic Portal Kit" },
    "Data Display & Workspace": { fil: "Pagpapakita ng Datos at Workspace", ceb: "Pagpakita sa Datos ug Workspace", ilo: "Panagipakita ti Datos ken Workspace", hil: "Pagpakita sang Datos kag Workspace", bik: "Pagpahiling kan Datos asin Workspace", war: "Pagpakita han Datos ngan Workspace", pam: "Pamagpakit Datos at Workspace" },
    "Adaptive Effects": { fil: "Mga Adaptive Effect", ceb: "Mga Adaptive Effect", ilo: "Dagiti Adaptive Effect", hil: "Mga Adaptive Effect", bik: "Mga Adaptive Effect", war: "Mga Adaptive Effect", pam: "Deng Adaptive Effect" },
    "Motion Vault": { fil: "Motion Vault", ceb: "Motion Vault", ilo: "Motion Vault", hil: "Motion Vault", bik: "Motion Vault", war: "Motion Vault", pam: "Motion Vault" },
    "Forms, Auth & Upload": { fil: "Form, Auth at Upload", ceb: "Form, Auth ug Upload", ilo: "Form, Auth ken Upload", hil: "Form, Auth kag Upload", bik: "Form, Auth asin Upload", war: "Form, Auth ngan Upload", pam: "Form, Auth at Upload" },
    "Enterprise & Civic Flows": { fil: "Enterprise at Daloy ng Gobyerno", ceb: "Enterprise ug Dagan sa Gobyerno", ilo: "Enterprise ken Taray ti Gobierno", hil: "Enterprise kag Dalagan sang Gobyerno", bik: "Enterprise asin Daloy kan Gobyerno", war: "Enterprise ngan Dalagan han Gobyerno", pam: "Enterprise at Agos ning Gubyernu" },
    "Layout, Text & A11y": { fil: "Layout, Teksto at A11y", ceb: "Layout, Teksto ug A11y", ilo: "Layout, Teksto ken A11y", hil: "Layout, Teksto kag A11y", bik: "Layout, Teksto asin A11y", war: "Layout, Teksto ngan A11y", pam: "Layout, Tekstu at A11y" },
    "Do": { fil: "Dapat", ceb: "Angay", ilo: "Rumbeng", hil: "Dapat", bik: "Dapat", war: "Angay", pam: "Dapat" },
    "Don't": { fil: "Hindi Dapat", ceb: "Dili Angay", ilo: "Saan a Rumbeng", hil: "Indi Dapat", bik: "Dai Dapat", war: "Diri Angay", pam: "E Dapat" },

    // Inner Page Titles & Section Headings (All 8 Philippine Languages)
    "Primitives.": { fil: "Mga Primitive.", ceb: "Mga Primitive.", ilo: "Dagiti Primitive.", hil: "Mga Primitive.", bik: "Mga Primitive.", war: "Mga Primitive.", pam: "Deng Primitive." },
    "Civic Portal Kit.": { fil: "Civic Portal Kit.", ceb: "Civic Portal Kit.", ilo: "Civic Portal Kit.", hil: "Civic Portal Kit.", bik: "Civic Portal Kit.", war: "Civic Portal Kit.", pam: "Civic Portal Kit." },
    "Forms, Auth & Upload.": { fil: "Form, Auth at Upload.", ceb: "Form, Auth ug Upload.", ilo: "Form, Auth ken Upload.", hil: "Form, Auth kag Upload.", bik: "Form, Auth asin Upload.", war: "Form, Auth ngan Upload.", pam: "Form, Auth at Upload." },
    "Data Display & Workspace.": { fil: "Pagpapakita ng Datos at Workspace.", ceb: "Pagpakita sa Datos ug Workspace.", ilo: "Panagipakita ti Datos ken Workspace.", hil: "Pagpakita sang Datos kag Workspace.", bik: "Pagpahiling kan Datos asin Workspace.", war: "Pagpakita han Datos ngan Workspace.", pam: "Pamagpakit Datos at Workspace." },
    "Enterprise & Civic Flows.": { fil: "Enterprise at Daloy ng Gobyerno.", ceb: "Enterprise ug Dagan sa Gobyerno.", ilo: "Enterprise ken Taray ti Gobierno.", hil: "Enterprise kag Dalagan sang Gobyerno.", bik: "Enterprise asin Daloy kan Gobyerno.", war: "Enterprise ngan Dalagan han Gobyerno.", pam: "Enterprise at Agos ning Gubyernu." },
    "Effects & Models.": { fil: "Mga Epekto at Modelo.", ceb: "Mga Epekto ug Modelo.", ilo: "Dagiti Epekto ken Modelo.", hil: "Mga Epekto kag Modelo.", bik: "Mga Epekto asin Modelo.", war: "Mga Epekto ngan Modelo.", pam: "Deng Epekto at Modelu." },
    "Motion Vault.": { fil: "Motion Vault.", ceb: "Motion Vault.", ilo: "Motion Vault.", hil: "Motion Vault.", bik: "Motion Vault.", war: "Motion Vault.", pam: "Motion Vault." },
    "Developer Guide.": { fil: "Gabay ng Developer.", ceb: "Giya sa Developer.", ilo: "Pagsurotan ti Developer.", hil: "Giya sang Developer.", bik: "Giya kan Developer.", war: "Giya han Developer.", pam: "Giya ning Developer." },
    "Layout, Text & A11y.": { fil: "Layout, Teksto at A11y.", ceb: "Layout, Teksto ug A11y.", ilo: "Layout, Teksto ken A11y.", hil: "Layout, Teksto kag A11y.", bik: "Layout, Teksto asin A11y.", war: "Layout, Teksto ngan A11y.", pam: "Layout, Tekstu at A11y." },
    "12-Step Custom Color Scales": { fil: "12-Hakbang na Iskala ng Kulay", ceb: "12-Lakang nga Iskala sa Kolor", ilo: "12-Addang nga Iskala ti Maris", hil: "12-Tikang nga Iskala sang Duag", bik: "12-Lakang na Iskala nin Kolor", war: "12-Pitad nga Iskala han Kolor", pam: "12-Takbang a Iskala ning Kule" },
    "Semantic Color Tokens (Light & Dark)": { fil: "Semantikong Token ng Kulay (Maliwanag at Madilim)", ceb: "Semantikong Token sa Kolor (Hayag ug Ngitngit)", ilo: "Semantiko a Token ti Maris (Nalawag ken Nasipnget)", hil: "Semantiko nga Token sang Duag (Sanag kag Dulom)", bik: "Semantikong Token nin Kolor (Maliwanag asin Madiklom)", war: "Semantiko nga Token han Kolor (Lamrag ngan Madulom)", pam: "Semantikong Token ning Kule (Masala at Madalumdum)" },
    "Surface Layer Order (No Drop Shadows)": { fil: "Ayos ng mga Layer (Walang Drop Shadow)", ceb: "Han-ay sa mga Layer (Walay Drop Shadow)", ilo: "Urnos dagiti Layer (Awan ti Drop Shadow)", hil: "Pasunod sang mga Layer (Wala Drop Shadow)", bik: "Orden kan mga Layer (Mayong Drop Shadow)", war: "Han-ay han mga Layer (Waray Drop Shadow)", pam: "Ayus dareng Layer (Alang Drop Shadow)" },
    "Corner Radius Rules": { fil: "Mga Panuntunan sa Corner Radius", ceb: "Mga Lagda sa Corner Radius", ilo: "Pagannurotan iti Corner Radius", hil: "Mga Talaksan sa Corner Radius", bik: "Mga Pamantayan sa Corner Radius", war: "Mga Surundon ha Corner Radius", pam: "Deng Pamantayan king Corner Radius" },
    "Spacing Scale (Base 4px)": { fil: "Iskala ng Espasyo (Base 4px)", ceb: "Iskala sa Espasyo (Base 4px)", ilo: "Iskala ti Espasio (Base 4px)", hil: "Iskala sang Espasyo (Base 4px)", bik: "Iskala nin Espasyo (Base 4px)", war: "Iskala han Espasyo (Base 4px)", pam: "Iskala ning Espasyu (Base 4px)" },
    "Responsive Breakpoints & Grid": { fil: "Responsive Breakpoint at Grid", ceb: "Responsive Breakpoint ug Grid", ilo: "Responsive Breakpoint ken Grid", hil: "Responsive Breakpoint kag Grid", bik: "Responsive Breakpoint asin Grid", war: "Responsive Breakpoint ngan Grid", pam: "Responsive Breakpoint at Grid" },
    "Button Groups, Split Button & Extended FAB": { fil: "Grupo ng Pindutan, Split Button at Extended FAB", ceb: "Grupo sa Butones, Split Button ug Extended FAB", ilo: "Grupo ti Buton, Split Button ken Extended FAB", hil: "Grupo sang Buton, Split Button kag Extended FAB", bik: "Grupo nin Buton, Split Button asin Extended FAB", war: "Grupo han Buton, Split Button ngan Extended FAB", pam: "Grupu dareng Butones, Split Button at Extended FAB" },
    "Official Republic Banner (Light & Dark)": { fil: "Opisyal na Banner ng Republika (Maliwanag at Madilim)", ceb: "Opisyal nga Banner sa Republika (Hayag ug Ngitngit)", ilo: "Opisial a Banner ti Republika (Nalawag ken Nasipnget)", hil: "Opisyal nga Banner sang Republika (Sanag kag Dulom)", bik: "Opisyal na Banner kan Republika (Maliwanag asin Madiklom)", war: "Opisyal nga Banner han Republika (Lamrag ngan Madulom)", pam: "Opisyal a Banner ning Republika (Masala at Madalumdum)" },
    "Common Product Team Questions": { fil: "Karaniwang Tanong ng Product Team", ceb: "Kasagarang Pangutana sa Product Team", ilo: "Kadawyan a Saludsod ti Product Team", hil: "Masami nga Pamangkot sang Product Team", bik: "Karaniwang Hapot kan Product Team", war: "Kasagaran nga Pakiana han Product Team", pam: "Karaniwang Kutang ning Product Team" },
    "Translucent Glass Materials (Light & Dark)": { fil: "Malinaw na Salaming Materyales (Maliwanag at Madilim)", ceb: "Tin-aw nga Bildong Materyales (Hayag ug Ngitngit)", ilo: "Nalawag a Sarming a Materyales (Nalawag ken Nasipnget)", hil: "Tin-aw nga Salamin nga Materyales (Sanag kag Dulom)", bik: "Malinaw na Salming na Materyales (Maliwanag asin Madiklom)", war: "Tin-aw nga Salamin nga Materyales (Lamrag ngan Madulom)", pam: "Malino a Salaming Materyales (Masala at Madalumdum)" },
    "Adaptive Solid Surface Stack": { fil: "Adaptive na Solid Surface Stack", ceb: "Adaptive nga Solid Surface Stack", ilo: "Adaptive a Solid Surface Stack", hil: "Adaptive nga Solid Surface Stack", bik: "Adaptive na Solid Surface Stack", war: "Adaptive nga Solid Surface Stack", pam: "Adaptive a Solid Surface Stack" },
    "Dialogs, Sheets & Side Drawers": { fil: "Mga Dialog, Sheet at Side Drawer", ceb: "Mga Dialog, Sheet ug Side Drawer", ilo: "Dagiti Dialog, Sheet ken Side Drawer", hil: "Mga Dialog, Sheet kag Side Drawer", bik: "Mga Dialog, Sheet asin Side Drawer", war: "Mga Dialog, Sheet ngan Side Drawer", pam: "Deng Dialog, Sheet at Side Drawer" },
    "When to Use Each Overlay": { fil: "Kailan Gagamitin ang Bawat Overlay", ceb: "Kanus-a Gamiton ang Matag Overlay", ilo: "Kaano nga Usaren ti Tunggal Overlay", hil: "San-o Gamiton ang Kada Overlay", bik: "Nuarin Gagamiton an Lambang Overlay", war: "San-o Gagamiton an Kada Overlay", pam: "Kapilan Gamitan ing Balang Overlay" },
    "Scoped Instant Search": { fil: "Mabilisang Paghahanap ayon sa Saklaw", ceb: "Dali nga Pangita sumala sa Sakop", ilo: "Daras a Panagbirok segun iti Sakop", hil: "Madasig nga Pagpangita suno sa Sakop", bik: "Marikas na Paghanap susog sa Sakop", war: "Madali nga Pamiling sumala ha Sakop", pam: "Mabilis a Pamanyaliksik agpang king Sakup" },
    "Breadcrumbs": { fil: "Breadcrumbs", ceb: "Breadcrumbs", ilo: "Breadcrumbs", hil: "Breadcrumbs", bik: "Breadcrumbs", war: "Breadcrumbs", pam: "Breadcrumbs" },
    "Pagination": { fil: "Pagpapahina", ceb: "Pagpahina", ilo: "Panagpanid", hil: "Pagpahina", bik: "Pagpahina", war: "Pagpahina", pam: "Pamagpahina" },
    "Empty State & Error Recovery": { fil: "Walang Laman at Pagbawi sa Error", ceb: "Walay Sulod ug Pagbawi sa Error", ilo: "Awan Linaon ken Panagsubli manipud Error", hil: "Wala Unod kag Pagbawi sa Error", bik: "Mayong Laog asin Pagbawi sa Error", war: "Waray Sulod ngan Pagbawi ha Error", pam: "Alang Laman at Pamagbawi king Error" },
    "Interactive Citizen Input Patterns": { fil: "Interactive na Input para sa Mamamayan", ceb: "Interactive nga Input sa Katawhan", ilo: "Interactive nga Input ti Umili", hil: "Interactive nga Input sang Pumuluyo", bik: "Interactive na Input kan Namamanwaan", war: "Interactive nga Input han Katawhan", pam: "Interactive a Input para kareng Memalen" },
    "Modality Standards": { fil: "Pamantayan sa Input Modality", ceb: "Sumbanan sa Input Modality", ilo: "Pagannurotan ti Input Modality", hil: "Talaksan sang Input Modality", bik: "Pamantayan sa Input Modality", war: "Surundon han Input Modality", pam: "Pamantayan king Input Modality" },
    "Processing Beam Card": { fil: "Processing Beam Card", ceb: "Processing Beam Card", ilo: "Processing Beam Card", hil: "Processing Beam Card", bik: "Processing Beam Card", war: "Processing Beam Card", pam: "Processing Beam Card" },
    "Generative Streaming Response": { fil: "Streaming na Tugon ng AI", ceb: "Streaming nga Tubag sa AI", ilo: "Streaming a Sungbat ti AI", hil: "Streaming nga Sabat sang AI", bik: "Streaming na Simbag kan AI", war: "Streaming nga Baton han AI", pam: "Streaming a Pakibat ning AI" },
    "Keyboard Interactions": { fil: "Interaksyon sa Keyboard", ceb: "Interaksyon sa Keyboard", ilo: "Interaksion iti Keyboard", hil: "Interaksyon sa Keyboard", bik: "Interaksyon sa Keyboard", war: "Interaksyon ha Keyboard", pam: "Interaksyun king Keyboard" },
    "Live Philippine Date, 4-City Weather & Global FX": { fil: "Live na Petsa sa Pilipinas, Panahon sa 4 Lungsod at Global FX", ceb: "Live nga Petsa sa Pilipinas, Panahon sa 4 Siyudad ug Global FX", ilo: "Live a Petsa ti Pilipinas, Panawen iti 4 Siudad ken Global FX", hil: "Live nga Petsa sang Pilipinas, Panahon sa 4 Siyudad kag Global FX", bik: "Live na Petsa sa Pilipinas, Panahon sa 4 Siyudad asin Global FX", war: "Live nga Petsa ha Pilipinas, Panahon ha 4 Syudad ngan Global FX", pam: "Live a Petsa king Pilipinas, Panaun kareng 4 Siyudad at Global FX" },
    "Searchable Government Services Directory": { fil: "Direktoryo ng mga Serbisyo ng Gobyerno", ceb: "Direktoryo sa mga Serbisyo sa Gobyerno", ilo: "Direktorio dagiti Serbisio ti Gobierno", hil: "Direktoryo sang mga Serbisyo sang Gobyerno", bik: "Direktoryo kan mga Serbisyo kan Gobyerno", war: "Direktoryo han mga Serbisyo han Gobyerno", pam: "Direktoryu dareng Serbisyu ning Gubyernu" },
    "Emergency & Citizen Hotlines (Click to Copy)": { fil: "Mga Hotline sa Emerhensya (I-click para Kopyahin)", ceb: "Mga Hotline sa Emerhensya (I-click aron Kopyahon)", ilo: "Dagiti Hotline ti Emerhensia (I-click tapno Kopiaen)", hil: "Mga Hotline sa Emerhensya (I-click agud Kopyahon)", bik: "Mga Hotline sa Emerhensya (I-click tanganing Kopyahon)", war: "Mga Hotline ha Emerhensya (I-click basi Kopyahon)", pam: "Deng Hotline king Emerhensya (I-click ban Kopyan)" },
    "Transparency & Budget Tracker": { fil: "Tagasubaybay ng Badyet at Transparency", ceb: "Tracker sa Badyet ug Transparency", ilo: "Mangibantay ti Badyet ken Transparency", hil: "Tracker sang Badyet kag Transparency", bik: "Tagasubaybay kan Badyet asin Transparency", war: "Tracker han Badyet ngan Transparency", pam: "Tagasubaybay ning Badyet at Transparency" },
    "Multi-Step Application Wizard": { fil: "Hakbang-hakbang na Aplikasyon", ceb: "Lakang-lakang nga Aplikasyon", ilo: "Addang-addang nga Aplikasion", hil: "Tikang-tikang nga Aplikasyon", bik: "Lakang-lakang na Aplikasyon", war: "Pitad-pitad nga Aplikasyon", pam: "Takbang-takbang a Aplikasyun" },
    "Notification Inbox": { fil: "Inbox ng mga Abiso", ceb: "Inbox sa mga Pahibalo", ilo: "Inbox dagiti Pakaammo", hil: "Inbox sang mga Pahibalo", bik: "Inbox kan mga Paisi", war: "Inbox han mga Pahibaro", pam: "Inbox dareng Pabalu" },
    "KPI Metric Cards": { fil: "Mga Card ng KPI Metric", ceb: "Mga Card sa KPI Metric", ilo: "Dagiti Card ti KPI Metric", hil: "Mga Card sang KPI Metric", bik: "Mga Card kan KPI Metric", war: "Mga Card han KPI Metric", pam: "Deng Card ning KPI Metric" },
    "Data Privacy Consent Banner (RA 10173)": { fil: "Banner ng Pahintulot sa Data Privacy (RA 10173)", ceb: "Banner sa Pagtugot sa Data Privacy (RA 10173)", ilo: "Banner ti Pammalubos iti Data Privacy (RA 10173)", hil: "Banner sang Pahanugot sa Data Privacy (RA 10173)", bik: "Banner kan Pagtugot sa Data Privacy (RA 10173)", war: "Banner han Pagtugot ha Data Privacy (RA 10173)", pam: "Banner ning Kapahintulutan king Data Privacy (RA 10173)" },
    "Workspace & Productivity Components": { fil: "Mga Component ng Workspace at Produktibidad", ceb: "Mga Component sa Workspace ug Produktibidad", ilo: "Dagiti Component ti Workspace ken Produktibidad", hil: "Mga Component sang Workspace kag Produktibidad", bik: "Mga Component kan Workspace asin Produktibidad", war: "Mga Component han Workspace ngan Produktibidad", pam: "Deng Component ning Workspace at Produktibidad" },
    "Interactive Sortable Data Table": { fil: "Interactive na Talahanayan ng Datos", ceb: "Interactive nga Talaan sa Datos", ilo: "Interactive a Tabla ti Datos", hil: "Interactive nga Talaan sang Datos", bik: "Interactive na Talaan kan Datos", war: "Interactive nga Talaan han Datos", pam: "Interactive a Talaan ning Datos" },
    "Page Helpfulness Feedback": { fil: "Tugon kung Nakatulong ang Pahina", ceb: "Tubag kon Nakatabang ang Panid", ilo: "Sungbat no Nakatulong ti Panid", hil: "Sabat kon Nakabulig ang Pahina", bik: "Simbag kun Nakatabang an Pahina", war: "Baton kon Nakabulig an Pahina", pam: "Pakibat nung Mekasaup ing Pahina" },
    "UI Effect Libraries": { fil: "Mga UI Effect Library", ceb: "Mga UI Effect Library", ilo: "Dagiti UI Effect Library", hil: "Mga UI Effect Library", bik: "Mga UI Effect Library", war: "Mga UI Effect Library", pam: "Deng UI Effect Library" },
    "On-Device Adaptive Models": { fil: "Mga On-Device Adaptive Model", ceb: "Mga On-Device Adaptive Model", ilo: "Dagiti On-Device Adaptive Model", hil: "Mga On-Device Adaptive Model", bik: "Mga On-Device Adaptive Model", war: "Mga On-Device Adaptive Model", pam: "Deng On-Device Adaptive Model" },
    "Kinetic Typography & Numeric Roll": { fil: "Kinetic Typography at Numeric Roll", ceb: "Kinetic Typography ug Numeric Roll", ilo: "Kinetic Typography ken Numeric Roll", hil: "Kinetic Typography kag Numeric Roll", bik: "Kinetic Typography asin Numeric Roll", war: "Kinetic Typography ngan Numeric Roll", pam: "Kinetic Typography at Numeric Roll" },
    "Cursor Trail & Particle Atmosphere": { fil: "Cursor Trail at Particle Atmosphere", ceb: "Cursor Trail ug Particle Atmosphere", ilo: "Cursor Trail ken Particle Atmosphere", hil: "Cursor Trail kag Particle Atmosphere", bik: "Cursor Trail asin Particle Atmosphere", war: "Cursor Trail ngan Particle Atmosphere", pam: "Cursor Trail at Particle Atmosphere" },
    "Stacking Deck & 3D Orbit Slider": { fil: "Stacking Deck at 3D Orbit Slider", ceb: "Stacking Deck ug 3D Orbit Slider", ilo: "Stacking Deck ken 3D Orbit Slider", hil: "Stacking Deck kag 3D Orbit Slider", bik: "Stacking Deck asin 3D Orbit Slider", war: "Stacking Deck ngan 3D Orbit Slider", pam: "Stacking Deck at 3D Orbit Slider" },
    "Transitions, Loaders & 3D Flip": { fil: "Mga Transition, Loader at 3D Flip", ceb: "Mga Transition, Loader ug 3D Flip", ilo: "Dagiti Transition, Loader ken 3D Flip", hil: "Mga Transition, Loader kag 3D Flip", bik: "Mga Transition, Loader asin 3D Flip", war: "Mga Transition, Loader ngan 3D Flip", pam: "Deng Transition, Loader at 3D Flip" },
    "1. Load Tokens & Component Styles": { fil: "1. I-load ang mga Token at Estilo ng Component", ceb: "1. I-load ang mga Token ug Estilo sa Component", ilo: "1. I-load dagiti Token ken Estilo ti Component", hil: "1. I-load ang mga Token kag Estilo sang Component", bik: "1. I-load an mga Token asin Estilo kan Component", war: "1. I-load an mga Token ngan Estilo han Component", pam: "1. I-load deng Token at Estilu ning Component" },
    "2. Framework & Tailwind v4 Integration": { fil: "2. Integrasyon sa Framework at Tailwind v4", ceb: "2. Integrasyon sa Framework ug Tailwind v4", ilo: "2. Integrasion iti Framework ken Tailwind v4", hil: "2. Integrasyon sa Framework kag Tailwind v4", bik: "2. Integrasyon sa Framework asin Tailwind v4", war: "2. Integrasyon ha Framework ngan Tailwind v4", pam: "2. Integrasyun king Framework at Tailwind v4" },
    "3. Semantic Tokens & Production Checklist": { fil: "3. Semantikong Token at Production Checklist", ceb: "3. Semantikong Token ug Production Checklist", ilo: "3. Semantiko a Token ken Production Checklist", hil: "3. Semantiko nga Token kag Production Checklist", bik: "3. Semantikong Token asin Production Checklist", war: "3. Semantiko nga Token ngan Production Checklist", pam: "3. Semantikong Token at Production Checklist" },
    "4 Civic Voice & Tone Principles": { fil: "4 Prinsipyo sa Boses at Tono ng Serbisyo", ceb: "4 Prinsipyo sa Tingog ug Tono sa Serbisyo", ilo: "4 Prinsipio ti Timek ken Tono ti Serbisio", hil: "4 Prinsipyo sang Tingog kag Tono sang Serbisyo", bik: "4 Prinsipyo kan Tingog asin Tono kan Serbisyo", war: "4 Prinsipyo han Tingog ngan Tono han Serbisyo", pam: "4 Prinsipyu ning Siwala at Tonu ning Serbisyu" },
    "Before & After Microcopy": { fil: "Bago at Pagkatapos ng Microcopy", ceb: "Sa Wala pa ug Human sa Microcopy", ilo: "Sakbay ken Kalpasan ti Microcopy", hil: "Antes kag Pagkatapos sang Microcopy", bik: "Bago asin Pagkatapos kan Microcopy", war: "Antes ngan Kahuman han Microcopy", pam: "Bayu at Kayari ning Microcopy" },
    "Interactive TextWithHighlight & Flex Primitive": { fil: "Interactive na TextWithHighlight at Flex Primitive", ceb: "Interactive nga TextWithHighlight ug Flex Primitive", ilo: "Interactive a TextWithHighlight ken Flex Primitive", hil: "Interactive nga TextWithHighlight kag Flex Primitive", bik: "Interactive na TextWithHighlight asin Flex Primitive", war: "Interactive nga TextWithHighlight ngan Flex Primitive", pam: "Interactive a TextWithHighlight at Flex Primitive" },
    "Theming & Accessibility Helpers": { fil: "Mga Helper sa Tema at Aksesibilidad", ceb: "Mga Helper sa Tema ug Aksesibilidad", ilo: "Dagiti Helper ti Tema ken Aksesibilidad", hil: "Mga Helper sang Tema kag Aksesibilidad", bik: "Mga Helper sa Tema asin Aksesibilidad", war: "Mga Helper ha Tema ngan Aksesibilidad", pam: "Deng Helper king Tema at Aksesibilidad" },
    "Guides Library": { fil: "Aklatan ng mga Gabay", ceb: "Librarya sa mga Giya", ilo: "Libraria dagiti Pagsurotan", hil: "Librarya sang mga Giya", bik: "Librarya kan mga Giya", war: "Librarya han mga Giya", pam: "Aklatan ding Gabay" },
    "Guides Library.": { fil: "Aklatan ng mga Gabay.", ceb: "Librarya sa mga Giya.", ilo: "Libraria dagiti Pagsurotan.", hil: "Librarya sang mga Giya.", bik: "Librarya kan mga Giya.", war: "Librarya han mga Giya.", pam: "Aklatan ding Gabay." },
    "AI-Ready Roadmap": { fil: "Roadmap na Handa sa AI", ceb: "Roadmap nga Andam sa AI", ilo: "Roadmap a Nakasagana iti AI", hil: "Roadmap nga Handa sa AI", bik: "Roadmap na Handa sa AI", war: "Roadmap nga Andam ha AI", pam: "Roadmap a Makasadyang AI" },
    "AI-Ready Roadmap.": { fil: "Roadmap na Handa sa AI.", ceb: "Roadmap nga Andam sa AI.", ilo: "Roadmap a Nakasagana iti AI.", hil: "Roadmap nga Handa sa AI.", bik: "Roadmap na Handa sa AI.", war: "Roadmap nga Andam ha AI.", pam: "Roadmap a Makasadyang AI." },
    "Design System Goals": { fil: "Mga Layunin ng Design System", ceb: "Mga Tumong sa Design System", ilo: "Dagiti Panggep ti Design System", hil: "Mga Tinutuyo sang Design System", bik: "Mga Katuyohan kan Design System", war: "Mga Panuyo han Design System", pam: "Deng Layunin ning Design System" },
    "Design System Goals.": { fil: "Mga Layunin ng Design System.", ceb: "Mga Tumong sa Design System.", ilo: "Dagiti Panggep ti Design System.", hil: "Mga Tinutuyo sang Design System.", bik: "Mga Katuyohan kan Design System.", war: "Mga Panuyo han Design System.", pam: "Deng Layunin ning Design System." },
    "Borders & Radii": { fil: "Mga Hangganan at Radius", ceb: "Mga Utlanan ug Radius", ilo: "Dagiti Pagbeddengan ken Radius", hil: "Mga Dulunan kag Radius", bik: "Mga Hangganan asin Radius", war: "Mga Katubtuban ngan Radius", pam: "Deng Hangganan at Radius" },
    "Borders & Radii.": { fil: "Mga Hangganan at Radius.", ceb: "Mga Utlanan ug Radius.", ilo: "Dagiti Pagbeddengan ken Radius.", hil: "Mga Dulunan kag Radius.", bik: "Mga Hangganan asin Radius.", war: "Mga Katubtuban ngan Radius.", pam: "Deng Hangganan at Radius." },
    "Elevation & Planes": { fil: "Elebasyon at mga Antas", ceb: "Elebasyon ug mga Antas", ilo: "Elebasion ken dagiti Tukad", hil: "Elebasyon kag mga Antas", bik: "Elebasyon asin mga Antas", war: "Elebasyon ngan mga Antas", pam: "Elebasyun at deng Antas" },
    "Motion & Density": { fil: "Galaw at Densidad", ceb: "Lihok ug Densidad", ilo: "Garaw ken Densidad", hil: "Hulag kag Densidad", bik: "Hiro asin Densidad", war: "Gi-os ngan Densidad", pam: "Galo at Densidad" },
    "Navigation Bars & Rails": { fil: "Mga Bar at Rail ng Nabigasyon", ceb: "Mga Bar ug Rail sa Nabigasyon", ilo: "Dagiti Bar ken Rail ti Nabigasion", hil: "Mga Bar kag Rail sang Nabigasyon", bik: "Mga Bar asin Rail kan Nabigasyon", war: "Mga Bar ngan Rail han Nabigasyon", pam: "Deng Bar at Rail ning Nabigasyun" },
    "Date, Time & Pickers": { fil: "Petsa, Oras at mga Picker", ceb: "Petsa, Oras ug mga Picker", ilo: "Petsa, Oras ken dagiti Picker", hil: "Petsa, Oras kag mga Picker", bik: "Petsa, Oras asin mga Picker", war: "Petsa, Oras ngan mga Picker", pam: "Petsa, Oras at deng Picker" },
    "Badges, Avatars & Progress": { fil: "Mga Badge, Avatar at Progreso", ceb: "Mga Badge, Avatar ug Progreso", ilo: "Dagiti Badge, Avatar ken Progreso", hil: "Mga Badge, Avatar kag Progreso", bik: "Mga Badge, Avatar asin Progreso", war: "Mga Badge, Avatar ngan Progreso", pam: "Deng Badge, Avatar at Progresu" },
    "AttentionBox & Tooltips": { fil: "AttentionBox at mga Tooltip", ceb: "AttentionBox ug mga Tooltip", ilo: "AttentionBox ken dagiti Tooltip", hil: "AttentionBox kag mga Tooltip", bik: "AttentionBox asin mga Tooltip", war: "AttentionBox ngan mga Tooltip", pam: "AttentionBox at deng Tooltip" },
    "Tables & Batch Toolbars": { fil: "Mga Talahanayan at Batch Toolbar", ceb: "Mga Talaan ug Batch Toolbar", ilo: "Dagiti Lamisaan ken Batch Toolbar", hil: "Mga Talaan kag Batch Toolbar", bik: "Mga Talaan asin Batch Toolbar", war: "Mga Talaan ngan Batch Toolbar", pam: "Deng Talaan at Batch Toolbar" },
    "Menus, Context & Popovers": { fil: "Mga Menu, Konteksto at Popover", ceb: "Mga Menu, Konteksto ug Popover", ilo: "Dagiti Menu, Konteksto ken Popover", hil: "Mga Menu, Konteksto kag Popover", bik: "Mga Menu, Konteksto asin Popover", war: "Mga Menu, Konteksto ngan Popover", pam: "Deng Menu, Kontekstu at Popover" },
    "Menus, Context & Popovers.": { fil: "Mga Menu, Konteksto at Popover.", ceb: "Mga Menu, Konteksto ug Popover.", ilo: "Dagiti Menu, Konteksto ken Popover.", hil: "Mga Menu, Konteksto kag Popover.", bik: "Mga Menu, Konteksto asin Popover.", war: "Mga Menu, Konteksto ngan Popover.", pam: "Deng Menu, Kontekstu at Popover." },
    "Widgets & Live Activities": { fil: "Mga Widget at Live na Aktibidad", ceb: "Mga Widget ug Live nga Kalihokan", ilo: "Dagiti Widget ken Live nga Aktibidad", hil: "Mga Widget kag Live nga Hilikuton", bik: "Mga Widget asin Live na Aktibidad", war: "Mga Widget ngan Live nga Buruhaton", pam: "Deng Widget at Live a Aktibidad" },
    "Widgets & Live Activities.": { fil: "Mga Widget at Live na Aktibidad.", ceb: "Mga Widget ug Live nga Kalihokan.", ilo: "Dagiti Widget ken Live nga Aktibidad.", hil: "Mga Widget kag Live nga Hilikuton.", bik: "Mga Widget asin Live na Aktibidad.", war: "Mga Widget ngan Live nga Buruhaton.", pam: "Deng Widget at Live a Aktibidad." },
    "Multi-Step Wizards": { fil: "Mga Hakbang-Hakbang na Wizard", ceb: "Mga Lakang-Lakang nga Wizard", ilo: "Dagiti Addang-Addang a Wizard", hil: "Mga Tikang-Tikang nga Wizard", bik: "Mga Lakbang-Lakbang na Wizard", war: "Mga Lakang-Lakang nga Wizard", pam: "Deng Taki-Taki a Wizard" },
    "Empty, Error & Offline": { fil: "Walang Laman, Error at Offline", ceb: "Walay Sulod, Error ug Offline", ilo: "Awan Nagyan, Error ken Offline", hil: "Wala Sulod, Error kag Offline", bik: "Mayong Laog, Error asin Offline", war: "Waray Sulod, Error ngan Offline", pam: "Alang Laman, Error at Offline" },
    "Pointer, Focus & Shortcuts": { fil: "Pointer, Focus at mga Shortcut", ceb: "Pointer, Focus ug mga Shortcut", ilo: "Pointer, Focus ken dagiti Shortcut", hil: "Pointer, Focus kag mga Shortcut", bik: "Pointer, Focus asin mga Shortcut", war: "Pointer, Focus ngan mga Shortcut", pam: "Pointer, Focus at deng Shortcut" },
    "PH Masks & Validation": { fil: "PH Format at Balidasyon", ceb: "PH Format ug Balidasyon", ilo: "PH Format ken Balidasion", hil: "PH Format kag Balidasyon", bik: "PH Format asin Balidasyon", war: "PH Format ngan Balidasyon", pam: "PH Format at Balidasyun" },
    "Gestures & Touch Targets": { fil: "Mga Kumpas at Touch Target", ceb: "Mga Lihok ug Touch Target", ilo: "Dagiti Senias ken Touch Target", hil: "Mga Hulag kag Touch Target", bik: "Mga Kumpas asin Touch Target", war: "Mga Gi-os ngan Touch Target", pam: "Deng Kumpas at Touch Target" },
    "AI Context & MCP": { fil: "Konteksto ng AI at MCP", ceb: "Konteksto sa AI ug MCP", ilo: "Konteksto ti AI ken MCP", hil: "Konteksto sang AI kag MCP", bik: "Konteksto kan AI asin MCP", war: "Konteksto han AI ngan MCP", pam: "Kontekstu ning AI at MCP" },
    "AI Context & MCP.": { fil: "Konteksto ng AI at MCP.", ceb: "Konteksto sa AI ug MCP.", ilo: "Konteksto ti AI ken MCP.", hil: "Konteksto sang AI kag MCP.", bik: "Konteksto kan AI asin MCP.", war: "Konteksto han AI ngan MCP.", pam: "Kontekstu ning AI at MCP." },
    "Design Agents & Skills": { fil: "Mga Design Agent at Skill", ceb: "Mga Design Agent ug Skill", ilo: "Dagiti Design Agent ken Skill", hil: "Mga Design Agent kag Skill", bik: "Mga Design Agent asin Skill", war: "Mga Design Agent ngan Skill", pam: "Deng Design Agent at Skill" },
    "Design Agents & Skills.": { fil: "Mga Design Agent at Skill.", ceb: "Mga Design Agent ug Skill.", ilo: "Dagiti Design Agent ken Skill.", hil: "Mga Design Agent kag Skill.", bik: "Mga Design Agent asin Skill.", war: "Mga Design Agent ngan Skill.", pam: "Deng Design Agent at Skill." },
    "Design Kits & Resources": { fil: "Mga Design Kit at Sanggunian", ceb: "Mga Design Kit ug Kapanguhaan", ilo: "Dagiti Design Kit ken Rekurso", hil: "Mga Design Kit kag Kapanguhaan", bik: "Mga Design Kit asin Rekurso", war: "Mga Design Kit ngan Kapanguhaan", pam: "Deng Design Kit at Sanggunian" },
    "Design Kits & Resources.": { fil: "Mga Design Kit at Sanggunian.", ceb: "Mga Design Kit ug Kapanguhaan.", ilo: "Dagiti Design Kit ken Rekurso.", hil: "Mga Design Kit kag Kapanguhaan.", bik: "Mga Design Kit asin Rekurso.", war: "Mga Design Kit ngan Kapanguhaan.", pam: "Deng Design Kit at Sanggunian." },
    "API, Auth & Webhooks": { fil: "API, Auth at mga Webhook", ceb: "API, Auth ug mga Webhook", ilo: "API, Auth ken dagiti Webhook", hil: "API, Auth kag mga Webhook", bik: "API, Auth asin mga Webhook", war: "API, Auth ngan mga Webhook", pam: "API, Auth at deng Webhook" },
    "Storage, Security & Testing": { fil: "Imbakan, Seguridad at Pagsusuri", ceb: "Tipiganan, Seguridad ug Pagsulay", ilo: "Pagidulinan, Seguridad ken Panagsubok", hil: "Tipiganan, Seguridad kag Pagsulay", bik: "Tipiganan, Seguridad asin Pagsuri", war: "Tipiganan, Seguridad ngan Pagsulay", pam: "Imbakan, Seguridad at Pagsuri" },
    "Layer 1: Color Primitives (Tonal Reference Ramps)": { fil: "Antas 1: Mga Primitive ng Kulay (Tonal Ramps)", ceb: "Antas 1: Mga Primitive sa Kolor (Tonal Ramps)", ilo: "Tukad 1: Dagiti Primitive ti Maris (Tonal Ramps)", hil: "Antas 1: Mga Primitive sang Duag (Tonal Ramps)", bik: "Antas 1: Mga Primitive kan Kolor (Tonal Ramps)", war: "Antas 1: Mga Primitive han Kolor (Tonal Ramps)", pam: "Antas 1: Deng Primitive ning Kule (Tonal Ramps)" },
    "Layer 2: Color Semantics (Roles, Surface Containers & Dynamic Labels)": { fil: "Antas 2: Semantiko ng Kulay (Tungkulin, Surface at Label)", ceb: "Antas 2: Semantiko sa Kolor (Katungdanan, Surface ug Label)", ilo: "Tukad 2: Semantiko ti Maris (Akem, Surface ken Label)", hil: "Antas 2: Semantiko sang Duag (Katungdanan, Surface kag Label)", bik: "Antas 2: Semantiko kan Kolor (Papel, Surface asin Label)", war: "Antas 2: Semantiko han Kolor (Katungdanan, Surface ngan Label)", pam: "Antas 2: Semantiku ning Kule (Papel, Surface at Label)" },
    "Layer 1: Typography Primitives (Atomic Type Scales)": { fil: "Antas 1: Mga Primitive ng Tipograpiya", ceb: "Antas 1: Mga Primitive sa Tipograpiya", ilo: "Tukad 1: Dagiti Primitive ti Tipograpia", hil: "Antas 1: Mga Primitive sang Tipograpiya", bik: "Antas 1: Mga Primitive kan Tipograpiya", war: "Antas 1: Mga Primitive han Tipograpiya", pam: "Antas 1: Deng Primitive ning Tipograpiya" },
    "Layer 2: Typography Semantics (Dynamic Type Roles)": { fil: "Antas 2: Semantiko ng Tipograpiya (Dynamic Type)", ceb: "Antas 2: Semantiko sa Tipograpiya (Dynamic Type)", ilo: "Tukad 2: Semantiko ti Tipograpia (Dynamic Type)", hil: "Antas 2: Semantiko sang Tipograpiya (Dynamic Type)", bik: "Antas 2: Semantiko kan Tipograpiya (Dynamic Type)", war: "Antas 2: Semantiko han Tipograpiya (Dynamic Type)", pam: "Antas 2: Semantiku ning Tipograpiya (Dynamic Type)" }
  };

  // Capture original English text once on all translatable leaf elements (including <br> headings)
  const autoI18nNodes = [];
  const autoI18nSeen = new WeakSet();
  function scanAutoI18n() {
    document.querySelectorAll("h1, h2, h3, h4, p, button, a, span, th, label, strong, div.axa-kicker, div.dodont-card__label").forEach((el) => {
      if (autoI18nSeen.has(el)) return;
      if (el.closest("pre, code, script, style, select") || el.hasAttribute("data-i18n")) return;
      const onlyBrChildren = el.children.length === 0 || Array.from(el.children).every((c) => c.tagName === "BR");
      if (onlyBrChildren) {
        const orig = el.textContent.replace(/\s+/g, " ").trim();
        if (FULL_COPY_MAP[orig]) {
          autoI18nSeen.add(el);
          autoI18nNodes.push({ el, orig, origHtml: el.innerHTML });
        }
      }
    });
  }
  scanAutoI18n();

  function applyLanguage(code, silent) {
    const dict = I18N[code] || I18N.en;
    document.documentElement.setAttribute("lang", code);
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.innerHTML = dict[key];
    });
    autoI18nNodes.forEach(({ el, orig, origHtml }) => {
      if (code === "en") el.innerHTML = origHtml;
      else if (FULL_COPY_MAP[orig] && FULL_COPY_MAP[orig][code]) {
        el.textContent = FULL_COPY_MAP[orig][code];
      }
    });
    const activeCatTitle = document.querySelector(".nav-accordion.is-cat-active .nav-accordion__btn span:first-child");
    const catHeadEl = document.getElementById("sidebarCatHeading");
    if (activeCatTitle && catHeadEl) catHeadEl.textContent = activeCatTitle.textContent.trim();
    if (langSelect && langSelect.value !== code) langSelect.value = code;
    const mobLang = document.getElementById("mobileLangSelect");
    if (mobLang && mobLang.value !== code) mobLang.value = code;
    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      const isActive = btn.getAttribute("data-set-lang") === code;
      btn.style.background = isActive ? "var(--bg-blue)" : "";
      btn.style.borderColor = isActive ? "var(--bg-blue)" : "rgba(255,255,255,0.22)";
    });
    try { localStorage.setItem("bettergov_lang", code); } catch (e) { }
    if (!silent) showToast(`Language: ${dict.name}`);
  }

  if (langSelect) {
    langSelect.addEventListener("change", () => applyLanguage(langSelect.value, false));
  }
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-set-lang]");
    if (btn) applyLanguage(btn.getAttribute("data-set-lang"), false);
  });

  let savedLang = "en";
  try { savedLang = localStorage.getItem("bettergov_lang") || "en"; } catch (e) { }
  applyLanguage(savedLang, true);

  // Conversational & Interactive UI Patterns (Checklist, VoiceBeam Composer, Floating Tab Pill)
  const demoChecklist = document.getElementById("demoChecklist");
  const checklistCounter = document.getElementById("checklistCounter");
  if (demoChecklist && checklistCounter) {
    demoChecklist.addEventListener("click", (e) => {
      const row = e.target.closest("[data-check-row]");
      if (!row) return;
      row.classList.toggle("is-checked");
      const all = demoChecklist.querySelectorAll("[data-check-row]").length;
      const done = demoChecklist.querySelectorAll("[data-check-row].is-checked").length;
      checklistCounter.textContent = `${done} of ${all} done`;
    });
  }

  // Interactive Citizen Assistant Chat UI
  const composerSuggestions = document.getElementById("composerSuggestions");
  const composerForm = document.getElementById("composerForm");
  const composerInput = document.getElementById("composerInput");
  const composerThread = document.getElementById("composerThread");
  const composerStatus = document.getElementById("composerStatus");
  const composerMicBtn = document.getElementById("composerMicBtn");

  const civicReplies = {
    passport: "Book a DFA appointment at passport.gov.ph, bring your current ePassport and one valid government ID, and pay PHP 950 (regular, 10 working days) or PHP 1,200 (courtesy/expedited).",
    psa: "Your PSA Birth Certificate (Ref: BG-2026-84192) is currently In Transit via nationwide courier. Estimated delivery is within 2 working days.",
    pagasa: "PAGASA Metro Manila Advisory: Partly cloudy skies, 28C, no active Tropical Cyclone Wind Signals. Check Project NOAH for local flood hazard layers.",
    default: "I found verified guidance on BetterGov.PH. You can complete this service online with your PhilSys National ID or visit your nearest LGU Citizens Charter desk."
  };

  function sendChatMessage(text) {
    if (!text || !composerThread) return;
    const userMsg = document.createElement("div");
    userMsg.className = "bg-chat-msg bg-chat-msg--user";
    userMsg.textContent = text;
    composerThread.appendChild(userMsg);
    composerThread.scrollTop = composerThread.scrollHeight;

    if (composerStatus) composerStatus.textContent = "Responding...";
    const lower = text.toLowerCase();
    const replyText = lower.includes("passport") || lower.includes("dfa")
      ? civicReplies.passport
      : lower.includes("psa") || lower.includes("birth") || lower.includes("delivery")
        ? civicReplies.psa
        : lower.includes("pagasa") || lower.includes("storm") || lower.includes("weather")
          ? civicReplies.pagasa
          : civicReplies.default;

    const botMsg = document.createElement("div");
    botMsg.className = "bg-chat-msg bg-chat-msg--bot";
    const span = document.createElement("span");
    const cursor = document.createElement("span");
    cursor.className = "bg-stream-cursor";
    cursor.setAttribute("aria-hidden", "true");
    botMsg.appendChild(span);
    botMsg.appendChild(cursor);
    composerThread.appendChild(botMsg);
    composerThread.scrollTop = composerThread.scrollHeight;

    let idx = 0;
    const timer = setInterval(() => {
      idx += 4;
      span.textContent = replyText.slice(0, idx);
      composerThread.scrollTop = composerThread.scrollHeight;
      if (idx >= replyText.length) {
        clearInterval(timer);
        cursor.remove();
        if (composerStatus) composerStatus.textContent = "Ready";
      }
    }, 24);
  }

  if (composerForm && composerInput) {
    composerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = composerInput.value.trim();
      if (!val) return;
      composerInput.value = "";
      sendChatMessage(val);
    });
  }

  if (composerSuggestions) {
    composerSuggestions.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-prompt]");
      if (!btn) return;
      sendChatMessage(btn.dataset.prompt);
    });
  }

  if (composerMicBtn) {
    composerMicBtn.addEventListener("click", () => {
      const active = composerMicBtn.classList.toggle("is-listening");
      if (composerStatus) composerStatus.textContent = active ? "Listening..." : "Ready";
      if (active && composerInput) {
        composerInput.placeholder = "Listening... speak your question in English or Filipino";
      } else if (composerInput) {
        composerInput.placeholder = "Ask BetterGov.PH about any government service...";
      }
    });
  }

  const demoTabPill = document.getElementById("demoTabPill");
  if (demoTabPill) {
    demoTabPill.addEventListener("click", (e) => {
      const btn = e.target.closest(".bg-tab-pill__btn");
      if (!btn) return;
      demoTabPill.querySelectorAll(".bg-tab-pill__btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
    });
  }

  // Mini Listening 3D Dotted Tri-Color Orb inside the Floating AI FAB
  const fabOrbCanvas = document.getElementById("fabOrbCanvas");
  if (fabOrbCanvas && fabOrbCanvas.getContext) {
    const fCtx = fabOrbCanvas.getContext("2d");
    const fN = 48;
    const fPts = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < fN; i++) {
      const y = 1 - (i / (fN - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = golden * i;
      fPts.push({ x: Math.cos(theta) * r, y, z: Math.sin(theta) * r });
    }
    let ft = 0;
    function drawFabOrb() {
      const w = fabOrbCanvas.width;
      const h = fabOrbCanvas.height;
      fCtx.clearRect(0, 0, w, h);
      ft += 0.014;
      const cY = Math.cos(ft);
      const sY = Math.sin(ft);
      const proj = fPts.map((p) => {
        const x = p.x * cY - p.z * sY;
        const z = p.x * sY + p.z * cY;
        const radial = 1 + 0.1 * Math.sin(ft * 2.4 + p.y * 5);
        return { sx: w / 2 + x * 15 * radial, sy: h / 2 + p.y * 15 * radial, z, y: p.y };
      });
      proj.sort((a, b) => a.z - b.z);
      proj.forEach((p) => {
        const depth = (p.z + 1.2) / 2.2;
        const alpha = 0.35 + depth * 0.65;
        const band = Math.abs(p.y);
        let color = `rgba(41,110,241,${alpha})`;
        if (band < 0.28) color = `rgba(249,59,62,${alpha})`;
        else if (band < 0.56) color = `rgba(249,203,17,${alpha})`;
        fCtx.beginPath();
        fCtx.arc(p.sx, p.sy, 0.9 + depth * 1.35, 0, Math.PI * 2);
        fCtx.fillStyle = color;
        fCtx.fill();
      });
      requestAnimationFrame(drawFabOrb);
    }
    requestAnimationFrame(drawFabOrb);
  }

  const demoAiFab = document.getElementById("demoAiFab");
  if (demoAiFab) {
    demoAiFab.addEventListener("click", () => showToast("BetterGov.PH AI Assistant ready"));
  }

  // Accessible Primitives (Dropdown Menu + Keyboard Arrows, Radio Group)
  const primMenuTrigger = document.getElementById("primMenuTrigger");
  const primMenu = document.getElementById("primMenu");
  if (primMenuTrigger && primMenu) {
    const closeMenu = () => {
      primMenu.classList.remove("is-open");
      primMenuTrigger.setAttribute("aria-expanded", "false");
    };
    primMenuTrigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = primMenu.classList.toggle("is-open");
      primMenuTrigger.setAttribute("aria-expanded", String(open));
      if (open) {
        const first = primMenu.querySelector("[role='menuitem']");
        if (first) first.focus();
      }
    });
    primMenu.addEventListener("click", (e) => {
      e.stopPropagation();
      const item = e.target.closest("[role='menuitem']");
      if (item) {
        showToast(item.textContent.trim());
        closeMenu();
      }
    });
    primMenu.addEventListener("keydown", (e) => {
      const items = Array.from(primMenu.querySelectorAll("[role='menuitem']"));
      const idx = items.indexOf(document.activeElement);
      if (e.key === "ArrowDown") { e.preventDefault(); items[(idx + 1) % items.length].focus(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); items[(idx - 1 + items.length) % items.length].focus(); }
      else if (e.key === "Escape") { closeMenu(); primMenuTrigger.focus(); }
    });
    document.addEventListener("click", closeMenu);
  }

  const primRadioGroup = document.getElementById("primRadioGroup");
  if (primRadioGroup) {
    primRadioGroup.addEventListener("click", (e) => {
      const item = e.target.closest("[role='radio']");
      if (!item) return;
      primRadioGroup.querySelectorAll("[role='radio']").forEach((r) => r.setAttribute("aria-checked", "false"));
      item.setAttribute("aria-checked", "true");
    });
  }

  // --------------------------------------------------------------------------
  // BetterGov.PH Civic Portal Kit Interactive Widgets
  // --------------------------------------------------------------------------
  // 1. Live Philippine Date & Standard Time Clock (Asia/Manila)
  const pstClockEl = document.getElementById("livePstClock");
  const phDateEl = document.getElementById("livePhDate");
  function tickPst() {
    const now = new Date();
    if (phDateEl) {
      try {
        phDateEl.textContent = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Manila",
          weekday: "long",
          month: "long",
          day: "numeric",
          year: "numeric"
        }).format(now);
      } catch (e) { }
    }
    if (!pstClockEl) return;
    try {
      pstClockEl.textContent =
        new Intl.DateTimeFormat("en-PH", {
          timeZone: "Asia/Manila",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true
        }).format(now) + " PHT";
    } catch (e) {
      pstClockEl.textContent = now.toLocaleTimeString() + " PHT";
    }
  }
  tickPst();
  setInterval(tickPst, 1000);

  // 2. Real-Time 4-City Weather (Manila, Cebu, Davao, Baguio via Open-Meteo)
  const PH_CITIES = [
    { id: "manila", lat: 14.5995, lon: 120.9842 },
    { id: "cebu", lat: 10.3157, lon: 123.8854 },
    { id: "davao", lat: 7.1907, lon: 125.4553 },
    { id: "baguio", lat: 16.4023, lon: 120.596 }
  ];
  PH_CITIES.forEach((c) => {
    const el = document.getElementById(`temp-${c.id}`);
    if (!el) return;
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${c.lat}&longitude=${c.lon}&current=temperature_2m`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && data.current && typeof data.current.temperature_2m === "number") {
          el.textContent = `${Math.round(data.current.temperature_2m)}°C`;
        }
      })
      .catch(() => { });
  });

  // 3. Real-Time Global Currency -> Philippine Peso (₱) Rates (open.er-api.com)
  const FOREX_RATES = {
    USD: 58.2, EUR: 62.9, GBP: 73.8, JPY: 0.38, SGD: 43.4, AUD: 37.9,
    CAD: 41.2, CHF: 65.4, CNY: 8.05, HKD: 7.48, KRW: 0.041, AED: 15.85,
    SAR: 15.52, MYR: 13.1, THB: 1.69, TWD: 1.79, NZD: 34.4, QAR: 15.98
  };
  const CURRENCY_FLAGS = {
    USD: `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#d80027"/><path d="M0 3h24M0 7h24M0 11h24M0 15h24M0 19h24M0 23h24" stroke="#ffffff" stroke-width="2"/><rect width="12.5" height="12.5" fill="#2e52b2"/><circle cx="3.5" cy="3.5" r="0.9" fill="#fff"/><circle cx="7" cy="3.5" r="0.9" fill="#fff"/><circle cx="10.2" cy="3.5" r="0.9" fill="#fff"/><circle cx="5.2" cy="6.2" r="0.9" fill="#fff"/><circle cx="8.6" cy="6.2" r="0.9" fill="#fff"/><circle cx="3.5" cy="9" r="0.9" fill="#fff"/><circle cx="7" cy="9" r="0.9" fill="#fff"/><circle cx="10.2" cy="9" r="0.9" fill="#fff"/></svg>`,
    EUR: `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#003399"/><circle cx="12" cy="12" r="6.5" fill="none" stroke="#ffcc00" stroke-width="2" stroke-dasharray="1.4 2"/></svg>`,
    GBP: `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#012169"/><path d="M0 0L24 24M24 0L0 24" stroke="#fff" stroke-width="4.2"/><path d="M0 0L24 24M24 0L0 24" stroke="#c8102e" stroke-width="1.8"/><path d="M12 0v24M0 12h24" stroke="#fff" stroke-width="6.5"/><path d="M12 0v24M0 12h24" stroke="#c8102e" stroke-width="3.6"/></svg>`,
    JPY: `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#ffffff"/><circle cx="12" cy="12" r="5.6" fill="#bc002d"/></svg>`,
    SGD: `<svg viewBox="0 0 24 24"><rect width="24" height="12" fill="#ef3340"/><rect y="12" width="24" height="12" fill="#ffffff"/><circle cx="8.5" cy="6.4" r="3.6" fill="#ffffff"/><circle cx="10" cy="6.4" r="3" fill="#ef3340"/><circle cx="13.5" cy="4.8" r="0.8" fill="#ffffff"/><circle cx="15.2" cy="6.4" r="0.8" fill="#ffffff"/><circle cx="13.5" cy="8" r="0.8" fill="#ffffff"/></svg>`,
    AUD: `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#00247d"/><path d="M0 0L12 12M12 0L0 12" stroke="#fff" stroke-width="2"/><path d="M6 0v12M0 6h12" stroke="#fff" stroke-width="3"/><path d="M6 0v12M0 6h12" stroke="#d80027" stroke-width="1.5"/><circle cx="18" cy="7" r="1.3" fill="#fff"/><circle cx="20" cy="12" r="1.1" fill="#fff"/><circle cx="17.5" cy="17.5" r="1.4" fill="#fff"/><circle cx="7" cy="17.5" r="1.8" fill="#fff"/></svg>`,
    CAD: `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#ffffff"/><rect width="6.2" height="24" fill="#d80621"/><rect x="17.8" width="6.2" height="24" fill="#d80621"/><polygon points="12,5.5 13.8,10.2 16.5,9.4 14.8,13 16.2,14.2 12.6,14.2 12.4,17.8 11.6,17.8 11.4,14.2 7.8,14.2 9.2,13 7.5,9.4 10.2,10.2" fill="#d80621"/></svg>`,
    CHF: `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#d52b1e"/><rect x="9.6" y="5.2" width="4.8" height="13.6" fill="#ffffff"/><rect x="5.2" y="9.6" width="13.6" height="4.8" fill="#ffffff"/></svg>`,
    CNY: `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#de2910"/><circle cx="8" cy="8.5" r="2.8" fill="#ffde00"/><circle cx="13.2" cy="5.5" r="0.9" fill="#ffde00"/><circle cx="14.8" cy="8" r="0.9" fill="#ffde00"/><circle cx="14.2" cy="11" r="0.9" fill="#ffde00"/><circle cx="11.8" cy="12.8" r="0.9" fill="#ffde00"/></svg>`,
    HKD: `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#de2910"/><circle cx="12" cy="12" r="5" fill="none" stroke="#ffffff" stroke-width="2" stroke-dasharray="2.6 1.8"/></svg>`,
    KRW: `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#ffffff"/><circle cx="12" cy="12" r="5.5" fill="#cd2e3a"/><path d="M6.5 12a5.5 5.5 0 0 0 11 0 2.75 2.75 0 0 1-5.5 0 2.75 2.75 0 0 0-5.5 0z" fill="#0047a0"/></svg>`,
    AED: `<svg viewBox="0 0 24 24"><rect width="24" height="8" fill="#00732f"/><rect y="8" width="24" height="8" fill="#ffffff"/><rect y="16" width="24" height="8" fill="#100f13"/><rect width="7.2" height="24" fill="#ff0000"/></svg>`,
    SAR: `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#006c35"/><rect x="5.5" y="9.5" width="13" height="2.4" rx="1.2" fill="#ffffff"/><rect x="7" y="14" width="10" height="1.5" rx="0.75" fill="#ffffff"/></svg>`,
    MYR: `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#cc0001"/><path d="M0 3h24M0 7h24M0 11h24M0 15h24M0 19h24M0 23h24" stroke="#ffffff" stroke-width="2"/><rect width="12.5" height="12.5" fill="#010066"/><circle cx="6.2" cy="6.4" r="3.2" fill="#ffcc00"/><circle cx="7.4" cy="6.4" r="2.6" fill="#010066"/><circle cx="10" cy="6.4" r="1.2" fill="#ffcc00"/></svg>`,
    THB: `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#a51931"/><rect y="4" width="24" height="16" fill="#ffffff"/><rect y="8" width="24" height="8" fill="#2d2a4a"/></svg>`,
    TWD: `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#fe0000"/><rect width="12.5" height="12.5" fill="#000095"/><circle cx="6.8" cy="6.6" r="2.8" fill="#ffffff"/></svg>`,
    NZD: `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#00247d"/><path d="M0 0L12 12M12 0L0 12" stroke="#fff" stroke-width="2"/><path d="M6 0v12M0 6h12" stroke="#fff" stroke-width="3"/><path d="M6 0v12M0 6h12" stroke="#cc142b" stroke-width="1.5"/><circle cx="18" cy="6.5" r="1.3" fill="#cc142b"/><circle cx="20" cy="11.5" r="1.1" fill="#cc142b"/><circle cx="17.5" cy="17.5" r="1.4" fill="#cc142b"/><circle cx="15" cy="11.5" r="1.1" fill="#cc142b"/></svg>`,
    QAR: `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#8d1b3d"/><polygon points="0,0 7.5,0 10,3 7.5,6 10,9 7.5,12 10,15 7.5,18 10,21 7.5,24 0,24" fill="#ffffff"/></svg>`
  };
  const PH_FLAG_SVG = `<svg viewBox="0 0 24 24"><rect width="24" height="12" fill="#296ef1"/><rect y="12" width="24" height="12" fill="#f93b3e"/><polygon points="0,0 12.5,12 0,24" fill="#ffffff"/><circle cx="4.8" cy="12" r="2.3" fill="#f9cb11"/><circle cx="2.2" cy="6" r="0.9" fill="#f9cb11"/><circle cx="2.2" cy="18" r="0.9" fill="#f9cb11"/><circle cx="9.6" cy="12" r="0.9" fill="#f9cb11"/></svg>`;
  const CURRENCY_SYMBOLS = {
    USD: "$", EUR: "€", GBP: "£", JPY: "¥", SGD: "S$", AUD: "A$", CAD: "C$", CHF: "CHF ",
    CNY: "¥", HKD: "HK$", KRW: "₩", AED: "AED ", SAR: "SAR ", MYR: "RM", THB: "฿", TWD: "NT$", NZD: "NZ$", QAR: "QAR "
  };
  const CURRENCY_LABELS = {
    USD: "US Dollar", EUR: "Euro", GBP: "British Pound", JPY: "Japanese Yen",
    SGD: "Singapore Dollar", AUD: "Australian Dollar", CAD: "Canadian Dollar", CHF: "Swiss Franc",
    CNY: "Chinese Yuan", HKD: "Hong Kong Dollar", KRW: "Korean Won", AED: "UAE Dirham",
    SAR: "Saudi Riyal", MYR: "Malaysian Ringgit", THB: "Thai Baht", TWD: "Taiwan Dollar",
    NZD: "New Zealand Dollar", QAR: "Qatari Riyal"
  };
  let activeFxCur = "USD";
  let forexDirection = "to-php"; // "to-php" (International -> PHP) | "from-php" (PHP -> International)
  const stripFxBtn = document.getElementById("stripFxDropdownBtn");
  const stripFxMenu = document.getElementById("stripFxDropdownMenu");
  const stripFxCode = document.getElementById("stripFxCode");
  const stripRate = document.getElementById("stripFxRate");
  const stripFxFlag = document.getElementById("stripFxFlag");
  const forexAmt = document.getElementById("forexAmount");
  const forexInputPrefix = document.getElementById("forexInputPrefix");
  const forexDirectionLabel = document.getElementById("forexDirectionLabel");
  const forexBtn = document.getElementById("forexDropdownBtn");
  const forexMenu = document.getElementById("forexDropdownMenu");
  const forexFromFlag = document.getElementById("forexFromFlag");
  const forexFromLabel = document.getElementById("forexFromLabel");
  const forexSwapBtn = document.getElementById("forexSwapBtn");
  const forexResultFlag = document.getElementById("forexResultFlag");
  const forexRes = document.getElementById("forexResult");
  const fxLiveBadge = document.getElementById("fxLiveBadge");

  function closeFxMenus() {
    [
      [stripFxBtn, stripFxMenu],
      [forexBtn, forexMenu]
    ].forEach(([b, m]) => {
      if (m) m.hidden = true;
      if (b) b.setAttribute("aria-expanded", "false");
    });
  }

  function renderFxMenus() {
    const html = Object.keys(CURRENCY_LABELS)
      .map((code) => {
        const selected = code === activeFxCur;
        return `<button class="bg-fx-option${selected ? " is-selected" : ""}" type="button" role="option" aria-selected="${selected}" data-fx-code="${code}">
          <span class="bg-fx-flag" aria-hidden="true">${CURRENCY_FLAGS[code]}</span>
          <span>${code}</span>
          <span class="bg-fx-option__name">${CURRENCY_LABELS[code]}</span>
        </button>`;
      })
      .join("");
    if (stripFxMenu) stripFxMenu.innerHTML = html;
    if (forexMenu) forexMenu.innerHTML = html;
  }

  function calcForex() {
    const cur = activeFxCur || "USD";
    const rate = FOREX_RATES[cur] || 58.2;
    const flagSvg = CURRENCY_FLAGS[cur] || CURRENCY_FLAGS.USD;
    if (stripFxFlag) stripFxFlag.innerHTML = flagSvg;
    if (stripFxCode) stripFxCode.textContent = cur;
    if (forexFromFlag) forexFromFlag.innerHTML = flagSvg;
    if (forexFromLabel) forexFromLabel.textContent = `${cur} (${CURRENCY_LABELS[cur] || cur})`;
    if (stripRate) {
      stripRate.textContent = "₱" + rate.toLocaleString("en-PH", { minimumFractionDigits: 2, maximumFractionDigits: rate < 1 ? 4 : 2 });
    }
    if (forexAmt && forexRes) {
      const val = parseFloat(forexAmt.value) || 0;
      if (forexDirection === "to-php") {
        const php = val * rate;
        if (forexInputPrefix) forexInputPrefix.textContent = cur;
        if (forexDirectionLabel) forexDirectionLabel.textContent = `${cur} (International) \u2192 Philippine Peso (PHP)`;
        if (forexResultFlag) forexResultFlag.innerHTML = PH_FLAG_SVG;
        forexRes.textContent = "₱" + php.toLocaleString("en-PH", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      } else {
        const foreign = rate > 0 ? val / rate : 0;
        const sym = CURRENCY_SYMBOLS[cur] || `${cur} `;
        const maxDec = cur === "JPY" || cur === "KRW" ? 0 : 2;
        if (forexInputPrefix) forexInputPrefix.textContent = "PHP";
        if (forexDirectionLabel) forexDirectionLabel.textContent = `Philippine Peso (PHP) \u2192 ${cur} (International)`;
        if (forexResultFlag) forexResultFlag.innerHTML = flagSvg;
        forexRes.textContent = sym + foreign.toLocaleString("en-US", { minimumFractionDigits: maxDec, maximumFractionDigits: maxDec });
      }
    }
    if (forexSwapBtn) forexSwapBtn.classList.toggle("is-swapped", forexDirection === "from-php");
    renderFxMenus();
  }

  if (forexSwapBtn) {
    forexSwapBtn.addEventListener("click", () => {
      forexDirection = forexDirection === "to-php" ? "from-php" : "to-php";
      calcForex();
    });
  }

  [
    [stripFxBtn, stripFxMenu],
    [forexBtn, forexMenu]
  ].forEach(([btn, menu]) => {
    if (!btn || !menu) return;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = menu.hidden;
      closeFxMenus();
      menu.hidden = !willOpen;
      btn.setAttribute("aria-expanded", String(willOpen));
    });
    menu.addEventListener("click", (e) => {
      const opt = e.target.closest("[data-fx-code]");
      if (!opt) return;
      activeFxCur = opt.getAttribute("data-fx-code");
      closeFxMenus();
      calcForex();
    });
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".bg-fx-dropdown")) closeFxMenus();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeFxMenus();
  });
  if (forexAmt) forexAmt.addEventListener("input", calcForex);
  calcForex();

  // Fetch live global exchange rates against PHP
  fetch("https://open.er-api.com/v6/latest/PHP")
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (data && data.rates) {
        Object.keys(FOREX_RATES).forEach((code) => {
          if (data.rates[code] && data.rates[code] > 0) {
            FOREX_RATES[code] = 1 / data.rates[code];
          }
        });
        calcForex();
        if (fxLiveBadge) fxLiveBadge.textContent = "Live Today";
      }
    })
    .catch(() => { });

  // 3B. BetterGov.PH Open Datasets Explorer (Hugging Face API + Verified Fallback)
  const HF_FALLBACK = [
    { id: "bettergovph/project-noah-hazard-maps", downloads: 8062, desc: "High-resolution Philippine flood, landslide, and storm-surge hazard maps." },
    { id: "bettergovph/open-customs-data", downloads: 2179, desc: "Open Bureau of Customs trade, tariff, and import records." },
    { id: "bettergovph/gaa-2000-2026", downloads: 1147, desc: "26 years of Philippine General Appropriations Act national budget data." },
    { id: "bettergovph/dpwh-transparency-data", downloads: 850, desc: "DPWH national infrastructure and flood-control project records." },
    { id: "bettergovph/philgeps-data", downloads: 457, desc: "Philippine Government Electronic Procurement System contract notices." },
    { id: "bettergovph/bir-tax-collection", downloads: 265, desc: "Bureau of Internal Revenue tax collection and revenue statistics." }
  ];
  const hfGrid = document.getElementById("hfDatasetsGrid");
  function renderHfDatasets(list) {
    if (!hfGrid) return;
    hfGrid.innerHTML = list
      .map((d) => {
        const shortName = d.id.replace("bettergovph/", "");
        return `<div class="bg-dir-card">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <span class="bg-badge bg-badge--neutral">Dataset</span>
              <span style="font-size:12px;color:var(--bg-blue);font-weight:500;">${(d.downloads || 0).toLocaleString()} downloads</span>
            </div>
            <h3 style="margin:0 0 6px 0;font-size:17px;font-weight:600;word-break:break-word;">${shortName}</h3>
            <p style="margin:0;font-size:13px;color:var(--portal-muted);line-height:1.45;">${d.desc || "Open Philippine civic dataset published by BetterGov.PH."}</p>
          </div>
          <div style="padding-top:8px;">
            <a class="bg-btn bg-btn--ghost-dark bg-btn--sm" href="https://huggingface.co/datasets/${d.id}" target="_blank" rel="noopener">Open Dataset</a>
          </div>
        </div>`;
      })
      .join("");
  }
  renderHfDatasets(HF_FALLBACK);
  if (hfGrid) {
    fetch("https://huggingface.co/api/datasets?author=bettergovph&limit=6")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (Array.isArray(data) && data.length) {
          const descMap = Object.fromEntries(HF_FALLBACK.map((x) => [x.id, x.desc]));
          renderHfDatasets(
            data.map((d) => ({
              id: d.id,
              downloads: d.downloads || 0,
              desc: descMap[d.id] || "Open Philippine government dataset on Hugging Face."
            }))
          );
        }
      })
      .catch(() => { });
  }

  // 4. Searchable Government Services Directory
  const CIVIC_SERVICES = [
    { name: "PhilSys National ID", agency: "PSA", cat: "ids", icon: "fingerprint", fee: "Free", time: "Instant ePhilID", desc: "Official Philippine national digital identity verification." },
    { name: "PSA Birth Certificate", agency: "PSA", cat: "ids", icon: "file-badge", fee: "PHP 365", time: "3 to 5 days", desc: "Order official security-paper civil registry documents." },
    { name: "Passport Renewal", agency: "DFA", cat: "travel", icon: "globe", fee: "PHP 950", time: "10 working days", desc: "Book an online consular appointment nationwide." },
    { name: "NBI Clearance", agency: "NBI", cat: "ids", icon: "shield-check", fee: "PHP 130", time: "Same day", desc: "Apply or renew your national clearance online." },
    { name: "BIR TIN & eFPS Filing", agency: "BIR", cat: "tax", icon: "receipt-text", fee: "Free", time: "Online 24/7", desc: "Taxpayer registration and electronic return filing." },
    { name: "SSS & PhilHealth Contributions", agency: "SSS / PhilHealth", cat: "tax", icon: "heart-handshake", fee: "Varies", time: "Instant PRN", desc: "Generate payment reference numbers and view benefits." },
    { name: "Driver's License Renewal", agency: "LTO (LTMS)", cat: "transport", icon: "car", fee: "PHP 585", time: "1 to 2 hours", desc: "Renew non-professional or professional license via LTMS." },
    { name: "eTravel Arrival Declaration", agency: "BI / DICT", cat: "travel", icon: "plane", fee: "Free", time: "Instant QR", desc: "Official electronic travel registration for inbound and outbound travelers." }
  ];
  const dirGrid = document.getElementById("civicDirGrid");
  const dirSearch = document.getElementById("civicDirSearch");
  const dirFilters = document.getElementById("civicDirFilters");
  let activeDirCat = "all";

  function renderCivicDir() {
    if (!dirGrid) return;
    const q = (dirSearch ? dirSearch.value : "").trim().toLowerCase();
    const list = CIVIC_SERVICES.filter(
      (s) =>
        (activeDirCat === "all" || s.cat === activeDirCat) &&
        (s.name.toLowerCase().includes(q) || s.agency.toLowerCase().includes(q) || s.desc.toLowerCase().includes(q))
    );
    dirGrid.innerHTML = list.length
      ? list
        .map(
          (s) => `<div class="bg-dir-card">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
                <div style="display:inline-flex;align-items:center;gap:10px;">
                  <div class="vibe-pillar-icon" style="margin-bottom:0;width:38px;height:38px;border-radius:11px;"><i data-lucide="${s.icon}" width="18" height="18"></i></div>
                  <span class="bg-badge bg-badge--neutral">${s.agency}</span>
                </div>
                <span style="font-size:12px;color:var(--bg-blue);font-weight:500;">${s.fee}</span>
              </div>
              <h3 style="margin:0 0 8px 0;font-size:18px;font-weight:600;">${s.name}</h3>
              <p style="margin:0;font-size:14px;color:var(--portal-muted);line-height:1.5;">${s.desc}</p>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;">
              <span style="font-size:12px;color:var(--portal-muted);">${s.time}</span>
              <button class="bg-btn bg-btn--blue bg-btn--sm" type="button" data-open-service="${s.name}">Open Guide</button>
            </div>
          </div>`
        )
        .join("")
      : `<div style="padding:20px;font-size:14px;color:var(--portal-muted);">No matching government services found.</div>`;
    refreshLucide();
  }
  renderCivicDir();
  if (dirSearch) dirSearch.addEventListener("input", renderCivicDir);
  if (dirFilters) {
    dirFilters.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-cat]");
      if (!btn) return;
      dirFilters.querySelectorAll("button").forEach((b) => b.classList.remove("is-selected"));
      btn.classList.add("is-selected");
      activeDirCat = btn.dataset.cat;
      renderCivicDir();
    });
  }
  if (dirGrid) {
    dirGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-open-service]");
      if (btn) showToast(`Opened ${btn.dataset.openService} guide`);
    });
  }

  // 5. Hotlines Click-to-Copy
  const hotlineGrid = document.getElementById("hotlineGrid");
  if (hotlineGrid) {
    hotlineGrid.addEventListener("click", (e) => {
      const card = e.target.closest("[data-copy-hotline]");
      if (card) copyText(card.dataset.copyHotline, `Copied hotline ${card.dataset.copyHotline}`);
    });
  }

  // 6. Transparency & Budget Sector Switcher
  const BUDGET_DATA = {
    education: { agency: "DepEd, CHED, TESDA & SUCs", amount: "PHP 977.6 Billion", pct: 78, note: "Covers public school classrooms, teacher salaries, and state university subsidies." },
    infra: { agency: "DPWH & DOTr Public Infrastructure", amount: "PHP 822.2 Billion", pct: 64, note: "Tracks national roads, flood control projects, rail lines, and regional airports." },
    health: { agency: "DOH & PhilHealth Universal Care", amount: "PHP 318.4 Billion", pct: 82, note: "Funds regional hospitals, rural health units, and PhilHealth benefit packages." }
  };
  const budgetSwitch = document.getElementById("budgetSectorSwitch");
  if (budgetSwitch) {
    budgetSwitch.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-sector]");
      if (!btn) return;
      budgetSwitch.querySelectorAll("button").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const d = BUDGET_DATA[btn.dataset.sector] || BUDGET_DATA.education;
      document.getElementById("budgetAgency").textContent = d.agency;
      document.getElementById("budgetAmount").textContent = d.amount;
      document.getElementById("budgetPct").textContent = `${d.pct}% Disbursed`;
      document.getElementById("budgetBar").style.width = `${d.pct}%`;
      document.getElementById("budgetNote").textContent = d.note;
    });
  }

  // --------------------------------------------------------------------------
  // Expanded Interactive UX Patterns (Wizard, OTP, Dropzone, Pagination, Inbox)
  // --------------------------------------------------------------------------
  // Pagination
  const demoPagination = document.getElementById("demoPagination");
  const paginationStatus = document.getElementById("paginationStatus");
  let currentPage = 1;
  if (demoPagination && paginationStatus) {
    demoPagination.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-page]");
      if (!btn) return;
      const p = btn.dataset.page;
      if (p === "prev") currentPage = Math.max(1, currentPage - 1);
      else if (p === "next") currentPage = Math.min(5, currentPage + 1);
      else currentPage = parseInt(p, 10);
      demoPagination.querySelectorAll("[data-page]").forEach((b) => {
        b.classList.toggle("is-active", b.dataset.page === String(currentPage));
      });
      paginationStatus.textContent = `Showing page ${currentPage} of 5 (120 agencies)`;
    });
  }

  // Retry Connection Demo
  const retryDemoBtn = document.getElementById("retryDemoBtn");
  if (retryDemoBtn) {
    retryDemoBtn.addEventListener("click", () => showToast("Reconnected to agency server"));
  }

  // 3-Step Application Wizard
  const wizPrev = document.getElementById("wizPrevBtn");
  const wizNext = document.getElementById("wizNextBtn");
  const wizLabel = document.getElementById("wizStepLabel");
  const wizBody = document.getElementById("wizBody");
  const wizProgress = document.getElementById("wizProgress");
  let wizStep = 1;
  const WIZ_STEPS = [
    { label: "Step 1 of 3: Citizen Identity", html: `<div class="bg-field" style="max-width:420px;"><label class="bg-label">Full Name (as shown on PhilSys ID)</label><input class="bg-input" type="text" value="Juan Dela Cruz" /></div>` },
    { label: "Step 2 of 3: Delivery Address", html: `<div class="bg-field" style="max-width:420px;"><label class="bg-label">City / Municipality</label><input class="bg-input" type="text" value="Quezon City, Metro Manila" /></div>` },
    { label: "Step 3 of 3: Review & Submit", html: `<p style="margin:0;font-size:15px;color:var(--portal-muted);">Ready to submit request for <strong>Juan Dela Cruz</strong> (Quezon City, Metro Manila). Fee: PHP 365.</p>` }
  ];
  function renderWizard() {
    if (!wizLabel || !wizBody || !wizProgress) return;
    const s = WIZ_STEPS[wizStep - 1];
    wizLabel.textContent = s.label;
    wizBody.innerHTML = s.html;
    wizPrev.disabled = wizStep === 1;
    wizNext.textContent = wizStep === 3 ? "Submit Application" : "Continue";
    wizProgress.querySelectorAll(".bg-step-indicator__seg").forEach((seg, i) => {
      seg.classList.toggle("is-done", i < wizStep);
    });
  }
  if (wizPrev && wizNext) {
    wizPrev.addEventListener("click", () => { if (wizStep > 1) { wizStep--; renderWizard(); } });
    wizNext.addEventListener("click", () => {
      if (wizStep < 3) { wizStep++; renderWizard(); }
      else { showToast("Application submitted successfully"); wizStep = 1; renderWizard(); }
    });
  }

  // 6-Digit OTP Auto-Advance
  const otpRow = document.getElementById("demoOtpRow");
  if (otpRow) {
    const boxes = Array.from(otpRow.querySelectorAll(".bg-otp-box"));
    boxes.forEach((box, idx) => {
      box.addEventListener("input", () => {
        if (box.value.length === 1 && idx < boxes.length - 1) boxes[idx + 1].focus();
      });
    });
  }
  const verifyOtpBtn = document.getElementById("verifyOtpBtn");
  if (verifyOtpBtn) verifyOtpBtn.addEventListener("click", () => showToast("OTP code verified"));
  const resendOtpBtn = document.getElementById("resendOtpBtn");
  if (resendOtpBtn) resendOtpBtn.addEventListener("click", () => showToast("New 6-digit SMS code sent"));

  // File Upload Dropzone
  const demoFileInput = document.getElementById("demoFileInput");
  const uploadedFileStatus = document.getElementById("uploadedFileStatus");
  if (demoFileInput && uploadedFileStatus) {
    demoFileInput.addEventListener("change", () => {
      const f = demoFileInput.files && demoFileInput.files[0];
      if (f) {
        uploadedFileStatus.textContent = `Attached: ${f.name} (${Math.max(1, Math.round(f.size / 1024))} KB)`;
        showToast(`Attached ${f.name}`);
      }
    });
  }

  // Mark All Read Notification Inbox
  const markAllReadBtn = document.getElementById("markAllReadBtn");
  const demoNotifFeed = document.getElementById("demoNotifFeed");
  if (markAllReadBtn && demoNotifFeed) {
    markAllReadBtn.addEventListener("click", () => {
      demoNotifFeed.querySelectorAll(".bg-notif-item").forEach((item) => item.classList.add("is-read"));
      showToast("All notifications marked as read");
    });
  }

  // Primitives: WAI-ARIA Tabs & Collapsible Disclosure + Interactive Inputs
  const primTabs = document.getElementById("primTabs");
  const primTabPanel = document.getElementById("primTabPanel");
  const PRIM_TAB_COPY = {
    req: "Bring one valid government ID and your confirmed online appointment slip.",
    fees: "Regular processing: PHP 950 (10 days). Expedited: PHP 1,200 (5 days).",
    time: "Most consular offices release renewed passports within 5 to 10 working days."
  };
  if (primTabs && primTabPanel) {
    primTabs.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-prim-tab]");
      if (!btn) return;
      primTabs.querySelectorAll("[role='tab']").forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      primTabPanel.textContent = PRIM_TAB_COPY[btn.dataset.primTab] || "";
    });
  }

  const primCollapseBtn = document.getElementById("primCollapseBtn");
  const primCollapsePanel = document.getElementById("primCollapsePanel");
  if (primCollapseBtn && primCollapsePanel) {
    primCollapseBtn.addEventListener("click", () => {
      const expanded = primCollapseBtn.getAttribute("aria-expanded") === "true";
      primCollapseBtn.setAttribute("aria-expanded", String(!expanded));
      primCollapsePanel.hidden = expanded;
      primCollapseBtn.textContent = expanded ? "Show Supporting Documents" : "Hide Supporting Documents";
    });
  }

  const togglePassBtn = document.getElementById("togglePassBtn");
  const inpPass = document.getElementById("inpPass");
  if (togglePassBtn && inpPass) {
    togglePassBtn.addEventListener("click", () => {
      const isPass = inpPass.type === "password";
      inpPass.type = isPass ? "text" : "password";
      togglePassBtn.setAttribute("aria-label", isPass ? "Hide password" : "Show password");
    });
  }

  const clearSearchInpBtn = document.getElementById("clearSearchInpBtn");
  const inpSearchClear = document.getElementById("inpSearchClear");
  if (clearSearchInpBtn && inpSearchClear) {
    clearSearchInpBtn.addEventListener("click", () => {
      inpSearchClear.value = "";
      inpSearchClear.focus();
    });
  }

  const inpTextarea = document.getElementById("inpTextarea");
  const charCountLabel = document.getElementById("charCountLabel");
  if (inpTextarea && charCountLabel) {
    inpTextarea.addEventListener("input", () => {
      charCountLabel.textContent = `${inpTextarea.value.length} / 280`;
    });
  }

  // --------------------------------------------------------------------------
  // Extended Catalog & Enterprise Civic Flows Interactions
  // --------------------------------------------------------------------------
  // Tag Input
  const demoTagBox = document.getElementById("demoTagBox");
  const demoTagInput = document.getElementById("demoTagInput");
  if (demoTagBox && demoTagInput) {
    demoTagInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && demoTagInput.value.trim()) {
        e.preventDefault();
        const tag = document.createElement("button");
        tag.type = "button";
        tag.className = "bg-chip is-selected";
        tag.setAttribute("data-remove-tag", "");
        tag.textContent = `${demoTagInput.value.trim()} ×`;
        demoTagBox.insertBefore(tag, demoTagInput);
        demoTagInput.value = "";
      }
    });
    demoTagBox.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-remove-tag]");
      if (btn) btn.remove();
    });
  }

  // CSAT Star Rating (Modern SVG Stars with Live Hover Preview & Spring Pop)
  const demoStars = document.getElementById("demoStarRating");
  const csatLabel = document.getElementById("csatLabel");
  const csatScorePill = document.getElementById("csatScorePill");
  const CSAT_TEXT = [
    "",
    "Needs Improvement · Report an issue to 8888",
    "Below Expectations · Slow processing experience",
    "Satisfactory · Completed with minor delays",
    "Very Good · Satisfied with service speed",
    "Excellent · Fast, clear public service"
  ];
  if (demoStars && csatLabel) {
    let selectedStar = parseInt(demoStars.dataset.rating || "4", 10);
    const starBtns = Array.from(demoStars.querySelectorAll("[data-star]"));

    function paintStars(activeVal, isPreview) {
      starBtns.forEach((s) => {
        const n = parseInt(s.dataset.star, 10);
        s.classList.toggle("is-lit", !isPreview && n <= activeVal);
        s.classList.toggle("is-preview", isPreview && n <= activeVal);
        s.setAttribute("aria-checked", String(!isPreview && n === selectedStar));
      });
      csatLabel.textContent = CSAT_TEXT[activeVal] || "";
      if (csatScorePill) csatScorePill.textContent = `${activeVal}.0 / 5.0`;
    }

    demoStars.addEventListener("mouseover", (e) => {
      const btn = e.target.closest("[data-star]");
      if (!btn) return;
      paintStars(parseInt(btn.dataset.star, 10), true);
    });

    demoStars.addEventListener("mouseleave", () => {
      paintStars(selectedStar, false);
    });

    demoStars.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-star]");
      if (!btn) return;
      selectedStar = parseInt(btn.dataset.star, 10);
      demoStars.dataset.rating = String(selectedStar);
      paintStars(selectedStar, false);
      btn.classList.remove("is-pop");
      void btn.offsetWidth;
      btn.classList.add("is-pop");
      showToast(`Rated ${selectedStar}.0 / 5.0`);
    });
  }

  // Radial Progress Ring Slider
  const radialSlider = document.getElementById("radialSlider");
  const radialArc = document.getElementById("radialRingArc");
  const radialTxt = document.getElementById("radialRingTxt");
  if (radialSlider && radialArc && radialTxt) {
    radialSlider.addEventListener("input", () => {
      const pct = parseInt(radialSlider.value, 10);
      const circ = 201;
      radialArc.setAttribute("stroke-dashoffset", String(Math.round(circ * (1 - pct / 100))));
      radialTxt.textContent = `${pct}%`;
    });
  }

  // Copy Reference ID & Privacy Consent
  const copyRefIdBtn = document.getElementById("copyRefIdBtn");
  if (copyRefIdBtn) copyRefIdBtn.addEventListener("click", () => copyText("PH-TRN-2026-88412", "Copied reference PH-TRN-2026-88412"));
  const acceptPrivacyBtn = document.getElementById("acceptPrivacyBtn");
  if (acceptPrivacyBtn) acceptPrivacyBtn.addEventListener("click", () => showToast("Essential privacy preferences saved"));
  const managePrivacyBtn = document.getElementById("managePrivacyBtn");
  if (managePrivacyBtn) managePrivacyBtn.addEventListener("click", () => showToast("Privacy settings panel opened"));

  // Sortable Agency Data Table
  const AGENCY_ROWS = [
    { agency: "PSA (Civil Registry)", requests: 482000, sla: 3, status: "Operational" },
    { agency: "DFA (Passports)", requests: 315000, sla: 10, status: "Operational" },
    { agency: "LTO (LTMS Portal)", requests: 294000, sla: 1, status: "High Traffic" },
    { agency: "BIR (eFPS Tax)", requests: 188000, sla: 2, status: "Operational" },
    { agency: "NBI (Clearance)", requests: 265000, sla: 1, status: "Operational" }
  ];
  const sortBody = document.getElementById("sortableAgencyBody");
  const sortTable = document.getElementById("sortableAgencyTable");
  let sortState = { col: "requests", asc: false };
  function renderSortTable() {
    if (!sortBody) return;
    const sorted = [...AGENCY_ROWS].sort((a, b) => {
      const vA = a[sortState.col];
      const vB = b[sortState.col];
      if (typeof vA === "string") return sortState.asc ? vA.localeCompare(vB) : vB.localeCompare(vA);
      return sortState.asc ? vA - vB : vB - vA;
    });
    sortBody.innerHTML = sorted
      .map(
        (r) => `<tr>
        <td><strong>${r.agency}</strong></td>
        <td>${r.requests.toLocaleString()}</td>
        <td>${r.sla} day${r.sla > 1 ? "s" : ""}</td>
        <td><span class="bg-badge ${r.status === "Operational" ? "bg-badge--blue" : "bg-badge--yellow"}">${r.status}</span></td>
      </tr>`
      )
      .join("");
  }
  renderSortTable();
  if (sortTable) {
    sortTable.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-sort-col]");
      if (!btn) return;
      const col = btn.dataset.sortCol;
      sortState.asc = sortState.col === col ? !sortState.asc : true;
      sortState.col = col;
      renderSortTable();
    });
  }

  // Live Fee Breakdown Calculator
  const feeExpress = document.getElementById("feeExpressToggle");
  const feeCourier = document.getElementById("feeCourierToggle");
  const feeDisplay = document.getElementById("feeTotalDisplay");
  function updateFees() {
    if (!feeDisplay) return;
    let total = 950;
    if (feeExpress && feeExpress.checked) total += 250;
    if (feeCourier && feeCourier.checked) total += 150;
    feeDisplay.textContent = "₱" + total.toLocaleString("en-PH", { minimumFractionDigits: 2 });
  }
  if (feeExpress) feeExpress.addEventListener("change", updateFees);
  if (feeCourier) feeCourier.addEventListener("change", updateFees);

  // Onboarding Checklist Progress
  const onboardList = document.getElementById("onboardList");
  const onboardPct = document.getElementById("onboardPct");
  const onboardBar = document.getElementById("onboardBar");
  if (onboardList && onboardPct && onboardBar) {
    onboardList.addEventListener("change", () => {
      const all = onboardList.querySelectorAll("input[type='checkbox']");
      const done = onboardList.querySelectorAll("input[type='checkbox']:checked").length;
      const pct = Math.round((done / all.length) * 100);
      onboardPct.textContent = `${pct}%`;
      onboardBar.style.width = `${pct}%`;
    });
  }

  // Page Helpfulness Feedback
  const helpfulActions = document.getElementById("helpfulActions");
  const helpfulPrompt = document.getElementById("helpfulPrompt");
  if (helpfulActions && helpfulPrompt) {
    helpfulActions.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-helpful]");
      if (!btn) return;
      helpfulPrompt.textContent = btn.dataset.helpful === "yes" ? "Salamat! Your feedback helps improve BetterGov.PH." : "Thank you. We will review and improve this guide.";
      showToast("Feedback recorded");
    });
  }

  // --------------------------------------------------------------------------
  // Effect Libraries & On-Device Adaptive Models (Libraries.dev Suite)
  // --------------------------------------------------------------------------
  // 1. Border Beam presets
  const demoBorderBeam = document.getElementById("demoBorderBeam");
  const beamPresetControls = document.getElementById("beamPresetControls");
  if (demoBorderBeam && beamPresetControls) {
    beamPresetControls.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-beam]");
      if (!btn) return;
      beamPresetControls.querySelectorAll(".bg-chip").forEach((c) => c.classList.remove("is-selected"));
      btn.classList.add("is-selected");
      const mode = btn.dataset.beam;
      if (mode === "tricolor") {
        demoBorderBeam.style.setProperty("--beam-color-1", "var(--bg-blue)");
        demoBorderBeam.style.setProperty("--beam-color-2", "var(--bg-yellow)");
        demoBorderBeam.style.setProperty("--beam-color-3", "var(--bg-red)");
        demoBorderBeam.style.setProperty("--beam-duration", "4s");
      } else if (mode === "blue") {
        demoBorderBeam.style.setProperty("--beam-color-1", "#296ef1");
        demoBorderBeam.style.setProperty("--beam-color-2", "#7fa9f7");
        demoBorderBeam.style.setProperty("--beam-color-3", "#296ef1");
      } else if (mode === "fast") {
        demoBorderBeam.style.setProperty("--beam-duration", "2s");
      } else if (mode === "calm") {
        demoBorderBeam.style.setProperty("--beam-duration", "6.5s");
      }
    });
  }

  // 2. Liquid Gooey Toggle
  const demoGooeyWrap = document.getElementById("demoGooeyWrap");
  const demoGooeyLabel = document.getElementById("demoGooeyLabel");
  const toggleGooeyBtn = document.getElementById("toggleGooeyBtn");
  if (demoGooeyWrap && toggleGooeyBtn) {
    toggleGooeyBtn.addEventListener("click", () => {
      const merged = demoGooeyWrap.classList.toggle("is-merged");
      if (demoGooeyLabel) demoGooeyLabel.textContent = merged ? "Merged" : "Separated";
    });
  }

  // 3. Voice Glow Amplitude & Simulation
  const demoVoiceGlowCard = document.getElementById("demoVoiceGlowCard");
  const voiceGlowSlider = document.getElementById("voiceGlowSlider");
  const voiceGlowReadout = document.getElementById("voiceGlowReadout");
  const voiceGlowSimBtn = document.getElementById("voiceGlowSimBtn");
  let voiceSimTimer = null;
  function setVoiceGlow(pct) {
    if (!demoVoiceGlowCard) return;
    demoVoiceGlowCard.style.setProperty("--vg-level", (pct / 100).toFixed(2));
    if (voiceGlowReadout) {
      const label = pct > 75 ? "Speaking clearly" : pct > 40 ? "Listening softly" : "Ambient quiet";
      voiceGlowReadout.textContent = `Amplitude: ${pct}% · ${label}`;
    }
  }
  if (voiceGlowSlider) {
    voiceGlowSlider.addEventListener("input", () => setVoiceGlow(Number(voiceGlowSlider.value)));
  }
  if (voiceGlowSimBtn && voiceGlowSlider) {
    voiceGlowSimBtn.addEventListener("click", () => {
      if (voiceSimTimer) {
        clearInterval(voiceSimTimer);
        voiceSimTimer = null;
        voiceGlowSimBtn.textContent = "Simulate Voice";
        return;
      }
      voiceGlowSimBtn.textContent = "Stop Simulation";
      voiceSimTimer = setInterval(() => {
        const val = Math.round(25 + Math.random() * 75);
        voiceGlowSlider.value = String(val);
        setVoiceGlow(val);
      }, 180);
    });
  }

  // 4. Liquid Metal Specular Pointer Tracking
  document.querySelectorAll("[data-metal]").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${((e.clientX - rect.left) / rect.width) * 100}%`);
      el.style.setProperty("--my", `${((e.clientY - rect.top) / rect.height) * 100}%`);
    });
  });

  // 5. Image Mosaic Canvas Dissolve Loader
  const mosaicCanvas = document.getElementById("demoMosaicCanvas");
  const replayMosaicBtn = document.getElementById("replayMosaicBtn");
  function runMosaicReveal() {
    if (!mosaicCanvas || !mosaicCanvas.getContext) return;
    const ctx = mosaicCanvas.getContext("2d");
    const w = mosaicCanvas.width;
    const h = mosaicCanvas.height;
    let step = 0;
    const sizes = [28, 22, 16, 12, 8, 5, 2, 1];
    function drawScene(targetCtx) {
      const g = targetCtx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "#100f13");
      g.addColorStop(0.5, "#296ef1");
      g.addColorStop(1, "#0f172a");
      targetCtx.fillStyle = g;
      targetCtx.fillRect(0, 0, w, h);
      // Philippine sun & horizon stripes
      targetCtx.fillStyle = "#f9cb11";
      targetCtx.beginPath();
      targetCtx.arc(w * 0.78, h * 0.42, 26, 0, Math.PI * 2);
      targetCtx.fill();
      targetCtx.fillStyle = "#f93b3e";
      targetCtx.fillRect(0, h - 18, w, 18);
      targetCtx.fillStyle = "#ffffff";
      targetCtx.font = "600 20px system-ui, -apple-system, sans-serif";
      targetCtx.fillText("BetterGov.PH Digital Portal", 24, 62);
      targetCtx.font = "400 13px system-ui, -apple-system, sans-serif";
      targetCtx.fillStyle = "rgba(255,255,255,0.85)";
      targetCtx.fillText("Republic of the Philippines · Open Civic Platform", 24, 88);
    }
    const off = document.createElement("canvas");
    off.width = w;
    off.height = h;
    drawScene(off.getContext("2d"));

    function frame() {
      const block = sizes[step];
      if (block === 1) {
        ctx.imageSmoothingEnabled = true;
        ctx.drawImage(off, 0, 0);
        return;
      }
      const sw = Math.max(1, Math.floor(w / block));
      const sh = Math.max(1, Math.floor(h / block));
      const tmp = document.createElement("canvas");
      tmp.width = sw;
      tmp.height = sh;
      tmp.getContext("2d").drawImage(off, 0, 0, sw, sh);
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(tmp, 0, 0, sw, sh, 0, 0, w, h);
      step++;
      setTimeout(frame, 130);
    }
    frame();
  }
  runMosaicReveal();
  if (replayMosaicBtn) replayMosaicBtn.addEventListener("click", runMosaicReveal);

  // 6. Distortion Waves Screen Transition
  const triggerWaveBtn = document.getElementById("triggerWaveBtn");
  const demoWaveCurtain = document.getElementById("demoWaveCurtain");
  const waveViewBadge = document.getElementById("waveViewBadge");
  const waveViewTitle = document.getElementById("waveViewTitle");
  const waveViewDesc = document.getElementById("waveViewDesc");
  const waveViews = [
    { badge: "Agency View 1", title: "PhilSys Digital ID Portal", desc: "Fluid tri-color wave sweeps across views for seamless agency transitions." },
    { badge: "Agency View 2", title: "PSA Civil Registry Online", desc: "Order birth, marriage, and CENOMAR certificates with nationwide delivery." },
    { badge: "Agency View 3", title: "PAGASA Live Weather Radar", desc: "Real-time typhoon bulletins and Project NOAH flood hazard overlays." }
  ];
  let waveIdx = 0;
  if (triggerWaveBtn && demoWaveCurtain) {
    triggerWaveBtn.addEventListener("click", () => {
      demoWaveCurtain.classList.remove("is-sweeping");
      void demoWaveCurtain.offsetWidth;
      demoWaveCurtain.classList.add("is-sweeping");
      setTimeout(() => {
        waveIdx = (waveIdx + 1) % waveViews.length;
        const v = waveViews[waveIdx];
        if (waveViewBadge) waveViewBadge.textContent = v.badge;
        if (waveViewTitle) waveViewTitle.textContent = v.title;
        if (waveViewDesc) waveViewDesc.textContent = v.desc;
      }, 320);
    });
  }

  // 7. Magnetic UI Model
  const magnetStrengthSlider = document.getElementById("magnetStrengthSlider");
  document.querySelectorAll("[data-magnetic]").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const strength = magnetStrengthSlider ? Number(magnetStrengthSlider.value) : 14;
      if (strength <= 0) return;
      const rect = el.getBoundingClientRect();
      const dx = ((e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)) * strength;
      const dy = ((e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)) * strength;
      el.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = "translate(0px, 0px)";
    });
  });

  // 8. Voice Position Spatial Model
  const vposSlider = document.getElementById("vposSlider");
  const demoVposCard = document.getElementById("demoVposCard");
  const vposDirLabel = document.getElementById("vposDirLabel");
  if (vposSlider && demoVposCard) {
    vposSlider.addEventListener("input", () => {
      const deg = Number(vposSlider.value);
      demoVposCard.style.transform = `rotateY(${deg}deg) translateX(${(deg * 0.4).toFixed(1)}px)`;
      if (vposDirLabel) {
        const dir = deg < -4 ? "Left" : deg > 4 ? "Right" : "Center";
        vposDirLabel.textContent = `Speaker: ${dir} (${deg} deg)`;
      }
    });
  }

  // 9. Mood Recognition Adaptive UI
  const moodControls = document.getElementById("moodControls");
  const moodTitle = document.getElementById("moodTitle");
  const moodDesc = document.getElementById("moodDesc");
  const moodActionWrap = document.getElementById("moodActionWrap");
  if (moodControls) {
    const moodCopy = {
      calm: { title: "Standard Self-Service Flow", desc: "Citizen is progressing smoothly through the passport renewal form.", help: false },
      confused: { title: "Simplified Step-by-Step Mode", desc: "Showing shorter instructions and highlighting required fields automatically.", help: true },
      frustrated: { title: "Priority Human Assistance Ready", desc: "Reducing form clutter and surfacing direct Hotline 8888 support immediately.", help: true }
    };
    moodControls.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-mood]");
      if (!btn) return;
      moodControls.querySelectorAll(".bg-chip").forEach((c) => c.classList.remove("is-selected"));
      btn.classList.add("is-selected");
      const m = moodCopy[btn.dataset.mood];
      if (!m) return;
      if (moodTitle) moodTitle.textContent = m.title;
      if (moodDesc) moodDesc.textContent = m.desc;
      if (moodActionWrap) moodActionWrap.style.display = m.help ? "block" : "none";
    });
  }
  const moodSupportBtn = document.getElementById("moodSupportBtn");
  if (moodSupportBtn) {
    moodSupportBtn.addEventListener("click", () => {
      showToast("Connecting to BetterGov.PH Live Citizen Support (8888)");
    });
  }

  // --------------------------------------------------------------------------
  // Products, Platforms, AI & Innovation Hub
  // --------------------------------------------------------------------------
  const ecoSpotlights = [
    {
      eyebrow: "Product Launch · AI & Search",
      title: "Multilingual AI Mode for National & LGU Portals.",
      desc: "Citizens ask plain-language questions in English, Filipino, Cebuano, or Ilocano and get step-by-step requirements, official fees, and direct links across all agencies.",
      ctaText: "Inspect AI Components",
      ctaRoute: "comp-ai",
      badge: "Production Ready",
      metric: "8 PH Languages",
      sub: "WCAG 2.1 AA · Zero-Shadow Surfaces · Mobile-First",
      pct: 94
    },
    {
      eyebrow: "On-Device AI · Offline LGU Mode",
      title: "Edge AI Form Assistant for Low-Connectivity Barangays.",
      desc: "Runs compact on-device models inside mobile browsers and kiosks so citizens can fill forms, scan IDs, and queue submissions even without mobile data.",
      ctaText: "Inspect Effects & Models",
      ctaRoute: "comp-effects",
      badge: "Edge Ready",
      metric: "0 KB Offline Sync",
      sub: "On-Device Inference · Local Draft Persistence · PWA",
      pct: 88
    },
    {
      eyebrow: "Civic Innovation · Crisis Response",
      title: "Project NOAH + AI Flood & Typhoon Forecasting Hub.",
      desc: "Combines 7-day river basin flood models with PAGASA live weather strips, evacuation shelter routing, and instant SMS/broadcast advisories.",
      ctaText: "Inspect Civic Portal Kit",
      ctaRoute: "comp-civic",
      badge: "Live Telemetry",
      metric: "1,634 LGUs Covered",
      sub: "Open-Meteo · Hugging Face Open Datasets · Hotline 911",
      pct: 91
    }
  ];

  const ecoSpotTabs = document.getElementById("ecoSpotlightTabs");
  if (ecoSpotTabs) {
    ecoSpotTabs.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-spot]");
      if (!btn) return;
      const s = ecoSpotlights[Number(btn.dataset.spot)];
      if (!s) return;
      ecoSpotTabs.querySelectorAll(".bg-chip").forEach((c) => c.classList.remove("is-selected"));
      btn.classList.add("is-selected");
      document.getElementById("ecoSpotEyebrow").textContent = s.eyebrow;
      document.getElementById("ecoSpotTitle").textContent = s.title;
      document.getElementById("ecoSpotDesc").textContent = s.desc;
      const cta = document.getElementById("ecoSpotCta");
      cta.innerHTML = `${s.ctaText} &rarr;`;
      cta.setAttribute("data-route", s.ctaRoute);
      document.getElementById("ecoSpotBadge").textContent = s.badge;
      document.getElementById("ecoSpotMetric").textContent = s.metric;
      document.getElementById("ecoSpotSub").textContent = s.sub;
      document.getElementById("ecoSpotBar").style.width = `${s.pct}%`;
    });
  }

  const ecoItems = [
    {
      id: "ai-search",
      cat: "products",
      catLabel: "Products · Search & Discovery",
      title: "AI Civic Search",
      desc: "Multilingual natural-language search across national and LGU portals with grounded agency citations.",
      audience: "Citizens & OFWs",
      components: [
        { label: "AI & Motion UI", route: "comp-ai" },
        { label: "Navigation & Search", route: "pat-nav" },
        { label: "Inputs", route: "inputs" }
      ]
    },
    {
      id: "workspace",
      cat: "products",
      catLabel: "Products · Productivity",
      title: "Agency Workspace Suite",
      desc: "Unified documents, procurement sheets, memos, and approval workflows for civil servants.",
      audience: "Government Staff",
      components: [
        { label: "Enterprise Flows", route: "pat-enterprise" },
        { label: "Primitives", route: "comp-primitives" },
        { label: "Forms & Table", route: "comp-forms" }
      ]
    },
    {
      id: "maps",
      cat: "products",
      catLabel: "Products · Maps & Local",
      title: "GeoCivic Maps & Transit",
      desc: "Locate nearest PhilSys registration centers, DFA consular offices, public transit, and shelters.",
      audience: "All Citizens",
      components: [
        { label: "Civic Portal Kit", route: "comp-civic" },
        { label: "Cards & Tiles", route: "comp-cards" },
        { label: "Sheets & Overlays", route: "comp-overlays" }
      ]
    },
    {
      id: "govpay",
      cat: "products",
      catLabel: "Products · Payments",
      title: "GovPay & Digital Receipts",
      desc: "Transparent itemized fee breakdowns, PhilSys verification, and instant digital official receipts.",
      audience: "Citizens & Businesses",
      components: [
        { label: "Enterprise Flows", route: "pat-enterprise" },
        { label: "Forms, Auth & Upload", route: "pat-flows" },
        { label: "Extended Catalog", route: "comp-catalog" }
      ]
    },
    {
      id: "cloud",
      cat: "platforms",
      catLabel: "Platforms · Cloud & APIs",
      title: "eGov Cloud & Open API Gateway",
      desc: "Interoperable agency APIs, Hugging Face open datasets, and zero-trust identity federation.",
      audience: "Engineers & Architects",
      components: [
        { label: "Civic Portal Kit", route: "comp-civic" },
        { label: "Design Tokens", route: "tokens" },
        { label: "Agent Skill", route: "dev-skill" }
      ]
    },
    {
      id: "mobile",
      cat: "platforms",
      catLabel: "Platforms · Mobile & Web",
      title: "Cross-Platform Mobile & Web Shell",
      desc: "Responsive PWA, Android, and iOS runtime with biometric passkeys and 44px touch targets.",
      audience: "Mobile & Web Teams",
      components: [
        { label: "Selection & Controls", route: "comp-controls" },
        { label: "Touch & Voice Inputs", route: "inputs" },
        { label: "Accessibility", route: "accessibility" }
      ]
    },
    {
      id: "aistudio",
      cat: "platforms",
      catLabel: "Platforms · Developer Tools",
      title: "Civic AI Studio & Agent Sandbox",
      desc: "Prompt evaluation, agency guardrails, and structured tool-calling workbench for public sector teams.",
      audience: "Developers & PMs",
      components: [
        { label: "Agent Skill", route: "dev-skill" },
        { label: "Effects & Models", route: "comp-effects" },
        { label: "AI & Motion UI", route: "comp-ai" }
      ]
    },
    {
      id: "security",
      cat: "platforms",
      catLabel: "Platforms · Privacy & Trust",
      title: "RA 10173 Privacy & Cyber Defense",
      desc: "Built-in Data Privacy Act consent banners, 6-digit SMS OTP, and transparent audit trails.",
      audience: "Security & Compliance",
      components: [
        { label: "Extended Catalog", route: "comp-catalog" },
        { label: "Forms, Auth & Upload", route: "pat-flows" },
        { label: "Do's & Don'ts", route: "guidelines" }
      ]
    },
    {
      id: "models-lang",
      cat: "ai",
      catLabel: "AI & Models · Intelligence",
      title: "Philippine Multilingual Models",
      desc: "Native reasoning and translation across English, Filipino, Cebuano, Ilocano, Hiligaynon, Bikol, Waray, and Kapampangan.",
      audience: "Nationwide Access",
      components: [
        { label: "AI & Motion UI", route: "comp-ai" },
        { label: "Typography", route: "typography" },
        { label: "Overview", route: "overview" }
      ]
    },
    {
      id: "edge-ai",
      cat: "ai",
      catLabel: "AI & Models · On-Device",
      title: "On-Device Edge AI & Adaptive Kits",
      desc: "Client-side Mood Recognition, Voice Position, and Magnetic UI that adapt interfaces with zero server latency.",
      audience: "Frontend & Mobile Engineers",
      components: [
        { label: "Effects & Models", route: "comp-effects" },
        { label: "Loading & Feedback", route: "pat-feedback" },
        { label: "Materials", route: "materials" }
      ]
    },
    {
      id: "flood-hub",
      cat: "innovation",
      catLabel: "Innovation · Crisis & Climate",
      title: "Project NOAH & AI Flood Hub",
      desc: "Real-time rainfall, 4-city weather telemetry, and AI flood forecasts paired with LGU emergency alerts.",
      audience: "DRRMO & Citizens",
      components: [
        { label: "Civic Portal Kit", route: "comp-civic" },
        { label: "Effects & Models", route: "comp-effects" },
        { label: "Civic Page Templates", route: "patterns" }
      ]
    },
    {
      id: "civic-labs",
      cat: "innovation",
      catLabel: "Innovation · Experimental",
      title: "BetterGov.PH Civic Labs",
      desc: "Experimental voice-first applications, real-time open-budget trackers, and liquid motion prototypes.",
      audience: "Designers & Researchers",
      components: [
        { label: "Effects & Models", route: "comp-effects" },
        { label: "AI & Motion UI", route: "comp-ai" },
        { label: "Button Configurator", route: "comp-buttons" }
      ]
    }
  ];

  const ecoCardsGrid = document.getElementById("ecoCardsGrid");
  const ecoCategoryFilters = document.getElementById("ecoCategoryFilters");
  const ecoSearchInput = document.getElementById("ecoSearchInput");
  let activeEcoCat = "all";
  let selectedEcoId = ecoItems[0].id;

  function renderEcoInspector(item) {
    if (!item) return;
    document.getElementById("ecoInspCat").textContent = item.catLabel;
    document.getElementById("ecoInspTitle").textContent = item.title;
    document.getElementById("ecoInspDesc").textContent = item.desc;
    document.getElementById("ecoInspMeta").innerHTML = `
      <span class="bg-badge bg-badge--neutral">${item.audience}</span>
      <span class="bg-badge bg-badge--neutral">WCAG 2.1 AA</span>
      <span class="bg-badge bg-badge--neutral">Light &amp; Dark Ready</span>
    `;
    const compWrap = document.getElementById("ecoInspComponents");
    compWrap.innerHTML = item.components
      .map((c) => `<button class="bg-btn bg-btn--ghost-dark bg-btn--sm" type="button" data-route="${c.route}">${c.label} &rarr;</button>`)
      .join("");
  }

  function renderEcoGrid() {
    if (!ecoCardsGrid) return;
    const q = (ecoSearchInput ? ecoSearchInput.value : "").trim().toLowerCase();
    const filtered = ecoItems.filter((item) => {
      const matchCat = activeEcoCat === "all" || item.cat === activeEcoCat;
      const matchQ = !q || item.title.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q) || item.catLabel.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
    if (!filtered.length) {
      ecoCardsGrid.innerHTML = `<div style="grid-column:1/-1;padding:24px;text-align:center;color:var(--portal-muted);">No matching ecosystem items found.</div>`;
      return;
    }
    ecoCardsGrid.innerHTML = filtered
      .map(
        (item) => `<button class="bg-eco-card ${item.id === selectedEcoId ? "is-selected" : ""}" type="button" data-eco-id="${item.id}">
          <div>
            <div class="bg-eco-card__cat">${item.catLabel}</div>
            <h3 class="bg-eco-card__title" style="margin-top:6px;">${item.title}</h3>
          </div>
          <p class="bg-eco-card__desc">${item.desc}</p>
        </button>`
      )
      .join("");
  }

  if (ecoCardsGrid) {
    renderEcoGrid();
    renderEcoInspector(ecoItems[0]);
    ecoCardsGrid.addEventListener("click", (e) => {
      const card = e.target.closest("[data-eco-id]");
      if (!card) return;
      selectedEcoId = card.dataset.ecoId;
      const item = ecoItems.find((i) => i.id === selectedEcoId);
      renderEcoGrid();
      renderEcoInspector(item);
    });
  }

  if (ecoCategoryFilters) {
    ecoCategoryFilters.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-eco-cat]");
      if (!btn) return;
      ecoCategoryFilters.querySelectorAll(".bg-chip").forEach((c) => c.classList.remove("is-selected"));
      btn.classList.add("is-selected");
      activeEcoCat = btn.dataset.ecoCat;
      renderEcoGrid();
    });
  }

  if (ecoSearchInput) {
    ecoSearchInput.addEventListener("input", renderEcoGrid);
  }

  // --------------------------------------------------------------------------
  // Motion Vault Interactive Playgrounds
  // --------------------------------------------------------------------------
  // 1. Split Text Stagger Reveal (Configurable Text, Split Mode, Style, Stagger, Easing)
  const demoSplitText = document.getElementById("demoSplitText");
  const replaySplitBtn = document.getElementById("replaySplitBtn");
  const splitTextInput = document.getElementById("splitTextInput");
  const splitModeSelect = document.getElementById("splitModeSelect");
  const splitStyleSelect = document.getElementById("splitStyleSelect");
  const splitEaseSelect = document.getElementById("splitEaseSelect");
  const splitStaggerSlider = document.getElementById("splitStaggerSlider");
  const splitStaggerVal = document.getElementById("splitStaggerVal");

  function playSplitText() {
    if (!demoSplitText) return;
    const phrase = (splitTextInput && splitTextInput.value.trim()) || "BetterGov.PH Motion.";
    const mode = splitModeSelect ? splitModeSelect.value : "char";
    const style = splitStyleSelect ? splitStyleSelect.value : "rise";
    const ease = splitEaseSelect ? splitEaseSelect.value : "cubic-bezier(0.22,1,0.36,1)";
    const stagger = splitStaggerSlider ? Number(splitStaggerSlider.value) : 28;
    if (splitStaggerVal) splitStaggerVal.textContent = `${stagger}ms`;

    const modClass = style === "rise" ? "" : ` bg-split-char--${style}`;
    const units = mode === "word" ? phrase.split(/\s+/) : phrase.split("");
    demoSplitText.style.gap = mode === "word" ? "0.28em" : "0.02em";
    demoSplitText.innerHTML = units
      .map((u, i) => `<span class="bg-split-char${modClass}" style="animation-delay:${i * stagger}ms;animation-timing-function:${ease};">${u === " " ? "&nbsp;" : u.replace(/</g, "&lt;")}</span>`)
      .join("");
  }
  playSplitText();
  if (replaySplitBtn) replaySplitBtn.addEventListener("click", playSplitText);
  [splitTextInput, splitModeSelect, splitStyleSelect, splitEaseSelect, splitStaggerSlider].forEach((el) => {
    if (el) el.addEventListener("input", playSplitText);
  });

  // 2. Numeric Odometer Counter (Configurable Target & Duration)
  const demoOdometer = document.getElementById("demoOdometer");
  const replayOdometerBtn = document.getElementById("replayOdometerBtn");
  const odoTargetInput = document.getElementById("odoTargetInput");
  const odoDurSlider = document.getElementById("odoDurSlider");
  const odoDurVal = document.getElementById("odoDurVal");
  function playOdometer() {
    if (!demoOdometer) return;
    const target = Math.max(1, Number(odoTargetInput ? odoTargetInput.value : 92480120) || 92480120);
    const duration = Number(odoDurSlider ? odoDurSlider.value : 1100);
    if (odoDurVal) odoDurVal.textContent = `${duration}ms`;
    const start = performance.now();
    function tick(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      demoOdometer.textContent = Math.round(target * eased).toLocaleString("en-PH");
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  if (replayOdometerBtn) replayOdometerBtn.addEventListener("click", playOdometer);
  if (odoDurSlider) odoDurSlider.addEventListener("input", () => { if (odoDurVal) odoDurVal.textContent = `${odoDurSlider.value}ms`; });

  // 3. Phantom Pointer Trail Canvas (Configurable Palette & Size)
  const trailCanvas = document.getElementById("demoTrailCanvas");
  const trailPaletteSelect = document.getElementById("trailPaletteSelect");
  const trailSizeSlider = document.getElementById("trailSizeSlider");
  if (trailCanvas && trailCanvas.getContext) {
    const tCtx = trailCanvas.getContext("2d");
    const trail = [];
    const palettes = {
      ph: ["#296ef1", "#f9cb11", "#f93b3e"],
      blue: ["#296ef1", "#538af4", "#7fa9f7"],
      mono: ["#1d1d1f", "#707070", "#a1a1a6"]
    };
    trailCanvas.addEventListener("mousemove", (e) => {
      const rect = trailCanvas.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * trailCanvas.width;
      const y = ((e.clientY - rect.top) / rect.height) * trailCanvas.height;
      const pal = palettes[trailPaletteSelect ? trailPaletteSelect.value : "ph"] || palettes.ph;
      const r = trailSizeSlider ? Number(trailSizeSlider.value) : 16;
      trail.push({ x, y, r, life: 1, color: pal[trail.length % pal.length] });
      if (trail.length > 28) trail.shift();
    });
    function drawTrail() {
      tCtx.clearRect(0, 0, trailCanvas.width, trailCanvas.height);
      for (let i = trail.length - 1; i >= 0; i--) {
        const pt = trail[i];
        pt.life -= 0.025;
        pt.r *= 0.985;
        if (pt.life <= 0) {
          trail.splice(i, 1);
          continue;
        }
        tCtx.save();
        tCtx.globalAlpha = pt.life * 0.8;
        tCtx.fillStyle = pt.color;
        tCtx.beginPath();
        tCtx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
        tCtx.fill();
        tCtx.restore();
      }
      if (trail.length === 0) {
        tCtx.fillStyle = "rgba(134,134,139,0.55)";
        tCtx.font = "500 13px system-ui, -apple-system, sans-serif";
        tCtx.textAlign = "center";
        tCtx.fillText("Move pointer here to paint a phantom trail", trailCanvas.width / 2, trailCanvas.height / 2 + 4);
      }
      requestAnimationFrame(drawTrail);
    }
    drawTrail();
  }

  // 4. 3D Particle Galaxy Atmosphere (Configurable Speed & Star Density)
  const galaxyCanvas = document.getElementById("demoGalaxyCanvas");
  const galaxySpeedSlider = document.getElementById("galaxySpeedSlider");
  const galaxyCountSelect = document.getElementById("galaxyCountSelect");
  if (galaxyCanvas && galaxyCanvas.getContext) {
    const gCtx = galaxyCanvas.getContext("2d");
    const makeStars = (count) =>
      Array.from({ length: count }, (_, i) => {
        const arm = i % 3;
        const dist = 16 + (i / count) * 145;
        const angle = dist * 0.055 + (arm * Math.PI * 2) / 3 + (Math.random() - 0.5) * 0.45;
        const colors = ["#296ef1", "#f9cb11", "#f93b3e"];
        return { dist, angle, size: 1.2 + Math.random() * 2, color: colors[arm], yOff: (Math.random() - 0.5) * 26 };
      });
    let stars = makeStars(120);
    if (galaxyCountSelect) {
      galaxyCountSelect.addEventListener("change", () => { stars = makeStars(Number(galaxyCountSelect.value)); });
    }
    let gRot = 0;
    let gTilt = 0;
    galaxyCanvas.addEventListener("mousemove", (e) => {
      const rect = galaxyCanvas.getBoundingClientRect();
      gTilt = ((e.clientY - rect.top) / rect.height - 0.5) * 0.5;
    });
    galaxyCanvas.addEventListener("mouseleave", () => { gTilt = 0; });
    function drawGalaxy() {
      gCtx.clearRect(0, 0, galaxyCanvas.width, galaxyCanvas.height);
      const spd = galaxySpeedSlider ? Number(galaxySpeedSlider.value) * 0.001 : 0.005;
      gRot += spd;
      const cx = galaxyCanvas.width / 2;
      const cy = galaxyCanvas.height / 2;
      stars.forEach((s) => {
        const a = s.angle + gRot;
        const x = cx + Math.cos(a) * s.dist;
        const y = cy + Math.sin(a) * s.dist * (0.42 + gTilt * 0.35) + s.yOff * 0.4;
        gCtx.fillStyle = s.color;
        gCtx.globalAlpha = 0.78;
        gCtx.beginPath();
        gCtx.arc(x, y, s.size, 0, Math.PI * 2);
        gCtx.fill();
      });
      gCtx.globalAlpha = 1;
      requestAnimationFrame(drawGalaxy);
    }
    drawGalaxy();
  }

  // 5. Sticky Stacking Cards Deck
  const demoStackDeck = document.getElementById("demoStackDeck");
  const nextStackBtn = document.getElementById("nextStackBtn");
  const stackCounterLabel = document.getElementById("stackCounterLabel");
  const stackItems = [
    { badge: "Step 1", title: "Verify PhilSys Identity", desc: "Scan QR or enter your 16-digit PCN for instant verification." },
    { badge: "Step 2", title: "Select Agency Document", desc: "Choose PSA certificates, DFA passport renewal, or NBI clearance." },
    { badge: "Step 3", title: "Confirm & Track Delivery", desc: "Receive real-time SMS and courier tracking nationwide." }
  ];
  let stackIdx = 0;
  function renderStackDeck() {
    if (!demoStackDeck) return;
    demoStackDeck.innerHTML = stackItems
      .map((item, i) => {
        const rel = (i - stackIdx + stackItems.length) % stackItems.length;
        const y = rel * 10;
        const scale = 1 - rel * 0.05;
        const z = stackItems.length - rel;
        const opacity = 1 - rel * 0.22;
        return `<div class="bg-stack-card" style="transform:translateY(${y}px) scale(${scale});z-index:${z};opacity:${opacity};">
          <span class="bg-badge bg-badge--blue" style="align-self:flex-start;">${item.badge}</span>
          <div>
            <div style="font-size:18px;font-weight:600;margin-bottom:4px;">${item.title}</div>
            <div style="font-size:13px;color:var(--portal-muted);">${item.desc}</div>
          </div>
        </div>`;
      })
      .join("");
    if (stackCounterLabel) stackCounterLabel.textContent = `Card ${stackIdx + 1} of ${stackItems.length}`;
  }
  renderStackDeck();
  if (nextStackBtn) {
    nextStackBtn.addEventListener("click", () => {
      stackIdx = (stackIdx + 1) % stackItems.length;
      renderStackDeck();
    });
  }

  // 6. Orbit-Flip 3D Carousel
  const demoOrbitStage = document.getElementById("demoOrbitStage");
  const prevOrbitBtn = document.getElementById("prevOrbitBtn");
  const nextOrbitBtn = document.getElementById("nextOrbitBtn");
  const orbitItems = [
    { tag: "DFA", title: "ePassport Portal", desc: "Online renewal and consular booking." },
    { tag: "PSA", title: "Civil Registry", desc: "Birth, marriage, and CENOMAR delivery." },
    { tag: "PAGASA", title: "Weather Advisory", desc: "Live regional warnings and flood radar." }
  ];
  let orbitIdx = 0;
  function renderOrbit() {
    if (!demoOrbitStage) return;
    demoOrbitStage.innerHTML = orbitItems
      .map((item, i) => {
        const diff = (i - orbitIdx + orbitItems.length) % orbitItems.length;
        let transform = "translateX(0) scale(1) rotateY(0deg)";
        let opacity = 1;
        let z = 3;
        if (diff === 1) {
          transform = "translateX(55%) scale(0.84) rotateY(-22deg)";
          opacity = 0.55;
          z = 1;
        } else if (diff === 2) {
          transform = "translateX(-55%) scale(0.84) rotateY(22deg)";
          opacity = 0.55;
          z = 1;
        }
        return `<div class="bg-orbit-slide" style="transform:${transform};opacity:${opacity};z-index:${z};">
          <span class="bg-badge bg-badge--blue" style="margin-bottom:8px;">${item.tag}</span>
          <div style="font-size:17px;font-weight:600;margin-bottom:4px;">${item.title}</div>
          <div style="font-size:13px;color:var(--portal-muted);">${item.desc}</div>
        </div>`;
      })
      .join("");
  }
  renderOrbit();
  if (prevOrbitBtn) prevOrbitBtn.addEventListener("click", () => { orbitIdx = (orbitIdx - 1 + orbitItems.length) % orbitItems.length; renderOrbit(); });
  if (nextOrbitBtn) nextOrbitBtn.addEventListener("click", () => { orbitIdx = (orbitIdx + 1) % orbitItems.length; renderOrbit(); });

  // 7. Block-Grid Transition
  const demoBlockGrid = document.getElementById("demoBlockGrid");
  const runBlockTransBtn = document.getElementById("runBlockTransBtn");
  const blockViewBadge = document.getElementById("blockViewBadge");
  const blockViewTitle = document.getElementById("blockViewTitle");
  const blockRoutes = [
    { badge: "Route 1", title: "National Services Home" },
    { badge: "Route 2", title: "LGU Permit & Tax Center" },
    { badge: "Route 3", title: "Open Budget Explorer" }
  ];
  let blockIdx = 0;
  if (demoBlockGrid) {
    demoBlockGrid.innerHTML = Array.from({ length: 15 }, () => `<span class="bg-block-cell"></span>`).join("");
  }
  const blockPatternSelect = document.getElementById("blockPatternSelect");
  const blockColorSelect = document.getElementById("blockColorSelect");
  if (runBlockTransBtn && demoBlockGrid) {
    runBlockTransBtn.addEventListener("click", () => {
      const cells = Array.from(demoBlockGrid.querySelectorAll(".bg-block-cell"));
      const color = blockColorSelect ? blockColorSelect.value : "var(--bg-blue)";
      const pattern = blockPatternSelect ? blockPatternSelect.value : "seq";
      cells.forEach((c) => { c.style.background = color; });
      const delays = cells.map((_, i) => {
        if (pattern === "rand") return Math.random() * 220;
        if (pattern === "center") {
          const r = Math.floor(i / 5) - 1;
          const col = (i % 5) - 2;
          return Math.hypot(r, col) * 70;
        }
        return i * 18;
      });
      cells.forEach((c, i) => setTimeout(() => c.classList.add("is-in"), delays[i]));
      setTimeout(() => {
        blockIdx = (blockIdx + 1) % blockRoutes.length;
        if (blockViewBadge) blockViewBadge.textContent = blockRoutes[blockIdx].badge;
        if (blockViewTitle) blockViewTitle.textContent = blockRoutes[blockIdx].title;
        cells.forEach((c, i) => setTimeout(() => c.classList.remove("is-in"), delays[i]));
      }, 380);
    });
  }

  // 8. Numeric Tunnel Loader (Smooth eased RAF counter, race-safe replay)
  const tunnelPct = document.getElementById("tunnelPct");
  const tunnelStatus = document.getElementById("tunnelStatus");
  const replayTunnelBtn = document.getElementById("replayTunnelBtn");
  let tunnelRaf = null;
  function playTunnelLoader() {
    if (!tunnelPct) return;
    if (tunnelRaf) cancelAnimationFrame(tunnelRaf);
    const start = performance.now();
    const duration = 1400;
    function step(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = Math.round(eased * 100);
      tunnelPct.textContent = `${val}%`;
      if (tunnelStatus) {
        if (val < 35) tunnelStatus.textContent = "Connecting to Registry...";
        else if (val < 95) tunnelStatus.textContent = "Verifying Credentials...";
        else tunnelStatus.textContent = "Registry Verified";
      }
      if (t < 1) {
        tunnelRaf = requestAnimationFrame(step);
      } else {
        tunnelRaf = null;
      }
    }
    tunnelRaf = requestAnimationFrame(step);
  }
  if (replayTunnelBtn) replayTunnelBtn.addEventListener("click", playTunnelLoader);

  // 9. 3D Flip Card
  const demoFlipScene = document.getElementById("demoFlipScene");
  const demoFlipCard = document.getElementById("demoFlipCard");
  if (demoFlipScene && demoFlipCard) {
    const toggleFlip = () => demoFlipCard.classList.toggle("is-flipped");
    demoFlipScene.addEventListener("click", toggleFlip);
    demoFlipScene.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleFlip();
      }
    });
  }

  // Navigation & Search: Scoped Instant Search Component
  const navSearchInput = document.getElementById("demoNavSearchInput");
  const navSearchClear = document.getElementById("demoNavSearchClear");
  const navSearchScope = document.getElementById("navSearchScope");
  const navSearchQuickChips = document.getElementById("navSearchQuickChips");
  const navSearchResults = document.getElementById("demoNavSearchResults");
  const navSearchCount = document.getElementById("navSearchCount");
  const navOpenCmdKBtn = document.getElementById("navOpenCmdKBtn");

  if (navOpenCmdKBtn && openSearchBtn) {
    navOpenCmdKBtn.addEventListener("click", () => openSearchBtn.click());
  }

  if (navSearchInput && navSearchResults) {
    const NAV_SEARCH_DATA = [
      { title: "DFA ePassport Renewal Appointment", scope: "service", tag: "DFA · Service", meta: "PHP 950 · 10 working days" },
      { title: "PhilSys Digital National ID (ePhilID)", scope: "service", tag: "PSA · Service", meta: "Free · Instant QR verification" },
      { title: "PSA Birth & Marriage Certificate Delivery", scope: "form", tag: "PSA · Form", meta: "Nationwide courier delivery" },
      { title: "NBI Multi-Purpose Clearance Application", scope: "form", tag: "NBI · Form", meta: "PHP 130 · Online renewal" },
      { title: "PAGASA Live Typhoon & Rainfall Advisory", scope: "agency", tag: "DOST · Agency", meta: "Real-time regional bulletins" },
      { title: "BIR eFPS & Annual Income Tax Form 1700", scope: "form", tag: "BIR · Form", meta: "Electronic filing portal" }
    ];
    let activeScope = "all";

    function renderNavSearch() {
      const q = navSearchInput.value.trim().toLowerCase();
      const matches = NAV_SEARCH_DATA.filter((item) => {
        const okScope = activeScope === "all" || item.scope === activeScope;
        const okQ = !q || item.title.toLowerCase().includes(q) || item.tag.toLowerCase().includes(q) || item.meta.toLowerCase().includes(q);
        return okScope && okQ;
      });
      if (navSearchCount) navSearchCount.textContent = `Showing ${matches.length} result${matches.length === 1 ? "" : "s"}`;
      if (!matches.length) {
        navSearchResults.innerHTML = `<div style="padding:18px;border-radius:14px;background:var(--color-studio-mist);text-align:center;font-size:13px;color:var(--portal-muted);">No matching records for "${q}". Try Passport, PhilSys, PSA, or NBI.</div>`;
        return;
      }
      navSearchResults.innerHTML = matches
        .map(
          (m) => `<button class="bg-search-row" type="button" data-pick="${m.title}">
            <div>
              <div style="font-size:14px;font-weight:600;">${m.title}</div>
              <div style="font-size:12px;color:var(--portal-muted);margin-top:2px;">${m.meta}</div>
            </div>
            <span class="bg-badge bg-badge--neutral">${m.tag}</span>
          </button>`
        )
        .join("");
    }

    renderNavSearch();
    navSearchInput.addEventListener("input", renderNavSearch);
    if (navSearchClear) {
      navSearchClear.addEventListener("click", () => {
        navSearchInput.value = "";
        renderNavSearch();
        navSearchInput.focus();
      });
    }
    if (navSearchScope) {
      navSearchScope.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-scope]");
        if (!btn) return;
        navSearchScope.querySelectorAll(".bg-segmented__btn").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        activeScope = btn.dataset.scope;
        renderNavSearch();
      });
    }
    if (navSearchQuickChips) {
      navSearchQuickChips.addEventListener("click", (e) => {
        const chip = e.target.closest("[data-q]");
        if (!chip) return;
        navSearchInput.value = chip.dataset.q;
        renderNavSearch();
      });
    }
    navSearchResults.addEventListener("click", (e) => {
      const row = e.target.closest("[data-pick]");
      if (row) showToast(`Selected: ${row.dataset.pick}`);
    });
  }

  // Workspace & Productivity Components (AttentionBox, EditableHeading, Tipseen, Counter, ColorPicker)
  const demoAttentionBox = document.getElementById("demoAttentionBox");
  const attentionTypeBtns = document.getElementById("attentionTypeBtns");
  const attDismissBtn = document.getElementById("attDismissBtn");
  const attRestoreBtn = document.getElementById("attRestoreBtn");
  const attTitle = document.getElementById("attTitle");
  if (demoAttentionBox && attentionTypeBtns) {
    const attCopy = {
      primary: "PhilSys Verification Active",
      warning: "Scheduled Portal Maintenance (11 PM PST)",
      danger: "Action Required: Expired Agency Certificate",
      neutral: "General Citizens Charter Notice"
    };
    attentionTypeBtns.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-att]");
      if (!btn) return;
      attentionTypeBtns.querySelectorAll(".bg-chip").forEach((c) => c.classList.remove("is-selected"));
      btn.classList.add("is-selected");
      const type = btn.dataset.att;
      demoAttentionBox.className = "bg-attention" + (type === "primary" ? "" : ` bg-attention--${type}`);
      if (attTitle) attTitle.textContent = attCopy[type] || attCopy.primary;
      demoAttentionBox.hidden = false;
      if (attRestoreBtn) attRestoreBtn.hidden = true;
    });
    if (attDismissBtn && attRestoreBtn) {
      attDismissBtn.addEventListener("click", () => {
        demoAttentionBox.hidden = true;
        attRestoreBtn.hidden = false;
      });
      attRestoreBtn.addEventListener("click", () => {
        demoAttentionBox.hidden = false;
        attRestoreBtn.hidden = true;
      });
    }
  }

  // EditableHeading
  const editableHeading = document.getElementById("demoEditableHeading");
  const editableInput = document.getElementById("demoEditableInput");
  if (editableHeading && editableInput) {
    const startEdit = () => {
      editableInput.value = editableHeading.textContent.trim();
      editableHeading.hidden = true;
      editableInput.hidden = false;
      editableInput.focus();
      editableInput.select();
    };
    const commitEdit = () => {
      const val = editableInput.value.trim();
      if (val) editableHeading.textContent = val;
      editableInput.hidden = true;
      editableHeading.hidden = false;
    };
    editableHeading.addEventListener("click", startEdit);
    editableHeading.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); startEdit(); }
    });
    editableInput.addEventListener("blur", commitEdit);
    editableInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") commitEdit();
      if (e.key === "Escape") { editableInput.hidden = true; editableHeading.hidden = false; }
    });
  }

  // Tipseen Coachmark
  const tipseenNextBtn = document.getElementById("tipseenNextBtn");
  const tipseenStepLabel = document.getElementById("tipseenStepLabel");
  const tipseenTitle = document.getElementById("tipseenTitle");
  const tipseenBody = document.getElementById("tipseenBody");
  const tipseenDots = document.getElementById("tipseenDots");
  if (tipseenNextBtn) {
    const tips = [
      { title: "Switch Languages Anytime", body: "Use the top bar switcher to translate interfaces across 8 major Philippine languages." },
      { title: "Export Any Framework", body: "Toggle HTML, React, Vue, Angular, or Tailwind v4 in the top bar to update every code snippet." },
      { title: "Press Cmd+K to Jump Fast", body: "Search across 200+ components, patterns, tokens, and foundations from anywhere." }
    ];
    let tipIdx = 0;
    tipseenNextBtn.addEventListener("click", () => {
      tipIdx = (tipIdx + 1) % tips.length;
      if (tipseenStepLabel) tipseenStepLabel.textContent = `Tip ${tipIdx + 1} of ${tips.length}`;
      if (tipseenTitle) tipseenTitle.textContent = tips[tipIdx].title;
      if (tipseenBody) tipseenBody.textContent = tips[tipIdx].body;
      if (tipseenDots) {
        tipseenDots.querySelectorAll(".bg-tipseen__dot").forEach((d, i) => d.classList.toggle("is-active", i === tipIdx));
      }
      tipseenNextBtn.innerHTML = tipIdx === tips.length - 1 ? "Restart &rarr;" : "Next Tip &rarr;";
    });
  }

  // Counter Badges
  const demoCounterVal = document.getElementById("demoCounterVal");
  const counterIncBtn = document.getElementById("counterIncBtn");
  const counterDecBtn = document.getElementById("counterDecBtn");
  if (demoCounterVal && counterIncBtn && counterDecBtn) {
    let cnt = 5;
    const renderCnt = () => { demoCounterVal.textContent = cnt > 99 ? "99+" : String(cnt); };
    counterIncBtn.addEventListener("click", () => { cnt++; renderCnt(); });
    counterDecBtn.addEventListener("click", () => { cnt = Math.max(0, cnt - 1); renderCnt(); });
  }

  // Palette ColorPicker
  const demoColorPicker = document.getElementById("demoColorPicker");
  const pickerPreviewBadge = document.getElementById("pickerPreviewBadge");
  const pickerHexReadout = document.getElementById("pickerHexReadout");
  if (demoColorPicker) {
    demoColorPicker.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-hex]");
      if (!btn) return;
      demoColorPicker.querySelectorAll(".bg-swatch-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const hex = btn.dataset.hex;
      const name = btn.dataset.name;
      if (pickerPreviewBadge) {
        pickerPreviewBadge.textContent = name;
        pickerPreviewBadge.style.background = hex;
        pickerPreviewBadge.style.color = hex === "#f9cb11" ? "#1d1d1f" : "#ffffff";
      }
      if (pickerHexReadout) pickerHexReadout.textContent = `Selected: ${hex}`;
      showToast(`Picked ${name} (${hex})`);
    });
  }

  // Sync Mobile Drawer Language & Framework selectors with Topbar selectors
  const mobileLangSelect = document.getElementById("mobileLangSelect");
  const mobileFrameworkSelect = document.getElementById("mobileFrameworkSelect");
  const topLangSelect = document.getElementById("langSelect");
  const topFwSelect = document.getElementById("frameworkSelect");
  if (mobileLangSelect && topLangSelect) {
    mobileLangSelect.value = topLangSelect.value;
    mobileLangSelect.addEventListener("change", () => {
      topLangSelect.value = mobileLangSelect.value;
      topLangSelect.dispatchEvent(new Event("change"));
    });
    topLangSelect.addEventListener("change", () => {
      mobileLangSelect.value = topLangSelect.value;
    });
  }
  if (mobileFrameworkSelect && topFwSelect) {
    mobileFrameworkSelect.value = topFwSelect.value;
    mobileFrameworkSelect.addEventListener("change", () => {
      topFwSelect.value = mobileFrameworkSelect.value;
      topFwSelect.dispatchEvent(new Event("change"));
    });
    topFwSelect.addEventListener("change", () => {
      mobileFrameworkSelect.value = topFwSelect.value;
    });
  }

  // Sidebar Live Component Filter
  const sidebarSearchInput = document.getElementById("sidebarSearchInput");
  if (sidebarSearchInput && sidebar) {
    sidebarSearchInput.addEventListener("input", () => {
      const q = sidebarSearchInput.value.trim().toLowerCase();
      sidebar.querySelectorAll(".nav-accordion").forEach((acc) => {
        let visibleCount = 0;
        acc.querySelectorAll(".nav-item:not([hidden])").forEach((item) => {
          const match = !q || item.textContent.toLowerCase().includes(q) || (item.dataset.route || "").toLowerCase().includes(q);
          item.style.display = match ? "" : "none";
          if (match) visibleCount++;
        });
        acc.style.display = visibleCount > 0 ? "" : "none";
        if (q && visibleCount > 0) {
          const list = acc.querySelector(".nav-accordion__list");
          if (list) list.hidden = false;
        }
      });
    });
  }

  // Layout, Text & A11y Primitives (TextWithHighlight + Flex)
  const demoHighlightInput = document.getElementById("demoHighlightInput");
  const demoHighlightOutput = document.getElementById("demoHighlightOutput");
  if (demoHighlightInput && demoHighlightOutput) {
    const baseText = "Verify your PhilSys Digital National ID online to access PSA, DFA, and LGU services nationwide.";
    const updateHighlight = () => {
      const term = demoHighlightInput.value.trim();
      if (!term) {
        demoHighlightOutput.textContent = baseText;
        return;
      }
      const esc = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      demoHighlightOutput.innerHTML = baseText.replace(new RegExp(`(${esc})`, "gi"), '<mark class="bg-highlight-mark">$1</mark>');
    };
    demoHighlightInput.addEventListener("input", updateHighlight);
  }

  const flexDirBtns = document.getElementById("flexDirBtns");
  const demoFlexStage = document.getElementById("demoFlexStage");
  if (flexDirBtns && demoFlexStage) {
    flexDirBtns.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-dir]");
      if (!btn) return;
      flexDirBtns.querySelectorAll(".bg-chip").forEach((c) => c.classList.remove("is-selected"));
      btn.classList.add("is-selected");
      demoFlexStage.style.flexDirection = btn.dataset.dir;
    });
  }

  // Hooks Live Sandboxes (useMediaQuery, useDebounceEvent, useSwitch)
  const hookMediaVal = document.getElementById("hookMediaVal");
  const hookMediaWidth = document.getElementById("hookMediaWidth");
  function updateHookMedia() {
    if (!hookMediaVal) return;
    const w = window.innerWidth;
    const mode = w <= 640 ? "Mobile" : w <= 1024 ? "Tablet" : "Desktop";
    hookMediaVal.textContent = mode;
    if (hookMediaWidth) hookMediaWidth.textContent = `Viewport: ${w}px (${mode} breakpoint)`;
  }
  updateHookMedia();
  window.addEventListener("resize", updateHookMedia);

  const hookDebounceInput = document.getElementById("hookDebounceInput");
  const hookDebounceOut = document.getElementById("hookDebounceOut");
  if (hookDebounceInput && hookDebounceOut) {
    let debTimer = null;
    hookDebounceInput.addEventListener("input", () => {
      clearTimeout(debTimer);
      debTimer = setTimeout(() => {
        hookDebounceOut.textContent = `Debounced value: ${hookDebounceInput.value.trim() || "(empty)"}`;
      }, 350);
    });
  }

  const hookSwitchBtn = document.getElementById("hookSwitchBtn");
  const hookSwitchState = document.getElementById("hookSwitchState");
  if (hookSwitchBtn && hookSwitchState) {
    let sw = true;
    hookSwitchBtn.addEventListener("click", () => {
      sw = !sw;
      hookSwitchState.textContent = `State: ${sw ? "ON" : "OFF"}`;
    });
  }

  // Welcome Interactive Liquid Grid Canvas (Subtle Opacity + Cursor Fluid Warp)
  const welcomeStage = document.getElementById("welcomeLiquidStage");
  const welcomeCanvas = document.getElementById("welcomeLiquidGrid");
  if (welcomeStage && welcomeCanvas && welcomeCanvas.getContext) {
    const wCtx = welcomeCanvas.getContext("2d");
    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cw = 0;
    let ch = 0;
    let pointer = { x: -9999, y: -9999, active: false };
    let smooth = { x: -9999, y: -9999, strength: 0 };
    let tWave = 0;

    function resizeWelcomeCanvas() {
      const rect = welcomeStage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = Math.max(1, Math.floor(rect.width));
      ch = Math.max(1, Math.floor(rect.height));
      welcomeCanvas.width = Math.floor(cw * dpr);
      welcomeCanvas.height = Math.floor(ch * dpr);
      wCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeWelcomeCanvas();
    window.addEventListener("resize", resizeWelcomeCanvas);

    welcomeStage.addEventListener("mousemove", (e) => {
      const rect = welcomeStage.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    });
    welcomeStage.addEventListener("mouseleave", () => {
      pointer.active = false;
    });

    function warpPoint(x, y) {
      let wx = x;
      let wy = y;
      // Gentle ambient liquid drift
      if (!reducedMotion) {
        wx += Math.sin(y * 0.012 + tWave) * 2.2;
        wy += Math.cos(x * 0.012 + tWave * 0.9) * 2.2;
      }
      if (smooth.strength > 0.005) {
        const dx = x - smooth.x;
        const dy = y - smooth.y;
        const dist = Math.hypot(dx, dy);
        const radius = 190;
        if (dist < radius && dist > 0.1) {
          const force = Math.pow(1 - dist / radius, 2) * 26 * smooth.strength;
          const wave = Math.sin(dist * 0.045 - tWave * 2.6) * 0.35 + 1;
          wx += (dx / dist) * force * wave;
          wy += (dy / dist) * force * wave;
        }
      }
      return [wx, wy];
    }

    function drawLiquidGrid() {
      const welcomeSec = document.getElementById("section-welcome");
      if (welcomeSec && welcomeSec.classList.contains("is-active")) {
        if (cw === 0 || ch === 0) resizeWelcomeCanvas();
        wCtx.clearRect(0, 0, cw, ch);
        if (!reducedMotion) tWave += 0.018;

        if (pointer.active) {
          if (smooth.x < -5000) { smooth.x = pointer.x; smooth.y = pointer.y; }
          smooth.x += (pointer.x - smooth.x) * 0.14;
          smooth.y += (pointer.y - smooth.y) * 0.14;
          smooth.strength += (1 - smooth.strength) * 0.12;
        } else {
          smooth.strength *= 0.92;
        }

        const spacing = 52;
        const step = 18;
        wCtx.lineWidth = 1;
        wCtx.strokeStyle = "rgba(255, 255, 255, 0.055)";

        // Vertical liquid lines
        for (let x = 0; x <= cw + spacing; x += spacing) {
          wCtx.beginPath();
          for (let y = 0; y <= ch + step; y += step) {
            const [wx, wy] = warpPoint(x, y);
            if (y === 0) wCtx.moveTo(wx, wy);
            else wCtx.lineTo(wx, wy);
          }
          wCtx.stroke();
        }

        // Horizontal liquid lines
        for (let y = 0; y <= ch + spacing; y += spacing) {
          wCtx.beginPath();
          for (let x = 0; x <= cw + step; x += step) {
            const [wx, wy] = warpPoint(x, y);
            if (x === 0) wCtx.moveTo(wx, wy);
            else wCtx.lineTo(wx, wy);
          }
          wCtx.stroke();
        }
      }
      requestAnimationFrame(drawLiquidGrid);
    }
    drawLiquidGrid();
  }

  // --------------------------------------------------------------------------
  // Contextual Do's & Don'ts for Every Foundation, Component, Pattern & Input
  // --------------------------------------------------------------------------
  const PAGE_DODONTS = {
    "section-colors": {
      lead: "Apply Philippine primary accents selectively over neutral monochrome surfaces so alerts and primary actions stay unmistakable.",
      items: [
        { type: "do", title: "Reserve Sovereign Blue for primary actions", body: "Use Sovereign Blue (#296ef1) for links, active navigation, and one primary CTA per section against clean white or neutral surfaces." },
        { type: "dont", title: "Avoid saturating entire layouts with brand colors", body: "Do not stack competing blue, red, and yellow panels side by side or use Sun Gold text on light backgrounds where contrast fails WCAG AA." }
      ]
    },
    "section-typography": {
      lead: "Keep headings structured with Semibold/Medium hierarchy and comfortable body leading for bilingual Philippine content.",
      items: [
        { type: "do", title: "Use H1 to H6 (500/600) and P1 to P6 (400)", body: "Maintain clear typographic hierarchy with 17px to 18px body copy and generous line-height so Filipino, Cebuano, and English instructions scan effortlessly." },
        { type: "dont", title: "Avoid weight 700 bold or cramped tracking", body: "Do not use heavy 700 bold weights on headings or drop body copy below 14px for primary citizen instructions." }
      ]
    },
    "section-spacing": {
      lead: "Use the 4px spacing scale and consistent corner radii so pages feel airy without looking like a dense dashboard.",
      items: [
        { type: "do", title: "Pair 1000px pills with 28px cards", body: "Use 1000px radius for interactive buttons and filter pills, 28px for feature cards, and 0px only for a single full-width featured banner." },
        { type: "dont", title: "Avoid mixing arbitrary radii or tight card padding", body: "Do not mix 6px, 8px, and 14px corners on sibling controls or leave less than 20px of breathing room inside multi-column cards." }
      ]
    },
    "section-materials": {
      lead: "Build visual hierarchy through surface shifts and hairline dividers rather than heavy drop shadows.",
      items: [
        { type: "do", title: "Separate surfaces with tone and 1px hairlines", body: "Pair Gallery White (#ffffff) cards over Studio Mist (#f5f5f7) bands in light mode, and elevated charcoal surfaces in dark mode." },
        { type: "dont", title: "Avoid drop shadows or unreadable glass layers", body: "Do not add cast shadows to cards or place translucent blur surfaces over busy photography without checking 4.5:1 text contrast." }
      ]
    },
    "section-accessibility": {
      lead: "Every national and local government service must be usable via keyboard, screen reader, and touch devices.",
      items: [
        { type: "do", title: "Keep 44px touch targets and visible focus rings", body: "Ensure all interactive controls meet WCAG 2.1 AA contrast, preserve keyboard focus order, and respect prefers-reduced-motion." },
        { type: "dont", title: "Avoid color-only status indicators", body: "Never rely on red or green alone to signal errors or approvals; always pair color with clear text labels or recognizable icons." }
      ]
    },
    "section-icons": {
      lead: "Use consistent Lucide stroke weights and clear labels so icons clarify actions rather than adding visual noise.",
      items: [
        { type: "do", title: "Pair icons with clear labels at 16px to 20px", body: "Keep stroke width uniform (1.75px to 2px) and include aria-label on icon-only buttons such as mobile search or theme toggles." },
        { type: "dont", title: "Avoid mixing filled icon packs or decorative clutter", body: "Do not mix different icon libraries in the same bar or place icons inside black circular badges on light mobile navigation." }
      ]
    },
    "section-found-writing": {
      lead: "Write concise, plain-language civic copy that translates cleanly across all eight Philippine languages.",
      items: [
        { type: "do", title: "Lead with the citizen's action and outcome", body: "Use direct verb-object labels like 'Book Passport Appointment' and explain required documents upfront in plain language." },
        { type: "dont", title: "Avoid bureaucratic jargon or ambiguous buttons", body: "Never use vague labels like 'Submit' or 'Click Here' when a specific action is expected, and avoid walls of legal prose before the first step." }
      ]
    },
    "section-comp-buttons": {
      lead: "Maintain a clear action hierarchy so citizens always know which button moves their application forward.",
      items: [
        { type: "do", title: "Limit each section to one primary filled pill", body: "Use a single Sovereign Blue or Deep Ink 1000px pill for the main action, and pair secondary actions with outlined or ghost pills." },
        { type: "dont", title: "Avoid placing competing filled buttons side by side", body: "Do not place multiple filled blue or red buttons together or replace pill corners with square/8px buttons." }
      ]
    },
    "section-comp-cards": {
      lead: "Use cards to group scannable civic services and keep hover states calm and predictable.",
      items: [
        { type: "do", title: "Keep card surfaces flat, clean, and scannable", body: "Use subtle background tone shifts on hover, consistent 28px corners, and concise kicker + title + single-action structure." },
        { type: "dont", title: "Avoid hover border strokes or decorative status dots", body: "Do not add thick hover outlines, cast drop shadows, or decorative dots before category kickers." }
      ]
    },
    "section-comp-forms": {
      lead: "Design forms and tables for accuracy on both desktop and mobile networks.",
      items: [
        { type: "do", title: "Use persistent labels and inline validation", body: "Place clear labels above every field, show format hints for IDs/dates, and keep tables horizontally scrollable on narrow viewports." },
        { type: "dont", title: "Avoid placeholder-only inputs or vague errors", body: "Never hide field labels inside placeholders that vanish on focus, and never show 'Invalid input' without explaining how to fix it." }
      ]
    },
    "section-comp-controls": {
      lead: "Choose the right selection control based on how many options a citizen needs to compare.",
      items: [
        { type: "do", title: "Match control type to option count", body: "Use toggles for immediate on/off settings, radios for 2 to 5 mutually exclusive options, and custom dropdowns for longer lists." },
        { type: "dont", title: "Avoid overlapping dropdown chevrons or cramped pills", body: "Ensure select controls always reserve right padding for the chevron icon and never clip dropdown menus inside short containers." }
      ]
    },
    "section-comp-catalog": {
      lead: "Present metrics, ratings, and workspace callouts cleanly so citizens can track progress at a glance.",
      items: [
        { type: "do", title: "Keep workspace badges and ratings lightweight", body: "Use modern rounded SVG star ratings, concise KPI cards, and clear RA 10173 privacy notices where personal data is collected." },
        { type: "dont", title: "Avoid turning service pages into noisy dashboards", body: "Do not overload a single screen with competing counters, coachmarks, and alert banners at the same time." }
      ]
    },
    "section-comp-overlays": {
      lead: "Use dialogs, sheets, and drawers sparingly for focused confirmations and secondary context.",
      items: [
        { type: "do", title: "Trap focus and provide an obvious dismiss path", body: "Use bottom sheets on mobile, side drawers for multi-field inspectors, and support Escape plus backdrop dismissal for non-blocking overlays." },
        { type: "dont", title: "Avoid stacking modals or hiding critical forms in popovers", body: "Never open a modal on top of another modal, and keep destructive alert dialogs strictly for irreversible actions." }
      ]
    },
    "section-comp-primitives": {
      lead: "Build custom interactive widgets on accessible ARIA primitives with full keyboard support.",
      items: [
        { type: "do", title: "Support Arrow keys, Escape, Home, and End", body: "Sync aria-expanded, aria-selected, and aria-controls states dynamically and ensure menus stay fully visible inside their viewport." },
        { type: "dont", title: "Avoid clickable divs without keyboard semantics", body: "Never ship accordions, tabs, or dropdowns that only respond to mouse clicks or lose focus when closed." }
      ]
    },
    "section-comp-civic": {
      lead: "Display live Philippine civic utilities with reliable fallbacks and clear timestamps.",
      items: [
        { type: "do", title: "Show timezone, source, and live refresh context", body: "Keep Philippine Standard Time (PST), 4-city PAGASA/Open-Meteo weather, and PHP exchange rates concise and readable in both themes." },
        { type: "dont", title: "Avoid blocking page load on third-party feeds", body: "Never leave empty blank boxes if a live weather or FX endpoint is slow; always render graceful fallback values." }
      ]
    },
    "section-comp-ai": {
      lead: "Make conversational assistants transparent, calm, and clearly distinguishable from official legal rulings.",
      items: [
        { type: "do", title: "Differentiate idle, listening, and thinking states", body: "Keep orb motion smooth and unhurried, show streaming progress clearly, and cite official agency sources for every answer." },
        { type: "dont", title: "Avoid distracting or overly rapid AI animations", body: "Do not animate chat backgrounds aggressively or hide the user's input bar behind floating overlays on mobile." }
      ]
    },
    "section-comp-effects": {
      lead: "Use subtle adaptive effects to reinforce state changes without sacrificing legibility or battery life.",
      items: [
        { type: "do", title: "Tie visual accents to active interaction states", body: "Use subtle border beams or voice glow only when a surface is actively focused, listening, or processing." },
        { type: "dont", title: "Avoid continuous decorative effects on reading pages", body: "Never run high-motion visual shaders behind long-form citizen forms or ignore prefers-reduced-motion." }
      ]
    },
    "section-comp-motion-vault": {
      lead: "Keep motion purposeful, snappy, and consistent across desktop and mobile devices.",
      items: [
        { type: "do", title: "Use short, eased durations (180ms to 420ms)", body: "Favor smooth cubic-bezier easing for route transitions and reveals, and let teams preview timing parameters before shipping." },
        { type: "dont", title: "Avoid bouncy delays that block user input", body: "Never force citizens to wait for decorative text animations before they can click a button or fill a form." }
      ]
    },
    "section-pat-nav": {
      lead: "Help citizens locate any agency service within two clicks using predictable navigation and scoped search.",
      items: [
        { type: "do", title: "Adapt navigation cleanly by breakpoint", body: "Use persistent sidebar + topbar on desktop, slide-over drawer on tablet, and a 5-tab bottom bar with icon-only search/theme triggers on mobile." },
        { type: "dont", title: "Avoid deep nested menus or unlabelled search bars", body: "Do not bury top citizen services three levels deep or hide search scopes when filtering across agencies." }
      ]
    },
    "section-pat-flows": {
      lead: "Break complex government applications into calm, resumable steps with clear progress feedback.",
      items: [
        { type: "do", title: "Validate each step and show upload requirements early", body: "List accepted file formats and size limits before citizens upload IDs, and display clear OTP resend timers and review summaries." },
        { type: "dont", title: "Avoid losing form progress on validation errors", body: "Never clear entered fields when one input fails validation or force citizens through a 30-field single-page form." }
      ]
    },
    "section-pat-enterprise": {
      lead: "Keep high-volume agency dashboards and approval queues fast, filterable, and auditable.",
      items: [
        { type: "do", title: "Provide bulk filters, clear statuses, and audit trails", body: "Pair compact filter pills with explicit status badges and confirmation steps before approving or rejecting citizen records." },
        { type: "dont", title: "Avoid dense ungrouped action columns", body: "Do not cram five icon buttons into every table row without tooltips or overflow menus." }
      ]
    },
    "section-pat-feedback": {
      lead: "Communicate system status immediately so citizens never wonder if a submission went through.",
      items: [
        { type: "do", title: "Use skeletons for layout stability and toasts for confirmations", body: "Match skeleton shapes to the incoming content and show clear reference numbers on successful civic submissions." },
        { type: "dont", title: "Avoid auto-dismissing critical error messages", body: "Never put legal warnings or failed payment instructions inside a 2-second toast that disappears before the user can read it." }
      ]
    },
    "section-patterns": {
      lead: "Assemble full agency pages with clear visual rhythm and a single focal point per viewport.",
      items: [
        { type: "do", title: "Start with the official RP banner and clear hero hierarchy", body: "Keep one primary focal callout per page, pair Gallery White and Studio Mist bands, and end with the unified terminal footer." },
        { type: "dont", title: "Avoid duplicating global banners or cluttering templates", body: "Never stack multiple competing announcements above the fold or break the shared 1200px page gutter alignment." }
      ]
    },
    "section-inputs": {
      lead: "Support touch, keyboard shortcuts, and voice input equally across all interactive surfaces.",
      items: [
        { type: "do", title: "Honor platform input conventions and shortcuts", body: "Provide Command/Ctrl+K for global search, spacious 44px touch targets on mobile, and clear visual feedback during voice capture." },
        { type: "dont", title: "Avoid hover-only interactions", body: "Never hide essential actions or explanations inside hover tooltips that touch and keyboard users cannot reach." }
      ]
    },
    "section-found-token-arch": {
      lead: "Keep primitive values decoupled from semantic roles so theme modes and agency brands scale without rewrites.",
      items: [
        { type: "do", title: "Reference semantic tokens in product code", body: "Use --sem-bg-canvas, --sem-action-primary, and --portal-text so Light and Dark themes switch automatically with zero overrides." },
        { type: "dont", title: "Avoid hardcoding raw hex values or primitives in components", body: "Never write raw #ffffff or --gray-1 directly in feature components where semantic aliases exist." }
      ]
    },
    "section-dev-anatomy": {
      lead: "Align design slots with engineering props so components stay composable and avoid variant explosion.",
      items: [
        { type: "do", title: "Compose components with predictable slots and booleans", body: "Expose clean leading-icon, label, and state props instead of duplicating separate components for every minor visual tweak." },
        { type: "dont", title: "Avoid absolute positioning inside flexible UI containers", body: "Always rely on flex/grid flow and 4px padding tokens so translated Philippine copy expands without overlapping." }
      ]
    },
    "section-dev-governance": {
      lead: "Protect system consistency through lightweight PR gates, accessibility verification, and clear ownership.",
      items: [
        { type: "do", title: "Audit existing patterns before creating new components", body: "Check Foundations, Components, and Patterns first, and validate every addition against WCAG 2.1 AA and mobile breakpoints." },
        { type: "dont", title: "Avoid shipping undocumented one-off components", body: "Never merge undocumented custom styles or silently break existing semantic token names without a migration path." }
      ]
    },
    "section-found-states": {
      lead: "Every interactive control must clearly communicate resting, hover, keyboard focus, disabled, and error states.",
      items: [
        { type: "do", title: "Keep keyboard focus rings unmistakable", body: "Maintain a 2px Sovereign Blue focus outline with 2px offset across buttons, inputs, cards, and custom dropdowns." },
        { type: "dont", title: "Avoid removing focus outlines for aesthetics", body: "Never apply outline: none without providing an equally high-contrast :focus-visible replacement." }
      ]
    },
    "section-found-dataviz": {
      lead: "Design public charts so citizens understand spending and service metrics accurately at a glance.",
      items: [
        { type: "do", title: "Pair color series with direct labels and tabular numerals", body: "Always label bars and totals directly in PHP with font-variant-numeric: tabular-nums so values align cleanly." },
        { type: "dont", title: "Avoid relying on color alone or 3D pie charts", body: "Never encode critical public budget data solely through hue without text values or accessible legend labels." }
      ]
    },
    "section-found-i18n": {
      lead: "Plan every layout for up to 40% text expansion across all eight Philippine languages.",
      items: [
        { type: "do", title: "Use flexible heights and semantic lang attributes", body: "Allow multi-line wrapping inside buttons, tabs, and headings, and keep Philippine dates in Asia/Manila (PHT)." },
        { type: "dont", title: "Avoid fixed-width text containers that truncate translations", body: "Never clip localized labels with rigid fixed pixel widths or single-line ellipsis on primary CTAs." }
      ]
    },
    "section-dev-status": {
      lead: "Use the cross-platform readiness matrix to verify component maturity before adopting in production portals.",
      items: [
        { type: "do", title: "Ship Stable components for mission-critical citizen flows", body: "Verify Dark Mode, WCAG 2.1 AA, and 8-language status before deploying forms, payments, or ID workflows." },
        { type: "dont", title: "Avoid deploying Beta motion effects without reduced-motion guards", body: "Always test prefers-reduced-motion before enabling experimental effects in production." }
      ]
    },
    "section-pat-editorial": {
      lead: "Pair high-contrast carbon surfaces and warm clay accents with disciplined whitespace for flagship launches.",
      items: [
        { type: "do", title: "Anchor dark editorial heroes with crisp 1px hairlines", body: "Use #030302 and #1a1e22 layered surfaces with subtle 1px borders and generous padding around embedded product previews." },
        { type: "dont", title: "Avoid mixing heavy glow gradients with muted clay accents", body: "Let photography, typography, and structured cards carry visual hierarchy without decorative neon clutter." }
      ]
    }
  };

  Object.entries(PAGE_DODONTS).forEach(([sectionId, cfg]) => {
    const sec = document.getElementById(sectionId);
    if (!sec) return;
    const container = sec.querySelector(":scope > .content-container");
    if (!container) return;
    const block = document.createElement("div");
    block.className = "section-block section-block--dodont";
    block.innerHTML = `
      <h2 class="section-heading" style="margin-bottom:10px;">Do's &amp; Don'ts.</h2>
      <p class="dodont-lead">${cfg.lead}</p>
      <div class="dodont-grid">
        ${cfg.items.map((item) => `
          <div class="dodont-card dodont-card--${item.type}">
            <div class="dodont-card__label">${item.type === "do" ? "Do" : "Don't"}</div>
            <h3 class="dodont-card__title">${item.title}</h3>
            <p class="dodont-card__body">${item.body}</p>
          </div>
        `).join("")}
      </div>
    `;
    container.appendChild(block);
  });

  // Re-scan dynamically injected blocks (like contextual Do's & Don'ts) and re-apply active language
  if (typeof scanAutoI18n === "function") {
    scanAutoI18n();
    applyLanguage(savedLang, true);
  }

  // --------------------------------------------------------------------------
  // Get Started Hero Scroll Cue & Global Page Scroll-Reveal Animations
  // --------------------------------------------------------------------------
  const overviewScrollCue = document.getElementById("overviewScrollCue");
  const overviewExploreAnchor = document.getElementById("overviewExploreAnchor");
  function syncOverviewScrollCue() {
    if (!overviewScrollCue) return;
    overviewScrollCue.classList.toggle("is-hidden", window.scrollY > 24);
  }
  if (overviewScrollCue && overviewExploreAnchor) {
    overviewScrollCue.addEventListener("click", () => {
      overviewExploreAnchor.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    window.addEventListener("scroll", syncOverviewScrollCue, { passive: true });
    syncOverviewScrollCue();
  }

  const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealSelectors = [
    ".page-section > .content-container > .doc-header",
    ".page-section > .content-container > .section-block",
    ".page-section > .content-container > .bg-dark-band",
    ".page-section > .bg-dark-band",
    ".pds-hero__eyebrow",
    ".pds-hero__grid",
    ".pds-entry-tile",
    ".vibe-welcome-center > *"
  ].join(", ");

  document.querySelectorAll(revealSelectors).forEach((el) => {
    if (el.hidden) return;
    el.classList.add("bg-reveal");
  });

  // Subtle stagger on Get Started entry tiles and Welcome center items
  document.querySelectorAll(".pds-entry-tile").forEach((tile, idx) => {
    tile.style.setProperty("--reveal-delay", (idx * 70) + "ms");
  });
  document.querySelectorAll(".vibe-welcome-center > *").forEach((item, idx) => {
    item.style.setProperty("--reveal-delay", (idx * 65) + "ms");
  });

  let revealObserver = null;
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px -20px 0px" }
    );
  }

  function triggerSectionReveals(sectionEl) {
    if (!sectionEl) return;
    const targets = Array.from(sectionEl.querySelectorAll(".bg-reveal")).filter((el) => !el.hidden);
    if (!targets.length) return;

    if (prefersReducedMotion || !revealObserver) {
      targets.forEach((el) => el.classList.add("is-in"));
      return;
    }

    targets.forEach((el) => {
      revealObserver.unobserve(el);
      el.classList.remove("is-in");
    });

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const vh = window.innerHeight || document.documentElement.clientHeight;
        targets.forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.top < vh * 0.96 && rect.bottom > 0) {
            el.classList.add("is-in");
          } else {
            revealObserver.observe(el);
          }
        });
      });
    });
  }

  // Card icon tap rebound animation on click (Get Started page only)
  document.addEventListener("click", (e) => {
    const overview = e.target.closest("#section-overview");
    if (!overview) return;
    const card = e.target.closest(".pds-entry-tile, .axa-principle-card, .bg-link-tile");
    if (!card) return;
    const icon = card.querySelector(".vibe-pillar-icon");
    if (!icon) return;
    icon.classList.remove("is-tapped");
    void icon.offsetWidth;
    icon.classList.add("is-tapped");
    setTimeout(() => icon.classList.remove("is-tapped"), 460);
  });

  // --------------------------------------------------------------------------
  // Token Architecture Trace, Component Anatomy Inspector & Governance Gate
  // --------------------------------------------------------------------------
  const TOKEN_TRACES = {
    action: [
      { layer: "1. Primitive", token: "--blue-9", light: "#296ef1", dark: "#296ef1", note: "Core Philippine Sovereign Blue scale step." },
      { layer: "2. Semantic", token: "--sem-action-primary", light: "var(--blue-9)", dark: "var(--blue-9)", note: "Primary CTA fill and active navigation state." },
      { layer: "3. Component", token: ".bg-btn--blue", light: "#296ef1 / #ffffff", dark: "#296ef1 / #ffffff", note: "Applied to 1000px pill primary actions." }
    ],
    surface: [
      { layer: "1. Primitive", token: "--gray-1 / --gray-12", light: "#ffffff", dark: "#1d1d1f", note: "Neutral monochrome base steps." },
      { layer: "2. Semantic", token: "--sem-bg-elevated", light: "#ffffff", dark: "#1d1d1f", note: "Elevated card surface with zero drop shadow." },
      { layer: "3. Component", token: ".bg-link-tile", light: "#ffffff on #f5f5f7", dark: "#1d1d1f on #141416", note: "28px radius card container with 26px padding." }
    ],
    danger: [
      { layer: "1. Primitive", token: "--red-9", light: "#f93b3e", dark: "#f93b3e", note: "Philippine Valor Red alert step." },
      { layer: "2. Semantic", token: "--sem-status-danger-fg", light: "#b81d20", dark: "#ff6b6d", note: "WCAG AA high-contrast alert foreground." },
      { layer: "3. Component", token: ".dodont-card--dont", light: "rgba(249,59,62,0.1)", dark: "rgba(249,59,62,0.22)", note: "Tinted pill badge and destructive confirmation CTA." }
    ],
    border: [
      { layer: "1. Primitive", token: "--gray-6", light: "#d6d6d6", dark: "rgba(255,255,255,0.14)", note: "1px hairline neutral step." },
      { layer: "2. Semantic", token: "--portal-border", light: "#d6d6d6", dark: "rgba(255,255,255,0.14)", note: "Dividers, input outlines, and modal boundaries." },
      { layer: "3. Component", token: ".cmd-modal", light: "1px solid #d6d6d6", dark: "1px solid rgba(255,255,255,0.14)", note: "Replaces cast drop shadows on overlays." }
    ]
  };

  const tracePanel = document.getElementById("tokenTracePanel");
  const traceTabs = document.getElementById("tokenTraceTabs");
  function renderTokenTrace(key) {
    if (!tracePanel) return;
    const rows = TOKEN_TRACES[key] || TOKEN_TRACES.action;
    tracePanel.innerHTML = rows
      .map(
        (r) => `<div class="ds-trace-card">
          <span class="bg-badge bg-badge--blue" style="width:fit-content;">${r.layer}</span>
          <code style="font-family:var(--font-mono);font-size:14px;font-weight:600;color:var(--portal-text);">${r.token}</code>
          <div style="font-size:12px;color:var(--portal-muted);">Light: <strong>${r.light}</strong> · Dark: <strong>${r.dark}</strong></div>
          <p style="margin:0;font-size:13px;color:var(--portal-muted);line-height:1.5;">${r.note}</p>
        </div>`
      )
      .join("");
  }
  renderTokenTrace("action");
  if (traceTabs) {
    traceTabs.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-trace]");
      if (!btn) return;
      traceTabs.querySelectorAll(".bg-chip").forEach((c) => c.classList.remove("is-selected"));
      btn.classList.add("is-selected");
      renderTokenTrace(btn.dataset.trace);
    });
  }

  const ANATOMY_SPECS = {
    button: {
      preview: `<button class="bg-btn bg-btn--blue" type="button" style="pointer-events:none;"><span>Submit Application</span><span aria-hidden="true">&rarr;</span></button>`,
      callouts: ["1. 1000px Pill Container", "2. 14px/500 Label", "3. 8px Icon Gap", "4. 44px Touch Height"],
      rows: [
        ["1. Container", "--radius-pill (1000px) · min-height: 44px", "variant: filled | outline | ghost", "44px minimum touch target"],
        ["2. Label", "14px / 500 · --font-body", "label: string", "Verb-object clarity; no generic 'Click here'"],
        ["3. Icon Slot", "16px stroke 1.75px · gap: 8px", "leadingIcon / trailingIcon", "aria-hidden='true' when paired with text"],
        ["4. Focus Ring", "2px solid --bg-blue · offset 2px", ":focus-visible", "Always visible for keyboard Tab navigation"]
      ]
    },
    card: {
      preview: `<div class="bg-link-tile" style="max-width:320px;width:100%;cursor:default;min-height:auto;"><div class="bg-link-tile__header"><span class="bg-link-tile__kicker">PSA · Civil Registry</span></div><div class="bg-link-tile__content"><h3 class="bg-link-tile__title" style="font-size:18px;">PhilSys National ID</h3><p class="bg-link-tile__desc">Official digital identity accepted across all agencies.</p></div></div>`,
      callouts: ["1. 28px Surface Radius", "2. 26px Inner Padding", "3. Kicker & Title Stack", "4. Zero Drop Shadow"],
      rows: [
        ["1. Surface", "--sem-bg-elevated · border-radius: 28px", "surface: gallery | mist | dark", "4.5:1 text contrast in both Light and Dark"],
        ["2. Padding", "26px desktop · 20px mobile", "density: default | compact", "Consistent 4px grid rhythm"],
        ["3. Header Slot", "Kicker 12px/600 uppercase · 14px gap", "kicker, badge, icon", "No decorative leading dots"],
        ["4. Interaction", "Subtle surface shift · zero hover border", "href / onClick", "Full-card link or single primary CTA"]
      ]
    },
    input: {
      preview: `<div style="width:100%;max-width:320px;text-align:left;"><label style="display:block;font-size:13px;font-weight:500;margin-bottom:6px;">PhilSys Common Reference Number</label><input class="bg-input" type="text" value="4812-9045-3118-0294" readonly /></div>`,
      callouts: ["1. Persistent Label", "2. 1px Hairline Border", "3. 44px Field Height", "4. Tabular Numerals"],
      rows: [
        ["1. Label", "13px/500 above field · 6px gap", "label: string (required)", "Explicit for/id association; never placeholder-only"],
        ["2. Control", "height: 44px · border: 1px --portal-border", "type, value, disabled, error", "caret-color: --bg-blue; visible focus ring"],
        ["3. Helper / Error", "12px · --portal-muted or --bg-red", "helperText, errorMessage", "Linked via aria-describedby and aria-invalid"]
      ]
    }
  };

  const anatomyStage = document.getElementById("anatomyStage");
  const anatomySpecBody = document.getElementById("anatomySpecBody");
  const anatomySwitch = document.getElementById("anatomySwitch");
  function renderAnatomy(key) {
    const spec = ANATOMY_SPECS[key] || ANATOMY_SPECS.button;
    if (anatomyStage) {
      anatomyStage.innerHTML = `${spec.preview}<div class="ds-callout-row">${spec.callouts
        .map((c, i) => `<span class="ds-callout-pill"><span class="ds-callout-num">${i + 1}</span><span>${c.replace(/^\d+\.\s*/, "")}</span></span>`)
        .join("")}</div>`;
    }
    if (anatomySpecBody) {
      anatomySpecBody.innerHTML = spec.rows
        .map((r) => `<tr><td><strong>${r[0]}</strong></td><td><code>${r[1]}</code></td><td>${r[2]}</td><td>${r[3]}</td></tr>`)
        .join("");
    }
  }
  renderAnatomy("button");
  if (anatomySwitch) {
    anatomySwitch.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-anatomy]");
      if (!btn) return;
      anatomySwitch.querySelectorAll(".bg-chip").forEach((c) => c.classList.remove("is-selected"));
      btn.classList.add("is-selected");
      renderAnatomy(btn.dataset.anatomy);
    });
  }

  const govList = document.getElementById("govReadinessList");
  const govBadge = document.getElementById("govReadinessBadge");
  if (govList && govBadge) {
    const syncGov = () => {
      const checks = govList.querySelectorAll(".gov-gate-check");
      const done = Array.from(checks).filter((c) => c.checked).length;
      govBadge.textContent = `${done} of ${checks.length} Verified`;
    };
    govList.addEventListener("change", syncGov);
  }

  function initSectionScrollReveal() {
    const activePage = document.querySelector(".page-section.is-active");
    if (!activePage) return;
    const blocks = Array.from(activePage.querySelectorAll(".section-block"));
    if (typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      blocks.forEach((b) => { b.classList.remove("ds-scroll-reveal"); b.classList.add("is-inview"); });
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-inview");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -8% 0px" }
    );
    blocks.forEach((b) => {
      b.classList.add("ds-scroll-reveal");
      const rect = b.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        b.classList.add("is-inview");
      } else {
        b.classList.remove("is-inview");
        obs.observe(b);
      }
    });
  }

  // Studio Workspace Icon Rail & Mode Selector Card
  const studioCollapseBtn = document.getElementById("studioSidebarCollapseBtn");
  if (studioCollapseBtn) {
    studioCollapseBtn.addEventListener("click", () => {
      if (window.innerWidth <= 960) {
        setDrawerOpen(false);
      } else {
        document.body.classList.add("sidebar-collapsed");
      }
    });
  }

  const railBtns = document.querySelectorAll(".studio-rail__btn[data-rail-cat]");
  const navCatGroups = document.querySelectorAll(".nav-accordion[data-nav-cat]");
  const sidebarCatHeading = document.getElementById("sidebarCatHeading");

  function setActiveNavCategory(cat) {
    if (!cat) return;
    navCatGroups.forEach((grp) => {
      const match = grp.dataset.navCat === cat;
      grp.classList.toggle("is-cat-active", match);
      if (match) {
        const list = grp.querySelector(".nav-accordion__list");
        const btn = grp.querySelector(".nav-accordion__btn");
        if (list) list.hidden = false;
        if (btn) btn.setAttribute("aria-expanded", "true");
        if (sidebarCatHeading && btn) {
          const titleSpan = btn.querySelector("span:first-child");
          if (titleSpan) sidebarCatHeading.textContent = titleSpan.textContent.trim();
        }
      }
    });
    railBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.railCat === cat));
  }

  function syncCategoryFromRoute(routeName) {
    const activeItem = document.querySelector(`.portal-sidebar .nav-item[data-route="${routeName}"]`);
    const parentGrp = activeItem ? activeItem.closest(".nav-accordion[data-nav-cat]") : null;
    if (parentGrp && parentGrp.dataset.navCat) {
      setActiveNavCategory(parentGrp.dataset.navCat);
    }
  }

  railBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Keep sidebar open and switch strictly to the selected category
      document.body.classList.remove("sidebar-collapsed");
      const cat = btn.dataset.railCat;
      setActiveNavCategory(cat);
      const r = btn.dataset.railRoute;
      if (r) navigate(r);
    });
  });

  // Allow searching across all categories when typing in sidebar search
  const sbSearchInput = document.getElementById("sidebarSearchInput");
  if (sbSearchInput && sidebar) {
    sbSearchInput.addEventListener("input", () => {
      sidebar.classList.toggle("is-searching", sbSearchInput.value.trim().length > 0);
    });
  }

  window.addEventListener("hashchange", () => {
    const r = (window.location.hash || "#overview").replace("#", "");
    syncCategoryFromRoute(r);
  });
  syncCategoryFromRoute((window.location.hash || "#overview").replace("#", ""));

  const studioRailThemeBtn = document.getElementById("studioRailThemeBtn");
  const studioModeOpts = document.querySelectorAll(".studio-mode-opt[data-studio-theme]");
  function syncStudioModeCard() {
    const cur = document.documentElement.getAttribute("data-theme") || "light";
    studioModeOpts.forEach((opt) => {
      const match = opt.dataset.studioTheme === cur;
      opt.classList.toggle("is-selected", match);
      opt.setAttribute("aria-checked", String(match));
    });
  }
  studioModeOpts.forEach((opt) => {
    opt.addEventListener("click", () => {
      const next = opt.dataset.studioTheme;
      if (!next) return;
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("bettergov_theme", next); } catch (e) { }
      const lbl = document.getElementById("themeToggleLabel");
      if (lbl) lbl.textContent = next === "dark" ? "Light" : "Dark";
      syncStudioModeCard();
    });
  });
  if (studioRailThemeBtn) {
    studioRailThemeBtn.addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme") || "light";
      const next = cur === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("bettergov_theme", next); } catch (e) { }
      syncStudioModeCard();
    });
  }
  const topThemeBtn = document.getElementById("themeToggleBtn");
  if (topThemeBtn) {
    topThemeBtn.addEventListener("click", () => setTimeout(syncStudioModeCard, 10));
  }
  syncStudioModeCard();

  const densityBtns = document.querySelectorAll("[data-studio-density]");
  densityBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const d = btn.dataset.studioDensity || "default";
      document.documentElement.setAttribute("data-density", d);
      densityBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("studio-pill--solid", active);
        b.classList.toggle("studio-pill--ghost", !active);
        b.setAttribute("aria-checked", String(active));
      });
    });
  });

  function syncPreviewStagesToTheme() {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const targetSurface = isDark ? "dark" : "light";
    document.querySelectorAll(".wb-toggle").forEach((toggle) => {
      const targetBtn = toggle.querySelector(`button[data-surface="${targetSurface}"]`);
      if (targetBtn) targetBtn.click();
    });
  }
  syncPreviewStagesToTheme();
  new MutationObserver((mutations) => {
    if (mutations.some((m) => m.attributeName === "data-theme")) {
      syncPreviewStagesToTheme();
    }
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  // Show sidebar scrollbar only while actively scrolling or hovered
  if (sidebar) {
    let sidebarScrollTimer = null;
    sidebar.addEventListener("scroll", () => {
      sidebar.classList.add("is-scrolling");
      clearTimeout(sidebarScrollTimer);
      sidebarScrollTimer = setTimeout(() => sidebar.classList.remove("is-scrolling"), 900);
    }, { passive: true });
  }

  // Interactive Demos for New Foundations, Components, Patterns & Inputs Pages
  const densityDemoTabs = document.getElementById("dsDensityDemoTabs");
  const densityPreview = document.getElementById("dsDensityPreview");
  if (densityDemoTabs && densityPreview) {
    densityDemoTabs.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-demo-density]");
      if (!btn) return;
      densityDemoTabs.querySelectorAll(".bg-chip").forEach((c) => c.classList.remove("is-selected"));
      btn.classList.add("is-selected");
      densityPreview.setAttribute("data-density", btn.dataset.demoDensity);
    });
  }

  const segDemo = document.getElementById("dsSegDemo");
  if (segDemo) {
    segDemo.addEventListener("click", (e) => {
      const btn = e.target.closest(".ds-segmented__btn");
      if (!btn) return;
      segDemo.querySelectorAll(".ds-segmented__btn").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-selected", String(b === btn));
      });
    });
  }

  const slotPicker = document.getElementById("dsSlotPicker");
  if (slotPicker) {
    slotPicker.addEventListener("click", (e) => {
      const btn = e.target.closest(".bg-chip");
      if (!btn) return;
      slotPicker.querySelectorAll(".bg-chip").forEach((c) => c.classList.toggle("is-selected", c === btn));
    });
  }

  const dsWizBody = document.getElementById("dsWizardBody");
  const dsWizSteps = document.querySelectorAll("#dsWizardSteps .ds-step");
  const dsWizPrev = document.getElementById("dsWizPrev");
  const dsWizNext = document.getElementById("dsWizNext");
  if (dsWizBody && dsWizPrev && dsWizNext) {
    let dsWizIdx = 1;
    const dsWizCopy = {
      1: "Step 1 of 3: Enter legal name and PhilSys Number (PSN) to verify identity before choosing a consular branch.",
      2: "Step 2 of 3: Select nearest DFA Aseana or regional consular office and choose an available PHT time slot.",
      3: "Step 3 of 3: Confirmed. Your reference code BG-2026-8419 and QR confirmation are ready for offline download."
    };
    const renderDsWiz = () => {
      dsWizBody.innerHTML = `<p style="margin:0;color:var(--portal-muted);">${dsWizCopy[dsWizIdx]}</p>`;
      dsWizSteps.forEach((s) => s.classList.toggle("is-active", Number(s.dataset.step) <= dsWizIdx));
      dsWizPrev.disabled = dsWizIdx === 1;
      dsWizNext.textContent = dsWizIdx === 3 ? "Restart Flow" : "Continue →";
    };
    dsWizPrev.addEventListener("click", () => { if (dsWizIdx > 1) { dsWizIdx -= 1; renderDsWiz(); } });
    dsWizNext.addEventListener("click", () => { dsWizIdx = dsWizIdx < 3 ? dsWizIdx + 1 : 1; renderDsWiz(); });
    renderDsWiz();
  }

    const maskPhone = document.getElementById("dsMaskPhone");
    const maskPhoneMsg = document.getElementById("dsMaskPhoneMsg");
    if (maskPhone && maskPhoneMsg) {
      maskPhone.addEventListener("input", () => {
        const ok = /^\+63\s?9\d{2}\s?\d{3}\s?\d{4}$/.test(maskPhone.value.trim());
        maskPhoneMsg.textContent = ok ? "Valid Philippine mobile format (+63)" : "Format: +63 9XX XXX XXXX";
        maskPhoneMsg.style.color = ok ? "#16a34a" : "var(--portal-muted)";
      });
    }

    const maskTin = document.getElementById("dsMaskTin");
    const maskTinMsg = document.getElementById("dsMaskTinMsg");
    if (maskTin && maskTinMsg) {
      maskTin.addEventListener("input", () => {
        const ok = /^\d{3}-\d{3}-\d{3}-\d{3}$/.test(maskTin.value.trim());
        maskTinMsg.textContent = ok ? "Valid 12-digit BIR TIN format" : "Format: XXX-XXX-XXX-000";
        maskTinMsg.style.color = ok ? "#16a34a" : "var(--portal-muted)";
      });
    }

    // Interactive Multi-Select Batch Table Toolbar
    const batchAll = document.getElementById("dsBatchAll");
    const batchChks = Array.from(document.querySelectorAll(".ds-batch-chk"));
    const batchBar = document.getElementById("dsBatchBar");
    const batchCount = document.getElementById("dsBatchCount");
    const batchApprove = document.getElementById("dsBatchApprove");
    const batchClear = document.getElementById("dsBatchClear");
    if (batchBar && batchCount && batchChks.length) {
      const syncBatch = () => {
        const checked = batchChks.filter((c) => c.checked).length;
        batchBar.hidden = checked === 0;
        batchCount.textContent = `${checked} ${checked === 1 ? "record" : "records"} selected`;
        if (batchAll) batchAll.checked = checked === batchChks.length;
      };
      if (batchAll) {
        batchAll.addEventListener("change", () => {
          batchChks.forEach((c) => { c.checked = batchAll.checked; });
          syncBatch();
        });
      }
      batchChks.forEach((c) => c.addEventListener("change", syncBatch));
      if (batchClear) {
        batchClear.addEventListener("click", () => {
          batchChks.forEach((c) => { c.checked = false; });
          syncBatch();
        });
      }
      if (batchApprove) {
        batchApprove.addEventListener("click", () => {
          const n = batchChks.filter((c) => c.checked).length;
          showToast(`Approved ${n} citizen ${n === 1 ? "record" : "records"}`);
          batchChks.forEach((c) => { c.checked = false; });
          syncBatch();
        });
      }
    }

    // Interactive Guides Library Filter
    const guidesFilter = document.getElementById("dsGuidesFilter");
    if (guidesFilter) {
      const guideCards = Array.from(document.querySelectorAll("#section-start-guides .ds-guide-card[data-tags]"));
      guidesFilter.addEventListener("click", (e) => {
        const chip = e.target.closest("[data-guide-tag]");
        if (!chip) return;
        const tag = chip.dataset.guideTag;
        guidesFilter.querySelectorAll("[data-guide-tag]").forEach((btn) => {
          const active = btn === chip;
          btn.classList.toggle("is-selected", active);
          btn.setAttribute("aria-selected", active ? "true" : "false");
        });
        guideCards.forEach((card) => {
          const tags = (card.dataset.tags || "").split(" ");
          card.hidden = tag !== "all" && !tags.includes(tag);
        });
      });
    }

    // Interactive AI-Ready Roadmap Status Cycling
    const roadmapList = document.getElementById("dsRoadmapList");
    if (roadmapList) {
      const rmOrder = ["verified", "progress", "gap"];
      const rmLabels = { verified: "Verified", progress: "In Progress", gap: "Gap" };
      const syncRoadmapCounts = () => {
        const rows = Array.from(roadmapList.querySelectorAll(".ds-roadmap-row"));
        const v = rows.filter((r) => r.dataset.status === "verified").length;
        const p = rows.filter((r) => r.dataset.status === "progress").length;
        const g = rows.filter((r) => r.dataset.status === "gap").length;
        const elV = document.getElementById("dsRmVerified");
        const elP = document.getElementById("dsRmProgress");
        const elG = document.getElementById("dsRmGap");
        if (elV) elV.textContent = String(v);
        if (elP) elP.textContent = String(p);
        if (elG) elG.textContent = String(g);
      };
      roadmapList.addEventListener("click", (e) => {
        const row = e.target.closest(".ds-roadmap-row");
        if (!row) return;
        const nextIdx = (rmOrder.indexOf(row.dataset.status) + 1) % rmOrder.length;
        const next = rmOrder[nextIdx];
        row.dataset.status = next;
        const badge = row.querySelector(".ds-rm-badge");
        if (badge) badge.textContent = rmLabels[next];
        syncRoadmapCounts();
      });
      syncRoadmapCounts();
    }

    // Interactive Nested Corner Radius Calculator
    const radOuter = document.getElementById("dsRadOuter");
    const radPad = document.getElementById("dsRadPad");
    if (radOuter && radPad) {
      const syncRadiusCalc = () => {
        const o = Number(radOuter.value);
        const p = Number(radPad.value);
        const inner = Math.max(0, o - p);
        const elOV = document.getElementById("dsRadOuterVal");
        const elPV = document.getElementById("dsRadPadVal");
        const elIV = document.getElementById("dsRadInnerVal");
        const outerBox = document.getElementById("dsRadOuterBox");
        const innerBox = document.getElementById("dsRadInnerBox");
        if (elOV) elOV.textContent = `${o}px`;
        if (elPV) elPV.textContent = `${p}px`;
        if (elIV) elIV.textContent = `${inner}px`;
        if (outerBox) {
          outerBox.style.borderRadius = `${o}px`;
          outerBox.style.padding = `${p}px`;
        }
        if (innerBox) innerBox.style.borderRadius = `${inner}px`;
      };
      radOuter.addEventListener("input", syncRadiusCalc);
      radPad.addEventListener("input", syncRadiusCalc);
      syncRadiusCalc();
    }

    // Interactive Security & Testing Pre-Ship Gate Checklist
    const secChecklist = document.getElementById("dsSecChecklist");
    if (secChecklist) {
      const syncSecCount = () => {
        const passed = secChecklist.querySelectorAll('.ds-roadmap-row[data-status="verified"]').length;
        const el = document.getElementById("dsSecPassed");
        if (el) el.textContent = String(passed);
      };
      secChecklist.addEventListener("click", (e) => {
        const row = e.target.closest(".ds-roadmap-row");
        if (!row) return;
        const isPassed = row.dataset.status === "verified";
        row.dataset.status = isPassed ? "progress" : "verified";
        const badge = row.querySelector(".ds-rm-badge");
        if (badge) badge.textContent = isPassed ? "Pending" : "Passed";
        syncSecCount();
      });
      syncSecCount();
    }

    // Interactive Design Agents & Skills Workbench (Switch, Copy, Download SKILL.md)
    const skillPicker = document.getElementById("dsSkillPicker");
    const skillCodeEl = document.getElementById("dsAgentSkillCode");
    const skillFileEl = document.getElementById("dsAgentSkillFilename");
    const downloadSkillBtn = document.getElementById("dsDownloadSkillBtn");
    if (skillPicker && skillCodeEl && skillFileEl) {
      const AGENT_SKILLS = {
        "token-review": {
          file: "bettergov-token-review/SKILL.md",
          downloadName: "bettergov-token-review-SKILL.md",
          content: `---\nname: bettergov-token-review\ndescription: Audit a UI component against BetterGov.PH semantic tokens and WCAG AA rules.\n---\n# Scope & Boundaries\n- Only inspect semantic token usage, contrast, focus rings, and 4px spacing alignment.\n- Do not rewrite unrelated business logic or swap the BetterGov.PH font stack.\n\n# Required Context\n- tokens/foundations.css\n- tokens/tokens.css\n- TOKENS.md\n\n# Done Criteria\n1. Zero hardcoded hex colors or raw pixel spacing outside the 4px scale.\n2. Focus rings visible at 2px with >= 3:1 non-text contrast in Light and Dark modes.\n3. Report lists exact file, line, failing rule, and drop-in semantic token replacement.`
        },
        "component-docs": {
          file: "bettergov-component-docs/SKILL.md",
          downloadName: "bettergov-component-docs-SKILL.md",
          content: `---\nname: bettergov-component-docs\ndescription: Generate BetterGov.PH anatomy specs, state matrices, and WCAG tables from component code.\n---\n# Scope & Boundaries\n- Read the target component CSS/JSX and extract slots, states, keyboard bindings, and ARIA roles.\n- Keep copy concise, plain-language, and free of em-dashes or third-party brand mentions.\n\n# Required Context\n- tokens/tokens.css\n- docs/index.html (existing component section structure)\n\n# Done Criteria\n1. Anatomy table lists every slot, semantic token, and min touch target (44px/48px).\n2. State matrix covers Default, Hover, Focus-Visible, Active, Disabled, and Error.\n3. Accessibility section specifies ARIA roles, keyboard shortcuts, and screen reader labels.`
        },
        "design-review": {
          file: "bettergov-design-review/SKILL.md",
          downloadName: "bettergov-design-review-SKILL.md",
          content: `---\nname: bettergov-design-review\ndescription: Grade pull requests and Figma frames against BetterGov.PH foundations and citizen UX rules.\n---\n# Scope & Boundaries\n- Evaluate spacing, concentric corner radii, Light/Dark contrast, mobile reflow (320px), and 8-language i18n readiness.\n- Prioritize blocking accessibility defects over subjective visual preferences.\n\n# Required Context\n- tokens/foundations.css\n- Figma MCP get_variable_defs (when reviewing Figma frames)\n\n# Done Criteria\n1. Every finding cites the exact BetterGov.PH foundation rule and severity (Blocker / Warning).\n2. Verifies nested radius formula: innerRadius = max(0, outerRadius - padding).\n3. Confirms zero horizontal overflow at 320px and prefers-reduced-motion compliance.`
        }
      };

      let activeSkillId = "token-review";
      const loadSkill = (id) => {
        const item = AGENT_SKILLS[id];
        if (!item) return;
        activeSkillId = id;
        skillFileEl.textContent = item.file;
        skillCodeEl.textContent = item.content;
        skillPicker.querySelectorAll("[data-skill-id]").forEach((btn) => {
          const active = btn.dataset.skillId === id;
          btn.classList.toggle("is-selected", active);
          btn.setAttribute("aria-selected", active ? "true" : "false");
        });
      };

      skillPicker.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-skill-id]");
        if (btn) loadSkill(btn.dataset.skillId);
      });

      document.querySelectorAll("[data-load-skill]").forEach((btn) => {
        btn.addEventListener("click", () => {
          loadSkill(btn.dataset.loadSkill);
          const wb = document.getElementById("dsAgentSkillWorkbench");
          if (wb) wb.scrollIntoView({ behavior: "smooth", block: "start" });
          showToast(`Loaded ${AGENT_SKILLS[btn.dataset.loadSkill].file}`);
        });
      });

      if (downloadSkillBtn) {
        downloadSkillBtn.addEventListener("click", () => {
          const item = AGENT_SKILLS[activeSkillId] || AGENT_SKILLS["token-review"];
          const blob = new Blob([item.content], { type: "text/markdown;charset=utf-8" });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = item.downloadName;
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
          showToast(`Downloaded ${item.downloadName}`);
        });
      }
    }

    // BetterGov.PH Live REST API Client + Static Edge JSON Fallback
    const BetterGovAPI = (() => {
      const ENDPOINTS = {
        guides: { rest: "/api/v1/guides", static: "./api/v1/guides.json" },
        tokens: { rest: "/api/v1/tokens", static: "./api/v1/tokens.json" },
        roadmap: { rest: "/api/v1/roadmap", static: "./api/v1/roadmap.json" },
        goals: { rest: "/api/v1/goals", static: "./api/v1/goals.json" },
        skills: { rest: "/api/v1/skills", static: "./api/v1/skills.json" },
        "mcp-context": { rest: "/api/v1/mcp/context", static: "./api/v1/mcp-context.json" },
        openapi: { rest: "/api/v1/openapi.json", static: "./api/v1/openapi.json" },
        health: { rest: "/api/v1/health", static: "./api/v1/health.json" }
      };

      async function get(key) {
        const ep = ENDPOINTS[key];
        if (!ep) throw new Error(`Unknown API endpoint: ${key}`);
        const base = window.BETTERGOV_API_URL || "";
        const t0 = performance.now();
        // Prefer static JSON on GitHub Pages, live REST when served via Node server or custom API URL
        const isStaticHost = !base && /github\.io$/i.test(window.location.hostname);
        const primary = isStaticHost ? ep.static : `${base}${ep.rest}`;
        const fallback = isStaticHost ? ep.rest : ep.static;
        let res = await fetch(primary).catch(() => null);
        let usedUrl = primary;
        if (!res || !res.ok || !(res.headers.get("content-type") || "").includes("json")) {
          res = await fetch(fallback);
          usedUrl = fallback;
        }
        const data = await res.json();
        return { status: res.status, ms: Math.max(1, Math.round(performance.now() - t0)), url: usedUrl, data };
      }

      async function saveRoadmap(items) {
        try {
          localStorage.setItem("bettergov_roadmap_v1", JSON.stringify(items));
        } catch (e) { }
        const base = window.BETTERGOV_API_URL || "";
        if (!base && /github\.io$/i.test(window.location.hostname)) {
          return { persisted: "localStorage" };
        }
        try {
          const res = await fetch(`${base}/api/v1/roadmap`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ items })
          });
          if (res.ok) return { persisted: "api" };
        } catch (e) { }
        return { persisted: "localStorage" };
      }

      return { get, saveRoadmap };
    })();
    window.BetterGovAPI = BetterGovAPI;

    // Hydrate saved AI-Ready Roadmap statuses from localStorage / API & persist changes
    if (roadmapList) {
      try {
        const saved = JSON.parse(localStorage.getItem("bettergov_roadmap_v1") || "null");
        if (Array.isArray(saved)) {
          const rows = Array.from(roadmapList.querySelectorAll(".ds-roadmap-row"));
          const labels = { verified: "Verified", progress: "In Progress", gap: "Gap" };
          rows.forEach((row, i) => {
            if (saved[i] && labels[saved[i].status]) {
              row.dataset.status = saved[i].status;
              const b = row.querySelector(".ds-rm-badge");
              if (b) b.textContent = labels[saved[i].status];
            }
          });
          const elV = document.getElementById("dsRmVerified");
          const elP = document.getElementById("dsRmProgress");
          const elG = document.getElementById("dsRmGap");
          if (elV) elV.textContent = String(rows.filter((r) => r.dataset.status === "verified").length);
          if (elP) elP.textContent = String(rows.filter((r) => r.dataset.status === "progress").length);
          if (elG) elG.textContent = String(rows.filter((r) => r.dataset.status === "gap").length);
        }
      } catch (e) { }
      roadmapList.addEventListener("click", () => {
        const rows = Array.from(roadmapList.querySelectorAll(".ds-roadmap-row"));
        const payload = rows.map((r, i) => ({
          id: `f-${i + 1}`,
          order: i + 1,
          title: (r.querySelector("strong") || {}).textContent || "",
          detail: (r.querySelector("small") || {}).textContent || "",
          status: r.dataset.status || "progress"
        }));
        BetterGovAPI.saveRoadmap(payload);
      });
    }

    // Wire Live BetterGov.PH REST API Explorer
    const apiExplorerBtns = document.getElementById("dsApiExplorerBtns");
    const apiExplorerStatus = document.getElementById("dsApiExplorerStatus");
    const apiExplorerOutput = document.getElementById("dsApiExplorerOutput");
    if (apiExplorerBtns && apiExplorerStatus && apiExplorerOutput) {
      const runApiExplorer = async (epKey) => {
        apiExplorerStatus.textContent = `Fetching ${epKey}...`;
        try {
          const result = await BetterGovAPI.get(epKey);
          apiExplorerStatus.textContent = `${result.status} OK · ${result.ms}ms · ${result.url}`;
          apiExplorerOutput.textContent = JSON.stringify(result.data, null, 2);
        } catch (err) {
          apiExplorerStatus.textContent = `Error · ${err.message}`;
          apiExplorerOutput.textContent = JSON.stringify({ error: err.message }, null, 2);
        }
      };
      apiExplorerBtns.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-api-ep]");
        if (!btn) return;
        apiExplorerBtns.querySelectorAll("[data-api-ep]").forEach((b) => b.classList.toggle("is-selected", b === btn));
        runApiExplorer(btn.dataset.apiEp);
      });
      runApiExplorer("guides");
    }

    window.addEventListener("hashchange", () => setTimeout(initSectionScrollReveal, 40));

    const initialRoute = (window.location.hash || "#overview").replace("#", "");
    navigate(initialRoute);
    setTimeout(initSectionScrollReveal, 40);
    refreshLucide();
  }) ();
