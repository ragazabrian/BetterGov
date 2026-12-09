/* BetterGov.PH Design System · Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved. */
/* ==========================================================================
   BetterGov.PH Master Component & Pattern Registry (200+ Interactive Entries)
   Zero-shadow, WCAG 2.1 AA, Light & Dark Mode, Multi-Framework Code Export
   ========================================================================== */
(function () {
  const CATEGORIES = [
    { id: "actions", label: "Actions & Triggers" },
    { id: "navigation", label: "Navigation & Wayfinding" },
    { id: "forms", label: "Forms & Inputs" },
    { id: "selection", label: "Selection & Toggles" },
    { id: "data", label: "Data Display & Charts" },
    { id: "overlays", label: "Overlays & Dialogs" },
    { id: "feedback", label: "Feedback & Recovery" },
    { id: "ai-motion", label: "AI, Voice & Motion" },
    { id: "civic", label: "Philippine Civic & eGov" },
    { id: "auth", label: "Auth, Security & Privacy" },
    { id: "search", label: "Search & Discovery" },
    { id: "payments", label: "Payments & Receipts" },
    { id: "enterprise", label: "Enterprise Workflows" },
    { id: "a11y", label: "Accessibility & Multi-Modal" }
  ];

  // Compact tuple format: [name, kind ("component"|"pattern"), category, previewType, summary, workbenchRoute]
  const RAW_ITEMS = [
    // 1. Actions & Triggers (16)
    ["Primary Pill Button", "component", "actions", "button", "1000px pill CTA in Sovereign Blue for primary citizen actions.", "comp-buttons"],
    ["Secondary Outlined Pill", "component", "actions", "button-ghost", "High-contrast outlined pill button for secondary paths.", "comp-buttons"],
    ["Destructive Action Button", "component", "actions", "button-red", "Valor Red pill button reserved for irreversible cancellations.", "comp-buttons"],
    ["Connected Button Group", "component", "actions", "btn-group", "Joined pill buttons for related view or formatting actions.", "comp-buttons"],
    ["Split Action Button", "component", "actions", "btn-group", "Primary submit button paired with a dropdown menu trigger.", "comp-buttons"],
    ["Circular Icon Button", "component", "actions", "icon-btn", "44px touch-safe circular icon button for toolbars and modals.", "comp-buttons"],
    ["Extended Floating Action Button", "component", "actions", "button", "Icon + label pill anchored above mobile content for main task.", "comp-buttons"],
    ["Copy-to-Clipboard Action", "component", "actions", "copy-id", "One-click copy trigger with instant visual confirmation.", "comp-catalog"],
    ["Download Official PDF Trigger", "component", "actions", "button", "Document download button with file size and format indicator.", "comp-buttons"],
    ["Print-Friendly Certificate Trigger", "component", "actions", "button-ghost", "Invokes clean print stylesheet for official government forms.", "comp-buttons"],
    ["Share Service Sheet Trigger", "component", "actions", "button-ghost", "Opens native or fallback link-sharing sheet for citizens.", "comp-overlays"],
    ["Back-to-Top Floating Pill", "component", "actions", "icon-btn", "Smooth scroll-to-top button on long agency policy pages.", "pat-nav"],
    ["Sticky Bottom Action Bar", "pattern", "actions", "btn-group", "Persistent Save Draft and Continue bar on mobile forms.", "pat-flows"],
    ["Bulk Selection Action Bar", "pattern", "actions", "btn-group", "Appears when multiple agency table rows are checked.", "pat-enterprise"],
    ["Quick-Action Command Strip", "pattern", "actions", "chips", "Row of frequent citizen shortcuts at the top of a dashboard.", "comp-civic"],
    ["Undo Destructive Action Flow", "pattern", "actions", "toast", "Toast notification with instant Undo recovery after delete.", "comp-overlays"],

    // 2. Navigation & Wayfinding (16)
    ["Global Top Header Bar", "component", "navigation", "nav-bar", "Unified 40px height controls with search, language, and theme.", "pat-nav"],
    ["Collapsible Accordion Sidebar", "component", "navigation", "nav-bar", "280px persistent desktop sidebar with grouped route lists.", "pat-nav"],
    ["Floating Mobile Tab Pill", "component", "navigation", "tab-pill", "Card-matched floating bottom navigation dock for mobile apps.", "comp-ai"],
    ["Agency Breadcrumb Trail", "component", "navigation", "breadcrumb", "Hierarchical path indicator across multi-level agency portals.", "pat-nav"],
    ["Numeric Pagination Bar", "component", "navigation", "pagination", "Accessible previous/next and page number controls for lists.", "pat-nav"],
    ["Horizontal Section Tabs", "component", "navigation", "tabs", "WAI-ARIA keyboard-navigable tabs for switching sub-views.", "comp-primitives"],
    ["Vertical Rail Navigation", "component", "navigation", "tab-pill", "Compact icon-first navigation for dense agency dashboards.", "pat-nav"],
    ["In-Page Table of Contents", "component", "navigation", "breadcrumb", "Sticky right-rail anchor links tracking active scroll section.", "pat-nav"],
    ["Skip-to-Main-Content Link", "component", "navigation", "button-ghost", "Keyboard-first bypass link visible on first Tab press.", "accessibility"],
    ["Multi-Agency Switcher Menu", "component", "navigation", "dropdown", "Dropdown menu to switch between PhilSys, PSA, DFA, and LGU.", "comp-primitives"],
    ["Hierarchical Tree View", "component", "navigation", "accordion", "Expandable directory for legal statutes and agency folders.", "patterns"],
    ["Step Progress Navigation", "component", "navigation", "stepper", "Visual 3-to-5 step indicator for citizen applications.", "pat-flows"],
    ["Deep-Link Hash Router", "pattern", "navigation", "nav-bar", "Bookmarkable client-side routes synced with browser history.", "pat-nav"],
    ["Mobile Drawer Menu Flow", "pattern", "navigation", "nav-bar", "Slide-over accessible navigation drawer with focus trap.", "pat-nav"],
    ["Hub-and-Spoke Portal Layout", "pattern", "navigation", "cards", "Overview entry tiles linking to specialized agency modules.", "overview"],
    ["Contextual Back Navigation", "pattern", "navigation", "breadcrumb", "Preserves filter state when returning from detail views.", "pat-nav"],

    // 3. Forms & Inputs (20)
    ["Standard Text Input", "component", "forms", "input", "44px accessible text field with clear focus ring and helper text.", "comp-forms"],
    ["Philippine Mobile Input (+63)", "component", "forms", "input-ph", "Formatted +63 9XX XXX XXXX input with numeric mobile keypad.", "inputs"],
    ["Passcode Reveal Field", "component", "forms", "input", "Password input with accessible Show/Hide visibility toggle.", "inputs"],
    ["6-Digit SMS OTP Grid", "component", "forms", "otp", "Auto-advancing 6-box verification code input with paste support.", "pat-flows"],
    ["Tag & Keyword Input", "component", "forms", "tags", "Interactive multi-tag input with Enter to add and Backspace remove.", "comp-catalog"],
    ["Clearable Search Input", "component", "forms", "input-search", "Pill search input with instant clear button and Escape reset.", "inputs"],
    ["Character-Count Textarea", "component", "forms", "textarea", "Multi-line remarks field with live character budget counter.", "inputs"],
    ["Styled Select Dropdown", "component", "forms", "select", "Native accessible select with unified chevron and zero overlap.", "comp-forms"],
    ["Searchable Combobox", "component", "forms", "input-search", "Type-ahead autocomplete for 1,634 Philippine cities and LGUs.", "comp-civic"],
    ["PHP Currency Input", "component", "forms", "input", "Numeric input prefixed with Philippine Peso sign and decimals.", "comp-civic"],
    ["Date Picker Pill", "component", "forms", "input", "Accessible date input for consular and PSA appointment booking.", "comp-controls"],
    ["Date Range Picker", "component", "forms", "input", "Start and end date selector for tax filing and permit periods.", "comp-controls"],
    ["Time Slot Picker Grid", "component", "forms", "chips", "Selectable appointment slots showing live remaining capacity.", "comp-controls"],
    ["Drag & Drop File Dropzone", "component", "forms", "dropzone", "Accessible file upload area for PDF/JPG civil documents.", "pat-flows"],
    ["Multi-File Upload Queue", "component", "forms", "progress", "Per-file upload progress bars with cancel and retry controls.", "pat-flows"],
    ["Numeric Quantity Stepper", "component", "forms", "stepper-num", "Minus/plus stepper for ordering multiple PSA certificate copies.", "comp-controls"],
    ["Range Value Slider", "component", "forms", "slider", "Smooth range slider for fee estimators and preference tuning.", "comp-controls"],
    ["PSGC Address Cascader", "pattern", "forms", "select", "Linked Region, Province, City/Municipality, and Barangay selects.", "comp-forms"],
    ["Multi-Step Form Wizard", "pattern", "forms", "stepper", "Guided step-by-step intake with draft saving and review step.", "pat-flows"],
    ["Inline Validation & Error Summary", "pattern", "forms", "alert-red", "Top-of-form error list linked directly to invalid input fields.", "comp-forms"],

    // 4. Selection & Toggles (12)
    ["Segmented Control", "component", "selection", "segmented", "Compact pill segmented switcher for 2 to 4 mutually exclusive views.", "comp-controls"],
    ["Toggle Switch", "component", "selection", "switch", "Accessible role=switch control for SMS and privacy preferences.", "comp-controls"],
    ["Filter Chip Group", "component", "selection", "chips", "Multi-select pill chips for filtering agency catalogs and datasets.", "comp-controls"],
    ["Radio Card Group", "component", "selection", "radio", "Rich selectable option cards for Regular vs Express processing.", "comp-primitives"],
    ["Checkbox List & Select All", "component", "selection", "checklist", "Standard and indeterminate checkboxes for document checklists.", "pat-enterprise"],
    ["CSAT 5-Star Rating", "component", "selection", "stars", "Interactive 1 to 5 star citizen satisfaction rating control.", "comp-catalog"],
    ["Binary Helpfulness Toggle", "component", "selection", "btn-group", "Quick Yes/No feedback control at the end of service guides.", "pat-enterprise"],
    ["Inset Grouped Settings List", "component", "selection", "checklist", "Rounded grouped rows pairing labels with switches or chevrons.", "comp-controls"],
    ["Language Selector Pill", "component", "selection", "select", "Instant 8-language Philippine switcher persisted to localStorage.", "overview"],
    ["Theme Mode Switcher", "component", "selection", "segmented", "Zero-flash Light and Dark mode toggle saved across reloads.", "overview"],
    ["Transfer List Pattern", "pattern", "selection", "checklist", "Move permissions or agencies between available and selected lists.", "pat-enterprise"],
    ["Likert Survey Matrix", "pattern", "selection", "stars", "Accessible 5-point citizen feedback scale for ARTA compliance.", "comp-catalog"],

    // 5. Data Display & Charts (18)
    ["KPI Metric Card", "component", "data", "kpi", "High-legibility stat card with live trend pill and period caption.", "comp-catalog"],
    ["Sortable Agency Data Table", "component", "data", "table", "Click-to-sort columns with clear ascending/descending state.", "pat-enterprise"],
    ["Civic Service Link Tile", "component", "data", "cards", "28px gallery white/black card with zero hover stroke and arrow.", "comp-cards"],
    ["Featured 0px Announcement Panel", "component", "data", "featured", "Single hard-edged Sovereign Blue highlight panel per page.", "comp-cards"],
    ["Agency Status Timeline", "component", "data", "timeline", "Vertical milestone tracker from Submitted to Delivered.", "comp-catalog"],
    ["Circular Progress Ring", "component", "data", "ring", "SVG radial completion ring for profile or checklist progress.", "comp-catalog"],
    ["Linear Progress Bar", "component", "data", "progress", "Determinate progress bar for uploads and budget utilization.", "pat-feedback"],
    ["Avatar & Initials Stack", "component", "data", "avatars", "Overlapping officer avatars with accessible count overflow.", "comp-catalog"],
    ["Live Pulse Status Dot", "component", "data", "status-dot", "Subtle animated status indicator for Online/Degraded portals.", "comp-catalog"],
    ["Keycap Shortcut Badge", "component", "data", "kbd", "Monospace keyboard shortcut pills such as Cmd+K and Esc.", "comp-catalog"],
    ["Semantic Status Badge", "component", "data", "badges", "Pill status tags in Philippine Blue, Red, Yellow, and Neutral.", "comp-forms"],
    ["AttentionBox Persistent Notice", "component", "feedback", "alert-blue", "Non-auto-dismissing contextual box in Primary, Warning, Danger, and Neutral.", "comp-catalog"],
    ["EditableHeading Inline Title", "component", "forms", "input", "Click-to-edit agency heading with Enter save and Escape cancel.", "comp-catalog"],
    ["Tipseen Onboarding Coachmark", "component", "overlays", "popover", "Multi-step feature discovery popover with progress dots.", "comp-catalog"],
    ["Counter Pill Badge", "component", "data", "badges", "Tabular numeric counter with 99+ overflow cap for tabs and inboxes.", "comp-catalog"],
    ["Palette ColorPicker", "component", "selection", "chips", "Curated BetterGov.PH swatch picker for status tags and agency labels.", "comp-catalog"],
    ["Accordion Disclosure List", "component", "data", "accordion", "Expandable FAQ and policy disclosure panels with ARIA states.", "comp-primitives"],
    ["Description Key-Value List", "component", "data", "table", "Clean two-column summary list for citizen application details.", "pat-enterprise"],
    ["Budget Allocation Bar Chart", "component", "data", "progress", "Proportional horizontal bars for GAA open budget transparency.", "comp-civic"],
    ["Live PST Clock & Date Strip", "component", "data", "telemetry", "Real-time Asia/Manila Philippine Standard Time header bar.", "comp-civic"],
    ["4-City Weather Telemetry Strip", "component", "data", "telemetry", "Live Open-Meteo temperatures for Manila, Cebu, Davao, Baguio.", "comp-civic"],
    ["Global Currency to PHP Strip", "component", "data", "telemetry", "Live exchange rate converter across 18 global currencies to PHP.", "comp-civic"],
    ["Audit Log Activity Feed", "pattern", "data", "timeline", "Chronological timestamped record of agency approvals and edits.", "comp-catalog"],

    // 6. Overlays & Dialogs (12)
    ["Confirmation Modal Dialog", "component", "overlays", "modal-trigger", "Focused dialog with backdrop, Escape close, and clear actions.", "comp-overlays"],
    ["Mobile Bottom Action Sheet", "component", "overlays", "modal-trigger", "Thumb-reachable bottom sheet with drag handle and action stack.", "comp-overlays"],
    ["Contextual Popover Card", "component", "overlays", "popover", "Anchored info card for fee breakdowns and quick definitions.", "comp-overlays"],
    ["Accessible Tooltip", "component", "overlays", "popover", "Keyboard-focusable and hoverable micro-explanation label.", "comp-primitives"],
    ["Dropdown Action Menu", "component", "overlays", "dropdown", "Overflow-safe WAI-ARIA menu with keyboard arrow support.", "comp-primitives"],
    ["Toast Notification Banner", "component", "overlays", "toast", "Non-blocking bottom status toast with aria-live polite region.", "comp-overlays"],
    ["Command Search Palette (Cmd+K)", "component", "overlays", "input-search", "Instant modal search across every page, component, and token.", "pat-nav"],
    ["Side Inspector Drawer", "component", "overlays", "modal-trigger", "Slide-in detail panel for reviewing citizen case records.", "comp-overlays"],
    ["Destructive Delete Confirmation", "pattern", "overlays", "alert-red", "Explicit two-step confirmation for revoking credentials.", "comp-overlays"],
    ["Session Timeout Warning Modal", "pattern", "overlays", "modal-trigger", "Countdown prompt allowing citizens to extend active session.", "comp-overlays"],
    ["Document Lightbox Preview", "pattern", "overlays", "modal-trigger", "Full-viewport zoomable preview for uploaded IDs and PDFs.", "comp-overlays"],
    ["Guided Onboarding Popover Tour", "pattern", "overlays", "popover", "Step-by-step callout sequence for first-time portal users.", "pat-enterprise"],

    // 7. Feedback & Recovery (12)
    ["Informational Civic Alert", "component", "feedback", "alert-blue", "Sovereign Blue banner for service schedules and portal updates.", "comp-forms"],
    ["Warning Advisory Alert", "component", "feedback", "alert-yellow", "Sun Gold alert for maintenance windows and cutoff reminders.", "comp-forms"],
    ["Error Validation Alert", "component", "feedback", "alert-red", "Valor Red alert with clear corrective recovery instructions.", "comp-forms"],
    ["Skeleton Content Placeholder", "component", "feedback", "skeleton", "Low-motion pulsing placeholder preserving layout before load.", "pat-feedback"],
    ["Empty State Illustration Card", "component", "feedback", "empty", "Helpful zero-data screen with a direct primary next action.", "pat-feedback"],
    ["Error Recovery Card", "component", "feedback", "alert-red", "Graceful offline/server-error state keeping local drafts safe.", "pat-feedback"],
    ["Notification Inbox List", "component", "feedback", "checklist", "Filterable unread/read agency alerts with Mark All Read.", "pat-flows"],
    ["Offline Connectivity Banner", "pattern", "feedback", "alert-yellow", "Persistent notice when provincial mobile data drops offline.", "pat-feedback"],
    ["Auto-Save Draft Indicator", "pattern", "feedback", "status-dot", "Subtle Saved at timestamp reassurance during long forms.", "pat-flows"],
    ["Optimistic UI Update Pattern", "pattern", "feedback", "toast", "Instant visual feedback with automatic rollback on failure.", "pat-feedback"],
    ["404 / Moved Service Recovery", "pattern", "feedback", "empty", "Suggests active agency portals when an old URL is visited.", "pat-feedback"],
    ["Scheduled Maintenance Page", "pattern", "feedback", "alert-yellow", "Clear downtime window in PST with emergency hotline fallback.", "pat-feedback"],

    // 8. AI, Voice & Motion (18)
    ["3D AI Thinking Orb", "component", "ai-motion", "orb", "Particle sphere with Idle, Thinking, and Listening identities.", "comp-ai"],
    ["Animated Bot Avatars", "component", "ai-motion", "avatars", "Civic assistant SVG avatars with distinct state animations.", "comp-ai"],
    ["Citizen Assistant Chat UI", "component", "ai-motion", "chat", "Interactive chat card with streaming replies and ambient bloom.", "comp-ai"],
    ["Tri-Color Streaming Cursor", "component", "ai-motion", "stream", "Live response indicator cycling Philippine Blue, Yellow, and Red.", "comp-ai"],
    ["Border Beam Card", "component", "ai-motion", "beam", "Animated perimeter light traveling around active verification cards.", "comp-effects"],
    ["Voice Glow Visualizer", "component", "ai-motion", "beam", "Amplitude-reactive bottom voice glow for speech interactions.", "comp-effects"],
    ["Magnetic UI Control", "component", "ai-motion", "button", "On-device cursor-attracted buttons with spring return.", "comp-effects"],
    ["Mood Recognition Adaptive Flow", "component", "ai-motion", "alert-blue", "Detects confusion/frustration and surfaces live 8888 support.", "comp-effects"],
    ["Split Text Stagger Reveal", "component", "ai-motion", "split", "Character-by-character spring rise for hero statements.", "comp-motion-vault"],
    ["Numeric Odometer Roll", "component", "ai-motion", "kpi", "Tabular rolling counter for national civic statistics.", "comp-motion-vault"],
    ["Phantom Pointer Trail", "component", "ai-motion", "beam", "Decaying Philippine tri-color canvas trail following cursor.", "comp-motion-vault"],
    ["Sticky Stacking Card Deck", "component", "ai-motion", "cards", "Depth-compressed card stack for guided citizen stories.", "comp-motion-vault"],
    ["3D Orbit Slider & Flip Card", "component", "ai-motion", "cards", "Perspective agency carousel and 180-degree ID verification flip.", "comp-motion-vault"],

    // 9. Philippine Civic & eGov (16)
    ["Official RP Verification Banner", "component", "civic", "gov-banner", "Top bar confirming official Republic of the Philippines portal.", "patterns"],
    ["PhilSys Digital ID Card", "component", "civic", "cards", "Front/back verifiable ePhilID layout with PCN masking.", "comp-motion-vault"],
    ["PSA Civil Registry Flow", "pattern", "civic", "stepper", "Birth, marriage, and CENOMAR ordering with courier tracking.", "comp-ai"],
    ["DFA Passport Booking Pattern", "pattern", "civic", "stepper", "Consular site picker, slot calendar, and PHP 950 fee summary.", "pat-enterprise"],
    ["Emergency Hotline Strip (911/8888)", "component", "civic", "copy-id", "One-click copy cards for 911, 8888, Red Cross 143, NDRRMC.", "comp-civic"],
    ["Civic Telemetry & Status Strip", "component", "civic", "telemetry", "Live PST clock, 4-city weather, and global PHP currency bar.", "comp-civic"],
    ["National Agency Services Directory", "pattern", "civic", "input-search", "Filterable catalog of PhilSys, PSA, DFA, NBI, SSS, BIR, LTO.", "comp-civic"],
    ["PAGASA & Project NOAH Advisory", "pattern", "civic", "alert-red", "Typhoon signal banner paired with barangay flood risk status.", "comp-civic"],
    ["LGU Business Permit Renewal", "pattern", "civic", "stepper", "Unified barangay clearance, BFP, and Mayor's Permit wizard.", "pat-flows"],
    ["Open Budget GAA Tracker", "pattern", "civic", "progress", "Interactive agency budget allocation and disbursement view.", "comp-civic"],
    ["PhilGEPS Procurement Bid Table", "pattern", "civic", "table", "Sortable open-contracting notices with award status badges.", "pat-enterprise"],
    ["RA 10173 Data Privacy Banner", "component", "civic", "privacy", "Compliant consent bar with Accept All and Essential Only.", "comp-catalog"],
    ["8-Language Philippine Switcher", "pattern", "civic", "select", "Live UI translation across English, Filipino, Cebuano, and 5 more.", "overview"],
    ["OFW Consular & Embassy Finder", "pattern", "civic", "input-search", "Global embassy directory with local currency to PHP converter.", "comp-civic"],
    ["Senior & PWD Priority Mode", "pattern", "civic", "switch", "Larger tap targets, higher contrast, and simplified form flow.", "accessibility"],
    ["Barangay Clearance Digital Pass", "pattern", "civic", "cards", "QR-verified local clearance card for quick LGU counter check.", "comp-cards"],

    // 10. Auth, Security & Privacy (12)
    ["PhilSys Single Sign-On Card", "pattern", "auth", "input", "Unified citizen login using PCN, mobile OTP, or passkey.", "pat-flows"],
    ["Biometric Passkey Prompt", "pattern", "auth", "modal-trigger", "WebAuthn Face/Touch sign-in flow for returning citizens.", "pat-flows"],
    ["6-Digit SMS Verification Screen", "pattern", "auth", "otp", "Timed resend countdown with accessible auto-fill OTP boxes.", "pat-flows"],
    ["Active Sessions & Devices List", "pattern", "auth", "checklist", "Review signed-in browsers/phones with one-click remote sign-out.", "pat-enterprise"],
    ["Agency Role & Permission Matrix", "pattern", "auth", "table", "Checkbox grid managing Viewer, Officer, and Approver roles.", "pat-enterprise"],
    ["Data Consent Preference Center", "pattern", "auth", "privacy", "Granular RA 10173 toggles for analytics, SMS, and data sharing.", "comp-catalog"],
    ["Identity Document KYC Capture", "pattern", "auth", "dropzone", "Guided ID upload with lighting check and instant preview.", "pat-flows"],
    ["Passwordless Magic Link Flow", "pattern", "auth", "input", "One-time email verification link with clear inbox guidance.", "pat-flows"],
    ["Two-Factor Backup Codes Card", "pattern", "auth", "copy-id", "Printable and copyable one-time recovery codes grid.", "comp-catalog"],
    ["Account Recovery Verification", "pattern", "auth", "stepper", "Step-by-step identity re-verification without losing history.", "pat-flows"],
    ["Privacy Policy Plain-Language Summary", "pattern", "auth", "accordion", "Scannable 4-point summary above full legal RA 10173 text.", "patterns"],
    ["Zero-Trust Agency Banner", "component", "auth", "gov-banner", "Displays HTTPS verification and official .gov.ph domain check.", "patterns"],

    // 11. Search & Discovery (10)
    ["Global Cmd+K Search Dialog", "pattern", "search", "input-search", "Keyboard-driven search indexing pages, components, and services.", "pat-nav"],
    ["Faceted Filter Sidebar", "pattern", "search", "chips", "Multi-category agency, region, and fee filter controls.", "master-registry"],
    ["Instant Type-Ahead Suggestions", "pattern", "search", "dropdown", "Shows top matching government forms as the citizen types.", "comp-civic"],
    ["Recent & Popular Searches Strip", "pattern", "search", "chips", "One-click chips for Passport, Birth Certificate, and NBI.", "comp-ai"],
    ["Zero-Results Recovery Panel", "pattern", "search", "empty", "Offers spelling suggestions, popular services, and 8888 help.", "pat-feedback"],
    ["A-to-Z National Agency Index", "pattern", "search", "chips", "Alphabetical jump bar across all Philippine departments.", "comp-civic"],
    ["Saved Search Filter Presets", "pattern", "search", "tags", "Let analysts save and re-run recurring open-data queries.", "comp-catalog"],
    ["Highlighted Search Match Snippet", "component", "search", "cards", "Bold-free Sovereign Blue tint highlighting matched query terms.", "pat-nav"],
    ["Search Scope Selector", "component", "search", "segmented", "Switch search between Services, Datasets, Laws, and LGUs.", "comp-controls"],
    ["Voice-to-Search Trigger", "pattern", "search", "chat", "Hands-free spoken queries in English or Filipino.", "comp-ai"],

    // 12. Payments & Receipts (10)
    ["Itemized Fee Breakdown Card", "component", "payments", "fees", "Transparent base fee, express fee, and courier total in PHP.", "pat-enterprise"],
    ["GovPay Checkout Flow", "pattern", "payments", "fees", "Select GCash, Maya, LandBank, or card with instant summary.", "pat-enterprise"],
    ["Digital Official Receipt (eOR)", "component", "payments", "copy-id", "Verifiable reference number, breakdown, and PDF download.", "comp-catalog"],
    ["Payment Verification Pending State", "pattern", "payments", "progress", "Live polling status card while bank settlement completes.", "pat-feedback"],
    ["Refund & Dispute Tracker", "pattern", "payments", "timeline", "Milestone view for overpaid or cancelled agency transactions.", "comp-catalog"],
    ["Real Property Tax Estimator", "pattern", "payments", "fees", "Interactive LGU tax calculator with early-bird discount toggle.", "pat-enterprise"],
    ["Fee Waiver & Indigency Flow", "pattern", "payments", "dropzone", "Upload Barangay Indigency certificate to zero out filing fees.", "pat-flows"],
    ["Transaction History Table", "pattern", "payments", "table", "Sortable log of past agency payments with receipt download.", "pat-enterprise"],
    ["Foreign Fee to PHP Converter", "component", "payments", "telemetry", "Real-time consular fee conversion across 18 global currencies.", "comp-civic"],
    ["Disbursement Status Badge", "component", "payments", "badges", "Clear Paid, Pending, Verified, and Refunded pill states.", "comp-forms"],

    // 13. Enterprise Workflows (14)
    ["Agency Case Queue Table", "pattern", "enterprise", "table", "High-density sortable queue with status badges and SLA timers.", "pat-enterprise"],
    ["Multi-Stage Approval Workflow", "pattern", "enterprise", "timeline", "Tracks Officer Review, Supervisor Sign-Off, and Release.", "comp-catalog"],
    ["Citizen Onboarding Checklist", "pattern", "enterprise", "checklist", "Interactive task list with live percentage completion bar.", "pat-enterprise"],
    ["Kanban Permit Board", "pattern", "enterprise", "cards", "Columnar status board for Intake, Verification, and Approved.", "pat-enterprise"],
    ["Inline Editable Data Row", "pattern", "enterprise", "input", "Edit agency metadata directly in-row with Save/Cancel pills.", "comp-forms"],
    ["CSV / JSON Data Export Dialog", "pattern", "enterprise", "modal-trigger", "Export filtered agency tables or design tokens in one click.", "tokens"],
    ["Case Officer Assignment Picker", "pattern", "enterprise", "avatars", "Assign applications to available LGU officers with load count.", "comp-catalog"],
    ["SLA Countdown Indicator", "component", "enterprise", "badges", "ARTA 3-7-20 day compliance timer badge for processing teams.", "comp-forms"],
    ["Document Side-by-Side Diff", "pattern", "enterprise", "cards", "Compare citizen amendments against original PSA records.", "comp-cards"],
    ["Batch Verification Progress", "pattern", "enterprise", "progress", "Monitor bulk CSV imports with row-level error reporting.", "pat-feedback"],
    ["Agency Performance KPI Grid", "pattern", "enterprise", "kpi", "4-up dashboard tracking volume, approval rate, and CSAT.", "comp-catalog"],
    ["Internal Officer Comment Thread", "pattern", "enterprise", "chat", "Timestamped agency notes separated from public citizen view.", "comp-ai"],
    ["Design System Token Inspector", "pattern", "enterprise", "tokens", "Split live UI preview alongside CSS, Semantic, and Tailwind.", "tokens"],

    // 14. Accessibility & Multi-Modal (14)
    ["Keyboard Shortcut Cheatsheet", "pattern", "a11y", "kbd", "Scannable grid of Cmd+K, Tab, Arrow, and Esc shortcuts.", "comp-catalog"],
    ["44px Touch Target Guarantee", "pattern", "a11y", "button", "Minimum 44x44px interactive hit area across all controls.", "accessibility"],
    ["WCAG 2.1 AA Contrast Matrix", "pattern", "a11y", "badges", "Verified 4.5:1 text and 3:1 UI contrast in Light and Dark.", "colors"],
    ["Screen Reader Live Region", "component", "a11y", "toast", "Polite and assertive aria-live announcements for async updates.", "comp-overlays"],
    ["Reduced-Motion Safe Mode", "pattern", "a11y", "switch", "Automatically disables continuous motion under OS preference.", "comp-motion-vault"],
    ["High-Contrast Focus Ring", "component", "a11y", "button-ghost", "2px Sovereign Blue focus-visible outline on every control.", "accessibility"],
    ["Responsive Breakpoint Preview", "pattern", "a11y", "segmented", "Test typography across Desktop, Tablet, and Mobile scales.", "typography"],
    ["Voice Dictation Form Pattern", "pattern", "a11y", "chat", "Hands-free form entry for motor-impaired or mobile users.", "inputs"],
    ["Mobile InputMode Matrix", "pattern", "a11y", "input-ph", "Matches tel, numeric, email, and search virtual keyboards.", "inputs"],
    ["Focus-Trapped Modal Pattern", "pattern", "a11y", "modal-trigger", "Keeps Tab navigation inside active dialogs and restores focus.", "comp-overlays"],
    ["Plain-Language Readability Rule", "pattern", "a11y", "cards", "18px body text with 1.61 line-height and max 70ch measure.", "typography"],
    ["Color-Independent Status Pattern", "pattern", "a11y", "alert-red", "Always pairs color with explicit text labels and icons.", "accessibility"],
    ["RTL & Long-Word Wrapping Safe", "pattern", "a11y", "btn-group", "Flexible pill padding supporting longer Filipino/Cebuano labels.", "overview"],
    ["Print & Offline Fallback Sheet", "pattern", "a11y", "button-ghost", "Clean monochrome print layout for barangay counter forms.", "patterns"]
  ];

  const CATALOG = RAW_ITEMS.map((r, i) => ({
    id: `reg-${i + 1}`,
    name: r[0],
    kind: r[1],
    cat: r[2],
    preview: r[3],
    summary: r[4],
    route: r[5]
  }));

  function getPreviewMarkup(item) {
    const cardWrap = "width:100%;max-width:340px;padding:16px;border-radius:18px;background:var(--sem-bg-elevated);color:var(--sem-text-primary);";
    switch (item.preview) {
      case "button":
        return `<button class="bg-btn bg-btn--blue bg-btn--sm" type="button">${item.name}</button>`;
      case "button-ghost":
        return `<button class="bg-btn bg-btn--ghost-dark bg-btn--sm" type="button">${item.name}</button>`;
      case "button-red":
        return `<button class="bg-btn bg-btn--red bg-btn--sm" type="button">${item.name}</button>`;
      case "icon-btn":
        return `<button class="bg-icon-btn" type="button" aria-label="${item.name}" style="width:44px;height:44px;">&#8593;</button>`;
      case "btn-group":
        return `<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;"><button class="bg-btn bg-btn--blue bg-btn--sm" type="button">Continue</button><button class="bg-btn bg-btn--ghost-dark bg-btn--sm" type="button">Save Draft</button></div>`;
      case "copy-id":
        return `<div style="display:inline-flex;align-items:center;gap:12px;padding:10px 14px;border-radius:16px;background:var(--sem-bg-elevated);color:var(--sem-text-primary);"><code style="font-family:var(--font-mono);font-size:13px;">BG-2026-84192</code><button class="bg-btn bg-btn--blue bg-btn--sm" type="button" data-prev-copy>Copy</button></div>`;
      case "chips":
        return `<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;" data-prev-chips><button class="bg-chip is-selected" type="button">PhilSys</button><button class="bg-chip" type="button">PSA</button><button class="bg-chip" type="button">DFA</button></div>`;
      case "toast":
        return `<div style="display:inline-flex;align-items:center;gap:12px;padding:10px 16px;border-radius:9999px;background:var(--color-ink);color:#fff;font-size:13px;"><span>Saved to BetterGov.PH</span><button type="button" data-prev-undo style="background:none;border:none;color:var(--bg-yellow);font-weight:600;cursor:pointer;">Undo</button></div>`;
      case "nav-bar":
        return `<div style="${cardWrap}display:flex;align-items:center;justify-content:space-between;padding:12px 16px;font-size:14px;font-weight:600;"><span>BetterGov<span style="color:var(--bg-blue);">.PH</span></span><span style="font-size:12px;font-weight:400;color:var(--portal-muted);">Services · Agencies · Help</span></div>`;
      case "tab-pill":
        return `<div class="bg-tab-pill" style="height:50px;padding:5px;" data-prev-tabpill><button class="bg-tab-pill__btn is-active" type="button" style="width:46px;height:38px;">1</button><button class="bg-tab-pill__btn" type="button" style="width:46px;height:38px;">2</button><button class="bg-tab-pill__btn" type="button" style="width:46px;height:38px;">3</button></div>`;
      case "breadcrumb":
        return `<div style="${cardWrap}padding:12px 16px;font-size:13px;color:var(--portal-muted);">Home / Agencies / <strong style="font-weight:600;color:var(--sem-text-primary);">${item.name}</strong></div>`;
      case "pagination":
        return `<div style="display:flex;gap:6px;" data-prev-pages><button class="bg-page-btn" type="button">1</button><button class="bg-page-btn is-active" type="button">2</button><button class="bg-page-btn" type="button">3</button></div>`;
      case "tabs":
        return `<div class="bg-segmented" style="width:100%;max-width:300px;" data-prev-seg><button class="bg-segmented__btn is-active" type="button">Overview</button><button class="bg-segmented__btn" type="button">Details</button><button class="bg-segmented__btn" type="button">History</button></div>`;
      case "dropdown":
        return `<select class="bg-select" style="width:100%;max-width:280px;"><option>PhilSys National ID</option><option>PSA Civil Registry</option><option>DFA Passport</option></select>`;
      case "accordion":
        return `<details open style="${cardWrap}"><summary style="cursor:pointer;font-weight:600;font-size:14px;">${item.name}</summary><p style="margin:8px 0 0;font-size:13px;line-height:1.5;color:var(--portal-muted);">${item.summary}</p></details>`;
      case "stepper":
        return `<div style="${cardWrap}"><div class="bg-step-indicator" style="margin-bottom:8px;"><div class="bg-step-indicator__seg is-done"></div><div class="bg-step-indicator__seg is-done"></div><div class="bg-step-indicator__seg"></div></div><div style="font-size:12px;color:var(--portal-muted);">Step 2 of 3 · In Progress</div></div>`;
      case "input":
        return `<input class="bg-input" type="text" placeholder="Enter value..." style="width:100%;max-width:320px;" />`;
      case "input-ph":
        return `<input class="bg-input" type="tel" inputmode="tel" value="+63 917 555 0198" style="width:100%;max-width:280px;" />`;
      case "input-search":
        return `<input class="bg-input bg-input--pill" type="search" placeholder="Search Philippine services..." style="width:100%;max-width:320px;" />`;
      case "textarea":
        return `<textarea class="bg-textarea" rows="2" placeholder="Add application remarks..." style="width:100%;max-width:340px;"></textarea>`;
      case "select":
        return `<select class="bg-select" style="width:100%;max-width:280px;"><option>NCR - Metro Manila</option><option>Region VII - Central Visayas</option><option>Region XI - Davao</option></select>`;
      case "otp":
        return `<div style="display:flex;gap:8px;"><input class="bg-otp-box" value="4" maxlength="1" /><input class="bg-otp-box" value="8" maxlength="1" /><input class="bg-otp-box" value="2" maxlength="1" /><input class="bg-otp-box" value="9" maxlength="1" /></div>`;
      case "tags":
        return `<div class="bg-tag-box" style="width:100%;max-width:340px;" data-prev-tags><span class="bg-badge bg-badge--blue">PhilSys</span><span class="bg-badge bg-badge--neutral">NCR</span><input type="text" placeholder="Type + Enter..." /></div>`;
      case "dropzone":
        return `<div class="bg-dropzone" style="width:100%;max-width:340px;padding:18px;"><div style="font-size:14px;font-weight:500;">Drop PDF or JPG here</div><div style="font-size:12px;color:var(--portal-muted);margin-top:4px;">Max 5 MB · RA 10173 encrypted</div></div>`;
      case "progress":
        return `<div style="${cardWrap}"><div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:8px;"><span>Processing</span><span>72%</span></div><div class="bg-progress"><div class="bg-progress__fill" style="width:72%;"></div></div></div>`;
      case "stepper-num":
        return `<div class="bg-stepper" data-prev-stepper><button class="bg-stepper__btn" type="button" data-step="-1">-</button><span class="bg-stepper__val">2</span><button class="bg-stepper__btn" type="button" data-step="1">+</button></div>`;
      case "slider":
        return `<div style="${cardWrap}"><input class="bg-slider" type="range" min="0" max="100" value="65" style="width:100%;" /></div>`;
      case "segmented":
        return `<div class="bg-segmented" style="width:100%;max-width:280px;" data-prev-seg><button class="bg-segmented__btn is-active" type="button">Regular</button><button class="bg-segmented__btn" type="button">Express</button></div>`;
      case "switch":
        return `<div style="${cardWrap}display:flex;justify-content:center;"><label class="bg-switch"><input type="checkbox" checked /><span class="bg-switch__track"><span class="bg-switch__thumb"></span></span><span>Enable SMS Updates</span></label></div>`;
      case "radio":
        return `<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;" data-prev-chips><button class="bg-chip is-selected" type="button">Regular (PHP 950)</button><button class="bg-chip" type="button">Express (PHP 1,200)</button></div>`;
      case "checklist":
        return `<div style="${cardWrap}display:flex;flex-direction:column;gap:8px;font-size:14px;"><label style="display:flex;align-items:center;gap:8px;cursor:pointer;"><input type="checkbox" checked /> Valid PhilSys ID</label><label style="display:flex;align-items:center;gap:8px;cursor:pointer;"><input type="checkbox" /> Proof of Residence</label></div>`;
      case "stars":
        return `<div style="display:inline-flex;align-items:center;gap:10px;padding:8px 12px;border-radius:9999px;background:var(--sem-bg-elevated);" data-prev-stars>${Array.from({ length: 5 }, (_, i) => `<button type="button" data-pstar="${i + 1}" style="border:none;background:transparent;padding:4px;cursor:pointer;display:inline-flex;"><svg viewBox="0 0 24 24" width="20" height="20"><path d="M12 2.5l2.86 5.79 6.39.93-4.62 4.51 1.09 6.36L12 17.09l-5.72 3 1.09-6.36-4.62-4.51 6.39-.93L12 2.5z" fill="${i < 4 ? "var(--bg-yellow)" : "none"}" stroke="${i < 4 ? "#e5b300" : "var(--color-steel)"}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`).join("")}<span class="bg-badge bg-badge--yellow" data-pstar-val>4.0 / 5.0</span></div>`;
      case "kpi":
        return `<div class="bg-kpi-card" style="width:100%;max-width:240px;"><span class="bg-kpi-card__label">Active Citizens</span><span class="bg-kpi-card__value">92.4M</span><span class="bg-kpi-card__trend">+14.2% YoY</span></div>`;
      case "table":
        return `<div style="${cardWrap}font-size:13px;"><div style="display:flex;justify-content:space-between;font-weight:600;margin-bottom:8px;"><span>Agency</span><span>Status</span></div><div style="display:flex;justify-content:space-between;color:var(--portal-muted);margin-bottom:4px;"><span>PhilSys · PSA</span><span style="color:var(--bg-blue);">Online</span></div><div style="display:flex;justify-content:space-between;color:var(--portal-muted);"><span>DFA · NBI</span><span style="color:var(--bg-blue);">Online</span></div></div>`;
      case "cards":
        return `<div style="${cardWrap}"><div style="font-size:11px;text-transform:uppercase;letter-spacing:0.06em;color:var(--portal-muted);margin-bottom:6px;">Civic Service</div><div style="font-size:16px;font-weight:600;margin-bottom:4px;">${item.name}</div><div style="font-size:13px;color:var(--portal-muted);">28px surface · Zero drop shadow</div></div>`;
      case "featured":
        return `<div style="width:100%;max-width:340px;padding:18px;border-radius:0;background:var(--bg-blue);color:#fff;"><div style="font-size:15px;font-weight:600;">${item.name}</div><div style="font-size:12px;opacity:0.9;margin-top:4px;">Sharp 0px highlight panel</div></div>`;
      case "timeline":
        return `<div style="${cardWrap}"><div class="bg-timeline"><div class="bg-timeline__item is-done"><span class="bg-timeline__dot"></span><div style="font-size:13px;font-weight:500;">Submitted</div></div><div class="bg-timeline__item"><span class="bg-timeline__dot"></span><div style="font-size:13px;color:var(--portal-muted);">Out for Delivery</div></div></div></div>`;
      case "ring":
        return `<div style="display:inline-flex;align-items:center;gap:12px;padding:12px 18px;border-radius:18px;background:var(--sem-bg-elevated);"><svg width="46" height="46" viewBox="0 0 46 46"><circle cx="23" cy="23" r="18" fill="none" stroke="var(--portal-border)" stroke-width="4"/><circle cx="23" cy="23" r="18" fill="none" stroke="var(--bg-blue)" stroke-width="4" stroke-dasharray="113" stroke-dashoffset="28" stroke-linecap="round" transform="rotate(-90 23 23)"/></svg><span style="font-size:14px;font-weight:600;">75% Complete</span></div>`;
      case "avatars":
        return `<div class="bg-avatar-stack"><span class="bg-avatar-stack__item" style="background:var(--bg-blue);">MR</span><span class="bg-avatar-stack__item" style="background:var(--bg-red);">JD</span><span class="bg-avatar-stack__item" style="background:var(--bg-yellow);color:#1d1d1f;">AL</span></div>`;
      case "status-dot":
        return `<div style="display:inline-flex;align-items:center;gap:10px;padding:10px 16px;border-radius:9999px;background:var(--sem-bg-elevated);font-size:14px;"><span class="bg-pulse-dot bg-pulse-dot--blue"></span><span>All National Portals Operational</span></div>`;
      case "kbd":
        return `<div style="display:flex;gap:8px;padding:10px 14px;border-radius:14px;background:var(--sem-bg-elevated);"><span class="bg-kbd">&#8984;</span><span class="bg-kbd">K</span><span class="bg-kbd">Esc</span></div>`;
      case "badges":
        return `<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;"><span class="bg-badge bg-badge--blue">Verified</span><span class="bg-badge bg-badge--yellow">Pending</span><span class="bg-badge bg-badge--red">Urgent</span></div>`;
      case "telemetry":
        return `<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;font-size:13px;"><span class="bg-badge bg-badge--neutral">Manila 28C</span><span class="bg-badge bg-badge--neutral">Cebu 27C</span><span class="bg-badge bg-badge--blue">1 USD = PHP 58.20</span></div>`;
      case "modal-trigger":
        return `<div style="${cardWrap}"><div style="font-size:15px;font-weight:600;margin-bottom:4px;">${item.name}</div><div style="font-size:12px;color:var(--portal-muted);margin-bottom:12px;">Accessible overlay with Escape dismiss and focus return.</div><div style="display:flex;justify-content:flex-end;gap:8px;"><button class="bg-btn bg-btn--ghost-dark bg-btn--sm" type="button">Cancel</button><button class="bg-btn bg-btn--blue bg-btn--sm" type="button">Confirm</button></div></div>`;
      case "popover":
        return `<div style="display:flex;flex-direction:column;align-items:center;gap:8px;"><div style="padding:10px 14px;border-radius:14px;background:var(--sem-bg-elevated);font-size:12px;color:var(--sem-text-primary);border:1px solid var(--portal-border);">Verified under RA 10173 · BetterGov.PH</div><span style="font-size:12px;color:var(--bg-blue);font-weight:500;">Anchored Popover / Tooltip</span></div>`;
      case "alert-blue":
        return `<div class="bg-alert bg-alert--info" style="width:100%;max-width:340px;padding:12px 14px;"><div class="bg-alert__body"><p class="bg-alert__text" style="margin:0;font-size:13px;">${item.summary}</p></div></div>`;
      case "alert-yellow":
        return `<div class="bg-alert bg-alert--warning" style="width:100%;max-width:340px;padding:12px 14px;"><div class="bg-alert__body"><p class="bg-alert__text" style="margin:0;font-size:13px;">${item.summary}</p></div></div>`;
      case "alert-red":
        return `<div class="bg-alert bg-alert--danger" style="width:100%;max-width:340px;padding:12px 14px;"><div class="bg-alert__body"><p class="bg-alert__text" style="margin:0;font-size:13px;">${item.summary}</p></div></div>`;
      case "skeleton":
        return `<div style="${cardWrap}display:flex;flex-direction:column;gap:10px;"><div class="bg-skeleton" style="height:14px;width:65%;"></div><div class="bg-skeleton" style="height:14px;width:100%;"></div><div class="bg-skeleton" style="height:14px;width:82%;"></div></div>`;
      case "empty":
        return `<div style="${cardWrap}text-align:center;"><div style="font-size:14px;font-weight:600;margin-bottom:4px;">No Records Yet</div><div style="font-size:12px;color:var(--portal-muted);">Start a new request to track it here.</div></div>`;
      case "gov-banner":
        return `<div style="${cardWrap}display:flex;align-items:center;gap:8px;padding:10px 14px;font-size:12px;"><svg class="bg-ph-flag" viewBox="0 0 36 20" aria-hidden="true"><rect width="36" height="10" fill="#296ef1"/><rect y="10" width="36" height="10" fill="#f93b3e"/><polygon points="0,0 16,10 0,20" fill="#ffffff"/><circle cx="5.6" cy="10" r="2.4" fill="#f9cb11"/><circle cx="2.3" cy="3.6" r="1" fill="#f9cb11"/><circle cx="2.3" cy="16.4" r="1" fill="#f9cb11"/><circle cx="12.2" cy="10" r="1" fill="#f9cb11"/></svg><span>Republic of the Philippines · BetterGov.PH</span></div>`;
      case "privacy":
        return `<div style="${cardWrap}display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 14px;font-size:13px;"><span>RA 10173 Privacy Consent</span><button class="bg-btn bg-btn--blue bg-btn--sm" type="button" data-prev-copy>Accept</button></div>`;
      case "fees":
        return `<div style="${cardWrap}font-size:13px;"><div style="display:flex;justify-content:space-between;"><span>Regular Fee</span><span>PHP 950.00</span></div><div style="display:flex;justify-content:space-between;font-weight:600;margin-top:6px;"><span>Total Due</span><span style="color:var(--bg-blue);">PHP 950.00</span></div></div>`;
      case "beam":
        return `<div class="bg-border-beam" style="width:100%;max-width:300px;"><div class="bg-border-beam__inner" style="padding:14px;"><div style="font-size:14px;font-weight:600;">${item.name}</div></div></div>`;
      case "metal":
        return `<button class="bg-metal-surface" type="button" data-prev-metal>${item.name}</button>`;
      case "stream":
        return `<div style="${cardWrap}font-size:14px;">Streaming civic guidance<span class="bg-stream-cursor"></span></div>`;
      case "chat":
        return `<div style="${cardWrap}display:flex;flex-direction:column;gap:8px;"><div class="bg-chat-msg bg-chat-msg--bot" style="font-size:13px;">How can BetterGov.PH help you today?</div></div>`;
      case "orb":
        return `<div style="display:inline-flex;align-items:center;gap:10px;padding:10px 16px;border-radius:9999px;background:var(--sem-bg-elevated);"><span style="width:24px;height:24px;border-radius:50%;background:conic-gradient(var(--bg-blue),var(--bg-yellow),var(--bg-red),var(--bg-blue));display:inline-block;"></span><span style="font-size:13px;font-weight:500;">Thinking · Listening · Idle</span></div>`;
      case "gooey":
        return `<div style="display:inline-flex;gap:8px;padding:12px 18px;border-radius:9999px;background:var(--sem-bg-elevated);"><span style="width:20px;height:20px;border-radius:50%;background:var(--bg-blue);"></span><span style="width:20px;height:20px;border-radius:50%;background:var(--bg-yellow);"></span><span style="width:20px;height:20px;border-radius:50%;background:var(--bg-red);"></span></div>`;
      case "split":
        return `<div style="font-size:22px;font-weight:600;letter-spacing:-0.02em;">BetterGov.PH Motion.</div>`;
      case "tokens":
        return `<div style="${cardWrap}"><code style="font-family:var(--font-mono);font-size:12px;">--bg-blue: #296ef1; --radius-pill: 1000px;</code></div>`;
      default:
        return `<button class="bg-btn bg-btn--blue bg-btn--sm" type="button" data-route="${item.route}">Open ${item.name} &rarr;</button>`;
    }
  }

  function formatSnippet(item, fw) {
    const html = `<!-- BetterGov.PH · ${item.name} (${item.kind}) -->\n${getPreviewMarkup(item)}`;
    if (fw === "react") {
      return `export function ${item.name.replace(/[^A-Za-z0-9]/g, "")}() {\n  return (\n    ${getPreviewMarkup(item).replace(/class=/g, "className=")}\n  );\n}`;
    }
    if (fw === "vue") {
      return `<template>\n  ${getPreviewMarkup(item)}\n</template>`;
    }
    return html;
  }

  function initMasterRegistry() {
    const grid = document.getElementById("regGrid");
    const catWrap = document.getElementById("regCatFilters");
    const kindWrap = document.getElementById("regKindFilters");
    const searchInput = document.getElementById("regSearchInput");
    const countLabel = document.getElementById("regCountLabel");
    const inspTitle = document.getElementById("regInspTitle");
    const inspMeta = document.getElementById("regInspMeta");
    const inspDesc = document.getElementById("regInspDesc");
    const inspStage = document.getElementById("regInspStage");
    const inspCode = document.getElementById("regInspCode");
    const inspWorkbench = document.getElementById("regInspWorkbench");

    if (!grid || !catWrap) return;

    let activeKind = "all";
    let activeCat = "all";
    let selectedId = CATALOG[0].id;

    catWrap.innerHTML =
      `<button class="bg-chip is-selected" type="button" data-reg-cat="all">All Categories (${CATALOG.length})</button>` +
      CATEGORIES.map((c) => {
        const n = CATALOG.filter((x) => x.cat === c.id).length;
        return `<button class="bg-chip" type="button" data-reg-cat="${c.id}">${c.label} (${n})</button>`;
      }).join("");

    function renderInspector(item) {
      if (!item) return;
      const fwSel = document.getElementById("frameworkSelect");
      const fw = fwSel ? fwSel.value : "html";
      const catObj = CATEGORIES.find((c) => c.id === item.cat);
      inspTitle.textContent = item.name;
      inspMeta.innerHTML = `
        <span class="bg-badge bg-badge--blue">${item.kind === "component" ? "Component" : "UX Pattern"}</span>
        <span class="bg-badge bg-badge--neutral">${catObj ? catObj.label : item.cat}</span>
        <span class="bg-badge bg-badge--neutral">WCAG 2.1 AA</span>
      `;
      inspDesc.textContent = item.summary;
      inspStage.innerHTML = getPreviewMarkup(item);
      inspCode.textContent = formatSnippet(item, fw);
      if (inspWorkbench) {
        inspWorkbench.setAttribute("data-route", item.route);
      }
    }

    function renderGrid() {
      const q = (searchInput ? searchInput.value : "").trim().toLowerCase();
      const filtered = CATALOG.filter((item) => {
        const okKind = activeKind === "all" || item.kind === activeKind;
        const okCat = activeCat === "all" || item.cat === activeCat;
        const okQ = !q || item.name.toLowerCase().includes(q) || item.summary.toLowerCase().includes(q) || item.cat.includes(q);
        return okKind && okCat && okQ;
      });
      if (countLabel) {
        countLabel.textContent = `Showing ${filtered.length} of ${CATALOG.length} components & patterns`;
      }
      if (!filtered.length) {
        grid.innerHTML = `<div style="grid-column:1/-1;padding:28px;text-align:center;color:var(--portal-muted);">No matching components or patterns found.</div>`;
        return;
      }
      grid.innerHTML = filtered
        .map(
          (item) => `<button class="bg-reg-card ${item.id === selectedId ? "is-selected" : ""}" type="button" data-reg-id="${item.id}">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;width:100%;">
              <span class="bg-reg-card__kind">${item.kind === "component" ? "Component" : "Pattern"}</span>
              <span class="bg-reg-card__cat">${item.cat}</span>
            </div>
            <div class="bg-reg-card__title">${item.name}</div>
            <div class="bg-reg-card__desc">${item.summary}</div>
          </button>`
        )
        .join("");
    }

    renderGrid();
    renderInspector(CATALOG[0]);

    // Live interactivity inside the Preview Stage
    inspStage.addEventListener("click", (e) => {
      const segBtn = e.target.closest("[data-prev-seg] .bg-segmented__btn");
      if (segBtn) {
        segBtn.parentElement.querySelectorAll(".bg-segmented__btn").forEach((b) => b.classList.remove("is-active"));
        segBtn.classList.add("is-active");
        return;
      }
      const tpBtn = e.target.closest("[data-prev-tabpill] .bg-tab-pill__btn");
      if (tpBtn) {
        tpBtn.parentElement.querySelectorAll(".bg-tab-pill__btn").forEach((b) => b.classList.remove("is-active"));
        tpBtn.classList.add("is-active");
        return;
      }
      const pgBtn = e.target.closest("[data-prev-pages] .bg-page-btn");
      if (pgBtn) {
        pgBtn.parentElement.querySelectorAll(".bg-page-btn").forEach((b) => b.classList.remove("is-active"));
        pgBtn.classList.add("is-active");
        return;
      }
      const chipBtn = e.target.closest("[data-prev-chips] .bg-chip");
      if (chipBtn) {
        chipBtn.classList.toggle("is-selected");
        return;
      }
      const stepBtn = e.target.closest("[data-prev-stepper] [data-step]");
      if (stepBtn) {
        const valEl = stepBtn.parentElement.querySelector(".bg-stepper__val");
        if (valEl) {
          const next = Math.max(1, Math.min(20, parseInt(valEl.textContent, 10) + parseInt(stepBtn.dataset.step, 10)));
          valEl.textContent = String(next);
        }
        return;
      }
      const starBtn = e.target.closest("[data-prev-stars] [data-pstar]");
      if (starBtn) {
        const val = parseInt(starBtn.dataset.pstar, 10);
        const wrap = starBtn.closest("[data-prev-stars]");
        wrap.querySelectorAll("[data-pstar]").forEach((btn) => {
          const n = parseInt(btn.dataset.pstar, 10);
          const path = btn.querySelector("path");
          if (path) {
            path.setAttribute("fill", n <= val ? "var(--bg-yellow)" : "none");
            path.setAttribute("stroke", n <= val ? "#e5b300" : "var(--color-steel)");
          }
        });
        const badge = wrap.querySelector("[data-pstar-val]");
        if (badge) badge.textContent = `${val}.0 / 5.0`;
        return;
      }
      const copyBtn = e.target.closest("[data-prev-copy]");
      if (copyBtn) {
        const orig = copyBtn.textContent;
        copyBtn.textContent = orig === "Accept" ? "Accepted" : "Copied";
        setTimeout(() => { copyBtn.textContent = orig; }, 1400);
        return;
      }
    });

    inspStage.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && e.target.closest("[data-prev-tags]")) {
        e.preventDefault();
        const input = e.target;
        const val = input.value.trim();
        if (!val) return;
        const tag = document.createElement("span");
        tag.className = "bg-badge bg-badge--blue";
        tag.textContent = val;
        input.parentElement.insertBefore(tag, input);
        input.value = "";
      }
    });

    inspStage.addEventListener("mousemove", (e) => {
      const metal = e.target.closest("[data-prev-metal]");
      if (!metal) return;
      const rect = metal.getBoundingClientRect();
      metal.style.setProperty("--mx", `${((e.clientX - rect.left) / rect.width) * 100}%`);
      metal.style.setProperty("--my", `${((e.clientY - rect.top) / rect.height) * 100}%`);
    });

    grid.addEventListener("click", (e) => {
      const card = e.target.closest("[data-reg-id]");
      if (!card) return;
      selectedId = card.dataset.regId;
      const item = CATALOG.find((x) => x.id === selectedId);
      renderGrid();
      renderInspector(item);
    });

    catWrap.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-reg-cat]");
      if (!btn) return;
      catWrap.querySelectorAll(".bg-chip").forEach((c) => c.classList.remove("is-selected"));
      btn.classList.add("is-selected");
      activeCat = btn.dataset.regCat;
      renderGrid();
    });

    if (kindWrap) {
      kindWrap.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-reg-kind]");
        if (!btn) return;
        kindWrap.querySelectorAll(".bg-segmented__btn").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        activeKind = btn.dataset.regKind;
        renderGrid();
      });
    }

    if (searchInput) searchInput.addEventListener("input", renderGrid);

    const fwSel = document.getElementById("frameworkSelect");
    if (fwSel) {
      fwSel.addEventListener("change", () => {
        const item = CATALOG.find((x) => x.id === selectedId);
        renderInspector(item);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initMasterRegistry);
  } else {
    initMasterRegistry();
  }
})();
