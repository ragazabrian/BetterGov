# BetterGov — Philippines Design System (v1.0)

**Live Documentation & Interactive Workbench:** [ragazabrian.github.io/BetterGov](https://ragazabrian.github.io/BetterGov/)

BetterGov is a unified design system for Philippine digital public services. It fuses:
- **Porsche Design System v4** documentation consistency, taxonomy, and live interactive component workbench
- **Hyer Aviation** editorial typography (`HelveticaNowDisplay` architectural scale, `1000px` pill actions, `0px` hard-edged featured panels, `18px/1.61` body rhythm, zero drop shadows)
- **Philippine National Primary Palette** (`#296ef1` Sovereign Blue, `#f93b3e` Valor Red, `#f9cb11` Sun Gold, `#f0ede7` Parchment White, `#100f13` Obsidian Black)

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
| Valor Red | `#f93b3e` | `--bg-red` | Urgent public alerts, destructive actions |
| Sun Gold | `#f9cb11` | `--bg-yellow` | Advisories, highlights (pair with `#000d10` text) |
| Parchment White | `#f0ede7` | `--bg-parchment` | Warm editorial surface, official `.gov.ph` banner |
| Obsidian Black | `#100f13` | `--bg-obsidian` | High-contrast dark ink neutral |
| Deep Ink | `#000d10` | `--color-deep-ink` | Primary typography, filled pills, terminal footer |
| Pure White | `#ffffff` | `--color-pure-white` | Primary page canvas & cards |
| Cool Ash | `#8e8e95` | `--color-cool-ash` | Secondary body text, muted labels |
| Pebble | `#d5d3d4` | `--color-pebble` | 1px hairline borders and dividers |
| Midnight Hull | `#0f0f1c` | `--color-midnight-hull` | Full-bleed dark support & multilingual bands |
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
