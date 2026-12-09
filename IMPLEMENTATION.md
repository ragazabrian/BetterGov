# BetterGov.PH Developer Implementation Guide

**Owner:** Brian Jess Ragaza · Copyright © 2026 Brian Jess Ragaza. All Rights Reserved.

This guide explains how engineering, design, product, and QA teams apply the **BetterGov.PH Design System** in production Philippine government portals and civic web applications.

---

## 1. Repository & Token Files

| File | Purpose |
| :--- | :--- |
| `tokens/tokens.css` | Core CSS Custom Properties (Philippine palette, 12-step neutral/color scales, semantic Light/Dark tokens, typography, spacing, radii) |
| `tokens/tailwind.css` | Tailwind CSS v4 `@theme` configuration mapped 1:1 to BetterGov.PH tokens |
| `tokens/tokens.json` | W3C DTCG JSON tokens for design tools, Style Dictionary, and native mobile platforms |
| `docs/styles/components.css` | Production component styles (Buttons, Cards, Forms, Primitives, Overlays, Civic Portal Kit, AI & Motion) |
| `docs/styles/portal.css` | Responsive application shell (top bar, collapsible 280px sidebar, aligned `--page-gutter` container) |

---

## 2. Quick Setup by Framework

### Plain HTML / Vanilla JS
Load `tokens.css` first, followed by `components.css`:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <!-- Zero-flash persisted theme script -->
  <script>
    (function () {
      var t = localStorage.getItem("bettergov_theme");
      if (t === "dark" || t === "light") {
        document.documentElement.setAttribute("data-theme", t);
      }
    })();
  </script>
  <link rel="stylesheet" href="styles/tokens.css" />
  <link rel="stylesheet" href="styles/components.css" />
</head>
<body>
  <main class="content-container">
    <h1 class="doc-header__title">Citizen Services.</h1>
    <button class="bg-btn bg-btn--blue" type="button">Apply Now</button>
  </main>
</body>
</html>
```

### React / Next.js
Import tokens once in your root layout (`app/layout.tsx` or `src/main.tsx`):

```tsx
import "./styles/tokens.css";
import "./styles/components.css";

export function CivicAction({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button className="bg-btn bg-btn--blue" type="button" onClick={onClick}>
      {label}
    </button>
  );
}
```

### Tailwind CSS v4
Import `tokens/tailwind.css` inside your main stylesheet (`app.css`):

```css
@import "tailwindcss";
@import "./tokens/tailwind.css";
```

Then use BetterGov.PH tokens directly with Tailwind utilities (`bg-bg-blue`, `text-color-ink`, `rounded-full`).

### Vue / Nuxt & Angular
- **Vue / Nuxt**: Add `tokens/tokens.css` and `components.css` to `css: []` in `nuxt.config.ts` or import in `src/main.ts`.
- **Angular**: Register both stylesheets under `projects.<app>.architect.build.options.styles` in `angular.json`.

---

## 3. Light & Dark Theme Integration

BetterGov.PH uses semantic CSS variables (`--sem-*` and `--portal-*`) that switch automatically when `data-theme="dark"` is set on `<html>`:

```js
function setTheme(next) {
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("bettergov_theme", next);
}
```

- **Never hardcode** `#ffffff`, `#f5f5f7`, or `#1d1d1f` in component backgrounds or text.
- Always use semantic tokens:
  - Canvas: `var(--portal-bg)` (`#ffffff` Light / `#000000` Dark)
  - Section Band: `var(--portal-surface)` (`#f5f5f7` Light / `#141416` Dark)
  - Elevated Card: `var(--sem-bg-elevated)` (`#ffffff` Light / `#1d1d1f` Dark)
  - Primary Text: `var(--portal-text)` (`#1d1d1f` Light / `#ffffff` Dark)
  - Muted Text: `var(--portal-muted)` (`#707070` Light / `#a1a1a6` Dark)

---

## 4. Layout Alignment & Visual Rules

Every page shares one horizontal alignment grid:

```css
:root {
  --page-max-width: 1200px;
  --page-gutter: clamp(20px, 3.5vw, 40px);
}

.content-container {
  max-width: calc(var(--page-max-width) + 2 * var(--page-gutter));
  margin: 0 auto;
  padding: clamp(28px, 4vw, 48px) var(--page-gutter) 64px;
}
```

### Non-Negotiable Visual Rules
1. **Zero Drop Shadows**: Define hierarchy using surface contrast (`#ffffff` on `#f5f5f7` in Light; `#1d1d1f` on `#141416` in Dark) and 1px hairlines.
2. **Zero Hover Border Strokes on Cards**: Cards shift background subtly or lift `2px` on hover; never add colored border strokes on hover.
3. **Typography Weights**: Use `600` (Semibold) or `500` (Medium) for `H1-H6`, and `400` (Regular) for `P1-P6` body copy. Avoid `font-weight: 700`.
4. **Shape Grammar**:
   - Interactive buttons & nav pills: `1000px` / `9999px` full pill radius
   - Standard cards & media containers: `28px` radius
   - Single featured highlight panel per page: `0px` sharp radius (`bg-featured-card`)
5. **Philippine Primary Palette**:
   - Sovereign Blue `#296ef1` (`--bg-blue`) for primary actions and active states
   - Valor Red `#f93b3e` (`--bg-red`) strictly for destructive actions and critical alerts
   - Sun Gold `#f9cb11` (`--bg-yellow`) always paired with dark `#1d1d1f` text for contrast

---

## 5. Multilingual & Accessibility Release Checklist (WCAG 2.1 AA)

Before shipping any agency portal built on BetterGov.PH, verify:

- [ ] **Contrast**: Normal text >= 4.5:1, large text & UI controls >= 3:1 in both Light and Dark themes.
- [ ] **Touch Targets**: All buttons, switches, icon controls, and select menus are at least `40px-44px` tall.
- [ ] **Keyboard Navigation**: Every dialog, drawer, dropdown menu, and tab group supports `Tab`, Arrow keys, and `Escape` to dismiss.
- [ ] **ARIA Roles**: Modals use `role="dialog"` + `aria-modal="true"`, destructive prompts use `role="alertdialog"`, toasts use `aria-live="polite"`, decorative icons use `aria-hidden="true"`.
- [ ] **Reduced Motion**: Continuous animations pause under `@media (prefers-reduced-motion: reduce)`.
- [ ] **Multilingual Layout**: Test labels in Filipino, Cebuano, and Ilocano (which are 15-30% longer than English) so buttons wrap gracefully without clipping.
- [ ] **Data Privacy**: Include an RA 10173 Data Privacy Act consent notice on citizen-facing forms.
