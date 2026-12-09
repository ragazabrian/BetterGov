# BetterGov.PH Design System & Civic Ecosystem (v1.0)

### Live GitHub Pages Previews

| Surface | Live URL |
|---|---|
| **Design System Documentation** | [ragazabrian.github.io/BetterGov](https://ragazabrian.github.io/BetterGov/) |
| **BetterGov.PH Citizen Portal** | [ragazabrian.github.io/BetterGov/portal](https://ragazabrian.github.io/BetterGov/portal/) |
| **eGovPH Super App Portal** | [ragazabrian.github.io/BetterGov/egov](https://ragazabrian.github.io/BetterGov/egov/) |
| **Release v1.0.0 & Packages** | [github.com/ragazabrian/BetterGov/releases/tag/v1.0.0](https://github.com/ragazabrian/BetterGov/releases/tag/v1.0.0) |

**Author & Owner:** Brian Jess Ragaza  
**Copyright:** Copyright © 2026 Brian Jess Ragaza. All Rights Reserved.

---

## Overview

**BetterGov.PH** is a unified, production-grade design system engineered for Philippine national government agencies, local government units (LGUs), and citizen-facing digital portals. It establishes a single source of truth across design tokens, accessible UI primitives, interactive components, editorial civic patterns, and 8-language Philippine localization.

### Built for Cross-Functional Product Teams

- **Product Managers & QA:** Contextual Do's & Don'ts embedded on every documentation page, component readiness matrix, PR governance checklists, verifiable WCAG 2.1 AA accessibility compliance, and consistent multilingual support across 8 major Philippine languages.
- **Designers:** 3-layer token architecture (Primitive, Semantic, Component), 12-step color ramps, Philippine primary civic palette, responsive H1-H6 (500/600) and P1-P6 (400) typography scales, 4px spacing system, flat zero-shadow elevation rules, interactive redline component anatomy, and live component previews.
- **Developers:** Framework-agnostic CSS Custom Properties (`tokens/tokens.css`), Tailwind CSS v4 `@theme` configuration (`tokens/tailwind.css`), W3C DTCG JSON (`tokens/tokens.json`), zero-flash Light/Dark theme persistence, and multi-framework implementation guides (HTML, React, Vue, Angular, Tailwind v4).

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
├── README.md                        # System overview and team guide
├── IMPLEMENTATION.md                # Developer integration & deployment guide
├── LICENSE                          # Proprietary copyright notice
├── tokens/
│   ├── tokens.css                   # CSS Custom Properties & 12-step color scales
│   ├── tailwind.css                 # Tailwind CSS v4 @theme mapping
│   └── tokens.json                  # W3C Design Tokens JSON
└── docs/                            # Interactive Documentation Portal (GitHub Pages)
    ├── .nojekyll
    ├── index.html
    ├── assets/
    │   └── bettergov-logo.svg       # Official BetterGov.PH vector brand mark
    ├── js/
    │   ├── app.js
    │   └── catalog.js
    └── styles/
        ├── tokens.css
        ├── components.css
        └── portal.css
```

---

## Intellectual Property & Licensing

Copyright © 2026 **Brian Jess Ragaza**. **All Rights Reserved.**

This design system, including its visual language, brand mark, design tokens, component architecture, source code, and documentation, is proprietary and confidential. Unauthorized copying, cloning, modification, redistribution, or commercial use without prior written permission from Brian Jess Ragaza is strictly prohibited. See [LICENSE](LICENSE).
