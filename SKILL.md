---
name: bettergov-ph
description: Design system skill for BetterGov.PH (Philippines Digital Public Services). Provides design tokens, accessible components, UI effect libraries (Border Beam, Thinking Orbs, Bot Avatars, Liquid Gooey, Voice Glow, Liquid Metal, Image Mosaic, Distortion Waves), and adaptive on-device models (Magnetic UI, Voice Position, Mood Recognition).
---

# BetterGov.PH Design System Skill

Use this skill when building or auditing Philippine government web portals, civic apps, or agency dashboards with **BetterGov.PH**.

## Commands

- `bettergov review`: Audit existing markup against BetterGov.PH tokens, WCAG 2.1 AA contrast, zero-shadow surfaces, and 1000px pill buttons.
- `bettergov reveal`: List available BetterGov.PH components, effect libraries, and on-device adaptive models with their exact CSS classes and tokens.
- `bettergov apply`: Apply BetterGov.PH CSS variables, typography (`H1-H6` 500/600, `P1-P6` 400), and interactive components without guessing props.

## Core Tokens

- **Philippine Primary Palette**:
  - Sovereign Blue: `--bg-blue: #296ef1`
  - Valor Red: `--bg-red: #f93b3e`
  - Sun Gold: `--bg-yellow: #f9cb11`
  - Parchment White: `--bg-parchment: #f0ede7`
  - Obsidian Black: `--bg-obsidian: #100f13`
- **Gallery Surfaces**:
  - Light: `#ffffff` canvas, `#f5f5f7` bands, `#1d1d1f` ink
  - Dark (`[data-theme="dark"]`): `#000000` canvas, `#141416` bands, `#1d1d1f` cards, `#2c2c2e` controls
- **Strict Rules**:
  - Zero drop shadows (use surface shifts and 1px hairlines).
  - Zero bold (`700`) weights (use `600` Semibold or `500` Medium for headings, `400` Regular for body).
  - `1000px` / `9999px` pill radius for interactive buttons; `28px` radius for cards; `0px` sharp radius for the single featured panel per page.

## UI Effect Libraries

| Library | Class / Mount | Purpose |
|---------|---------------|---------|
| Border Beam | `.bg-border-beam` | Animated light beam traveling around a card or input border |
| Thinking Orbs | `#demoAiOrbCanvas` | 3D particle sphere with `idle`, `thinking`, and `listening` states |
| Bot Avatars | `assets/ai/bot-*.svg` | Animated civic assistant avatars across states |
| Liquid Gooey | `.bg-gooey-stage` | SVG metaball liquid morphing while keeping text crisp |
| Voice Glow | `.bg-voice-glow` | Live amplitude-reactive bottom voice visualizer glow |
| Liquid Metal | `.bg-metal-btn` | Pointer-tracking metallic reflection sheen for badges and buttons |
| Image Mosaic | `#mosaicCanvas` | Pixel mosaic loader dissolving smoothly into a crisp civic visual |
| Distortion Waves | `.bg-wave-stage` | Fluid tri-color wave screen transition between agency views |

## On-Device Adaptive Models

| Model | Class / Mount | Behavior |
|-------|---------------|----------|
| Magnetic UI | `[data-magnetic]` | Pulls buttons/cards smoothly toward cursor proximity |
| Voice Position | `#voicePosStage` | Orients UI card and indicator toward speaker direction |
| Mood Recognition | `#moodStage` | Adapts UI density and surfaces live help for `calm`, `confused`, or `frustrated` states |
