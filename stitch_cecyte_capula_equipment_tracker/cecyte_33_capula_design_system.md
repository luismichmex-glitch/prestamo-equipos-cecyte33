---
name: "CECyTE 33 Capula — Control de Préstamos"
description: "Mobile-first institutional PWA design system for the CECyTE 33 Capula computer lab equipment loan system, balancing crisp off-white surfaces with emerald green actions and vibrant orange status accents."
---

## Overview

CECyTE 33 Capula — Control de Préstamos is a fast, tactile, mobile-first web application (PWA) designed for computer lab staff to register student equipment loans and process returns in seconds. The aesthetic is **Clean Institutional Modern**: ultra-clean off-white grounds (`#F8FAFC`), crisp pure white floating cards (`#FFFFFF`) with hairline borders (`#E2E8F0`) and soft diffused shadows, anchored by CECyTE's institutional emerald green (`#1B8A4B`) for primary actions and vibrant orange (`#E86A17`) used sparingly for active loan counters and credential-return alerts.

## Colors

The palette preserves CECyTE 33 Capula's exact institutional colors while pairing every surface with accessible foreground contrast:

- **Background & Surfaces:** Soft off-white `#F8FAFC` page canvas with pure white `#FFFFFF` elevated cards and `#E2E8F0` hairline borders.
- **Primary (Institutional Emerald Green):** `#1B8A4B` for primary buttons, active navigation tabs, and selected equipment tiles, with `#146C3A` for hover/active states and `#E8F5EE` for subtle selected tints.
- **Secondary Accent (Institutional Vibrant Orange):** `#E86A17` used sparingly for active loan notification badges, dashed "+ Nuevo" accents, and `#FFEDE6` / `#9E4200` pills for "Devolver Credencial" alerts.
- **Neutrals:** Deep Charcoal `#1E293B` for headings and primary text, Institutional Cool Gray `#64748B` for secondary labels and metadata.
- **Semantic States:** Soft Crimson `#FEE2E2` background with `#DC2626` text/icon for currently borrowed/locked equipment.

```yaml
colors:
  brand-emerald: "#1B8A4B"
  brand-emerald-hover: "#146C3A"
  brand-emerald-tint: "#E8F5EE"
  brand-orange: "#E86A17"
  brand-orange-tint: "#FFEDE6"
  brand-orange-text: "#9E4200"
  border-hairline: "#E2E8F0"
  status-online-bg: "#DCFCE7"
  status-online-text: "#15803D"
  locked-surface: "#FEE2E2"
  locked-text: "#DC2626"
  light:
    primary: "#146C3A"
    on-primary: "#FFFFFF"
    primary-container: "#E8F5EE"
    on-primary-container: "#00391A"
    secondary: "#9E4200"
    on-secondary: "#FFFFFF"
    secondary-container: "#FFEDE6"
    on-secondary-container: "#552000"
    surface: "#F8FAFC"
    surface-container: "#FFFFFF"
    surface-container-low: "#F1F5F9"
    on-surface: "#1E293B"
    on-surface-variant: "#64748B"
    outline: "#CBD5E1"
    outline-variant: "#E2E8F0"
    error: "#DC2626"
    on-error: "#FFFFFF"
    error-container: "#FEE2E2"
    on-error-container: "#93000B"
```

## Typography

A crisp geometric-to-neo-grotesque sans pairing built for rapid scanning on mobile devices in Spanish: **Plus Jakarta Sans** drives titles, section headers, and equipment labels with friendly geometric clarity; **Instrument Sans** handles form inputs, student names, and secondary labels; **Red Hat Mono** formats timestamps, student IDs, and group codes with `tabular-nums`.

```yaml
typography:
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.3px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  title-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 15px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0.1px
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
    lineHeight: 14px
    letterSpacing: 0.2px
  mono-sm:
    fontFamily: "Red Hat Mono"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

Mobile-first single-column fluid layout (`390px` target viewport) with `16px` horizontal page padding and a strict `4px` / `8px` spacing rhythm. The equipment grid uses a balanced 3-column CSS Grid (`grid-cols-3 gap-2.5` or `10px`–`12px` gutters) so 17+ items scan cleanly without cramped tap targets. Sticky top headers and docked bottom navigation bars maintain clear `z-index` layering with matching bottom scroll padding.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
  2xl: 24px
  3xl: 32px
```

## Elevation & Depth

Surfaces rely on crisp pure white cards (`#FFFFFF`) floating over the soft off-white canvas (`#F8FAFC`), separated by `1px` hairline borders (`#E2E8F0`) and subtle, extra-diffused ambient shadows (`0 2px 8px rgba(15, 23, 42, 0.04)`). Primary CTAs and the sticky bottom navigation bar use slightly stronger soft shadows to signal interactivity without heavy drop shadows.

## Shapes

Generous, friendly `16px` (`rounded-lg`) corners define primary cards, modal dialogs, and major action containers. Equipment grid tiles and form inputs use `12px` (`rounded-md`) corners so nested elements step down cleanly inside padded containers, while status pills, group badges, and toggle switches use `9999px` (`rounded-full`).

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 12px
  lg: 16px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

Interactions feel immediate and tactile—ideal for high-frequency lab checkouts. Button presses and equipment tile selections respond in `120ms` (`ease-out`), while modal overlays enter in `200ms` with smooth deceleration. Only `transform`, `opacity`, and color properties animate.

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
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

All UI copy is in clear, natural Mexican Spanish tailored to a high school computer lab (`CECyTE 33 Capula`):

- **Tone:** Direct, institutional, and helpful. No filler text.
- **Capitalisation:** Title Case for screen titles and primary action buttons (`Control de Préstamos`, `Registrar Préstamo`, `Marcar Entregado`); Sentence case for helper labels and placeholders (`Buscar alumno o matrícula...`, `o búsqueda manual`).
- **Labels:** Action-oriented verbs (`Escanear Credencial`, `Registrar Préstamo`, `Marcar Entregado`, `Guardar`).
- **Numbers & Time:** 12-hour clock with AM/PM (`07:15 AM`) and 3-digit group numbers (`338`, `402`, `514`) using `tabular-nums`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Modal** → `@components/modal.html` — `modal-standard`, `modal-alert`, `modal-drawer`
- **Toggle** → `@components/toggle.html` — `toggle-standard`, `toggle-label`, `toggle-description`
