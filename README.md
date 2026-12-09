# BetterGov.PH Design System & Civic Ecosystem

### Live GitHub Pages Previews

| Surface | Description | Live URL |
|---|---|---|
| **Design System Documentation** | Interactive tokens, components, anatomy specs, and WCAG 2.1 AA standards | [ragazabrian.github.io/BetterGov](https://ragazabrian.github.io/BetterGov/) |
| **BetterGov.PH Citizen Portal** | Public services, agency directory, flood control ledger, travel, and 8-language civic access | [ragazabrian.github.io/BetterGov/portal](https://ragazabrian.github.io/BetterGov/portal/) |
| **eGovPH Super App Portal** | Digital PhilSys ID, citizen services companion, and mobile ecosystem overview | [ragazabrian.github.io/BetterGov/egov](https://ragazabrian.github.io/BetterGov/egov/) |
| **Release v1.1.0 & Packages** | Versioned npm tarball and standalone design tokens archive | [github.com/ragazabrian/BetterGov/releases/tag/v1.1.0](https://github.com/ragazabrian/BetterGov/releases/tag/v1.1.0) |

**Author & Owner:** Brian Jess Ragaza  
**Copyright:** Copyright © 2026 Brian Jess Ragaza. All Rights Reserved.

---

## Overview

**BetterGov.PH** is a unified, production-grade design system and digital civic platform engineered for Philippine national government agencies, local government units (LGUs), and citizen-facing portals. It provides a single source of truth across design tokens, accessible UI primitives, interactive components, editorial civic patterns, and live 8-language Philippine localization.

### What You Will Find

- **Unified Citizen Portal:** A multi-page public service experience featuring split-pane mega-navigation with contextual spotlights, plain-language service guides with official agency fees and processing times, verified national department seals, 2026 public holiday calendars, live PAGASA weather and BSP peso exchange rates, and a searchable DPWH flood control transparency registry.
- **Design System & Token Architecture:** A 3-layer token model (Primitive, Semantic, Component) with 12-step color ramps, Philippine civic palette, responsive typography scales, 4px spacing grid, flat zero-shadow elevation, interactive component anatomy, and embedded Do's & Don'ts across every foundation and pattern.
- **eGovPH Super App Companion:** A dedicated web showcase for digital citizen credentials, PhilSys Digital ID, eTravel QR workflows, and cross-agency mobile services.
- **Developer-Ready Distribution:** Framework-agnostic CSS Custom Properties (`tokens/tokens.css`), Tailwind CSS v4 `@theme` configuration (`tokens/tailwind.css`), W3C DTCG JSON (`tokens/tokens.json`), and standalone release packages.

---

## Core Design Principles

| # | Principle | Implementation Standard |
|---|---|---|
| `01` | **Clarity Over Decoration** | Zero drop shadows; visual hierarchy relies on surface shifts and 1px hairline dividers. |
| `02` | **Accessible by Default** | WCAG 2.1 AA contrast ratios, 44px touch targets, visible keyboard focus, and `prefers-reduced-motion` support. |
| `03` | **Single Token Source** | Synchronized CSS variables, semantic Light/Dark tokens, Tailwind v4 theme, and W3C DTCG JSON. |
| `04` | **Multilingual by Design** | Live translation support across English, Filipino/Tagalog, Cebuano/Bisaya, Ilocano, Hiligaynon/Ilonggo, Bikol, Waray, and Kapampangan. |

---

## Quick Start

Include the core design tokens and component stylesheet in your application:

```html
<link rel="stylesheet" href="tokens/tokens.css" />
<link rel="stylesheet" href="docs/styles/components.css" />
```

For full framework integration instructions (HTML, React, Next.js, Vue, Angular, and Tailwind CSS v4), see [IMPLEMENTATION.md](IMPLEMENTATION.md).

---

## Color Architecture

| Name | Hex | CSS Token | Role |
|---|---|---|---|
| Sovereign Blue | `#296ef1` | `--bg-blue` | Primary civic actions, links, active navigation |
| Valor Red | `#f93b3e` | `--bg-red` | Urgent public alerts, validation errors, destructive actions |
| Sun Gold | `#f9cb11` | `--bg-yellow` | Advisories and highlights (pair with `#000d10` ink) |
| Parchment White | `#f0ede7` | `--bg-parchment` | Warm secondary surface and official civic banners |
| Obsidian Black | `#100f13` | `--bg-obsidian` | High-contrast dark ink neutral |
| Gallery White | `#ffffff` | `--color-gallery-white` | Primary light canvas and card surfaces |
| Studio Mist | `#f5f5f7` | `--color-studio-mist` | Alternate section bands and muted surfaces |
| Ink | `#1d1d1f` | `--color-ink` | Primary headings, body copy, and interface labels |

---

## Repository Structure

```text
BetterGov/
├── README.md                        # Ecosystem overview and live preview links
├── IMPLEMENTATION.md                # Developer integration & deployment guide
├── package.json                     # Package metadata (@ragazabrian/bettergov-design-system)
├── LICENSE                          # Proprietary copyright notice
├── tokens/
│   ├── tokens.css                   # CSS Custom Properties & 12-step color scales
│   ├── tailwind.css                 # Tailwind CSS v4 @theme mapping
│   └── tokens.json                  # W3C Design Tokens JSON
└── docs/                            # GitHub Pages Distribution
    ├── index.html                   # Design System Documentation Portal
    ├── assets/                      # Official BetterGov.PH SVG logo & favicon
    ├── js/                          # Interactive documentation runtime & catalog
    ├── styles/                      # Core tokens, components, and portal styles
    ├── portal/                      # BetterGov.PH Citizen Portal build
    └── egov/                        # eGovPH Super App Portal build
```

---

## Intellectual Property & Licensing

Copyright © 2026 **Brian Jess Ragaza**. **All Rights Reserved.**

This design system, including its visual language, brand mark, design tokens, component architecture, source code, and documentation, is proprietary and confidential. Unauthorized copying, cloning, modification, redistribution, or commercial use without prior written permission from Brian Jess Ragaza is strictly prohibited. See [LICENSE](LICENSE).
