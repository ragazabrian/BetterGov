# BetterGov.PH: Philippines Design System (v1.0)

**Live Documentation & Component Workbench:** [ragazabrian.github.io/BetterGov](https://ragazabrian.github.io/BetterGov/)

BetterGov.PH is a shared design system for Philippine digital public services. It is built so **designers, developers, product managers, and QA teams** speak the same language and ship consistent, accessible government websites and apps faster.

## Built for Cross-Functional Product Teams
- **Designers:** Clear color, typography, spacing, and surface rules ready for Figma and design reviews.
- **Developers:** Copy-paste CSS variables, Tailwind v4 `@theme`, W3C JSON tokens, and accessible HTML/CSS components with zero external dependencies.
- **Product Managers & Stakeholders:** Faster delivery, predictable UI standards, WCAG 2.1 AA accessibility compliance, and unified citizen trust across national and local portals.

## Quick Start

Include the design tokens and component stylesheet:

```html
<link rel="stylesheet" href="tokens/tokens.css" />
<link rel="stylesheet" href="docs/styles/components.css" />
```

Or use Tailwind CSS v4 via [`tokens/tailwind.css`](tokens/tailwind.css) or W3C Design Tokens via [`tokens/tokens.json`](tokens/tokens.json).

## Color Tokens

| Name | Hex | Token | Role |
|---|---|---|---|
| Sovereign Blue | `#296ef1` | `--bg-blue` | Primary civic action, featured offering panel |
| Valor Red | `#f93b3e` | `--bg-red` | Urgent public alerts, errors, destructive actions |
| Sun Gold | `#f9cb11` | `--bg-yellow` | Advisories, highlights (pair with `#000d10` text) |
| Parchment White | `#f0ede7` | `--bg-parchment` | Warm secondary surface, official `.gov.ph` banner |
| Obsidian Black | `#100f13` | `--bg-obsidian` | High-contrast dark ink neutral |
| Deep Ink | `#000d10` | `--color-deep-ink` | Primary text, filled pills, footer |
| Pure White | `#ffffff` | `--color-pure-white` | Primary page canvas & cards |
| Cool Ash | `#8e8e95` | `--color-cool-ash` | Secondary body text, muted labels |
| Pebble | `#d5d3d4` | `--color-pebble` | 1px hairline borders and dividers |
| Midnight Hull | `#0f0f1c` | `--color-midnight-hull` | Full-width dark support & multilingual bands |
| Charcoal Deck | `#151623` | `--color-charcoal-deck` | Elevated dark panels |

## Repository Structure

```text
BetterGov/
├── README.md
├── tokens/
│   ├── tokens.css        # CSS Custom Properties
│   ├── tailwind.css      # Tailwind v4 @theme
│   └── tokens.json       # W3C Design Tokens JSON
└── docs/                 # GitHub Pages Interactive Documentation Portal
    ├── .nojekyll
    ├── index.html
    ├── js/app.js
    └── styles/
        ├── tokens.css
        ├── components.css
        └── portal.css
```

## Copyright & Ownership

Copyright © 2026 Brian Jess Ragaza (`ragazabrian`). **All Rights Reserved.**

This design system, including its tokens, components, and documentation, is proprietary. Unauthorized copying, cloning, modification, or redistribution without prior written permission is prohibited. See [LICENSE](LICENSE).
