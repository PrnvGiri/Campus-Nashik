---
name: "CampusConnect Design System"
description: "Clean, vibrant collegiate web app design system built on an 8px grid with Violet accents, Light Slate surfaces, and clear typographic hierarchy."
---

## Overview

CampusConnect is a modern campus event discovery and registration platform designed for university students. The interface balances academic clarity with energetic campus life: crisp Light Slate backgrounds keep event schedules and capacity details effortless to scan, while a vibrant Violet primary accent guides discovery and registration actions. Semantic Emerald Green and Coral cues communicate registration status and seat availability without visual clutter.

The visual style is **Corporate / Modern** with high-clarity surface layering, generous whitespace, and a strict 8px spatial grid.

## Colors

The palette preserves the exact CampusConnect brand and semantic tokens on a clean Light Slate canvas (`#F8FAFC`).

- **Primary (`#6D5EF8`):** Brand Violet used for primary calls-to-action, active navigation indicators, and key focus states. Paired with crisp white (`#FFFFFF`) text for WCAG AA contrast.
- **Surfaces (`#F8FAFC` / `#FFFFFF`):** Light Slate canvas (`surface`) paired with pure white elevated cards (`surface-container-low`) and soft slate borders (`outline-variant`).
- **Text (`#111827` / `#475569`):** Dark Navy (`on-surface`) for headings and primary labels; Slate (`on-surface-variant`) for metadata, dates, and body copy.
- **Semantic Status (`#10B981` / `#F97360`):** Emerald Green (`success`) strictly signals confirmed registrations and available seats; Coral (`danger`) strictly signals full capacity or urgent registration warnings.

```yaml
colors:
  primary-brand: "#6D5EF8"
  primary-tint: "#F3EEFF"
  primary-tint-border: "#C5C0FF"
  on-primary-tint: "#3C22C7"
  success: "#10B981"
  on-success: "#002113"
  success-container: "#E6FBF3"
  on-success-container: "#005236"
  danger: "#F97360"
  on-danger: "#410000"
  danger-container: "#FFEDEA"
  on-danger-container: "#872015"
  slate-text: "#475569"
  light:
    primary: "#6D5EF8"
    on-primary: "#FFFFFF"
    primary-container: "#E4DFFF"
    on-primary-container: "#2600A1"
    secondary: "#5B5699"
    on-secondary: "#FFFFFF"
    surface: "#F8FAFC"
    on-surface: "#111827"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#FFFFFF"
    surface-container: "#F1F5F9"
    surface-container-high: "#E2E8F0"
    on-surface-variant: "#475569"
    outline: "#64748B"
    outline-variant: "#E2E8F0"
  dark:
    primary: "#A8A0FF"
    on-primary: "#140067"
    primary-container: "#3C22C7"
    on-primary-container: "#E4DFFF"
    secondary: "#C5C0FF"
    on-secondary: "#170F52"
    surface: "#0F172A"
    on-surface: "#F8FAFC"
    surface-container-lowest: "#020617"
    surface-container-low: "#1E293B"
    surface-container: "#1E293B"
    surface-container-high: "#334155"
    on-surface-variant: "#94A3B8"
    outline: "#64748B"
    outline-variant: "#334155"
```

## Typography

CampusConnect pairs **Wix Madefor Display** for confident, geometric headlines with **Instrument Sans** for clean, legible body copy and UI labels, and **Spline Sans Mono** for dates, seat counts, and email pills.

```yaml
typography:
  display-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Wix Madefor Display"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Wix Madefor Display"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.2px
  title-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

The web app uses a **Fixed-Max-Width Grid** (`1200px` max width, centered) with a 12-column responsive layout on desktop (`lg:` 3-column event grid, `md:` 2-column, mobile 1-column). All spacing adheres strictly to an **8px grid** (`8px`, `16px`, `24px`, `32px`), with `24px` card padding and `24px` grid gaps.

```yaml
spacing:
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy is established through **Low-Contrast Outlines** and subtle surface steps rather than heavy drop shadows. Cards sit on pure white (`surface-container-low`) with a crisp `1px` `outline-variant` border over the `#F8FAFC` Light Slate background, using a whisper-soft ambient shadow (`0 1px 3px rgba(17, 24, 39, 0.04)`) and a gentle hover lift on interactive event cards.

## Shapes

Corner radii follow a disciplined two-tier system: **12px (`md`)** for cards, banners, and confirmation panels; **8px (`DEFAULT`)** for buttons, search inputs, and icon badges; and **full (`9999px`)** for category filter chips, status pills, and user avatar/email pills.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp and purposeful. Interactive state transitions (button hover, filter chip selection, card border highlight) complete in `120ms` with `ease-out`. Nothing loops or animates layout geometry.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone:** Friendly, clear, and campus-focused. Concise labels without marketing fluff.
- **Capitalisation:** Sentence case for headings and descriptions; Title Case for event titles, navigation links, and primary button labels ("Explore Events", "My Registrations", "Register Now", "View Details").
- **Dates & Counts:** Consistent short month format (`Apr 12, 2025` or `12 Nov`) and explicit seat counts (`8 seats left`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Searchbar** → `@components/searchbar.html` — `searchbar-standard`, `searchbar-with-suggestions`
