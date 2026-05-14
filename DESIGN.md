---
version: 1
name: Mind Lab Institute
description: Akademik klinik estetiği — beyaz/açık gri zemin, derin lacivert aksan, ince siyah detaylar, geometrik grid temelli layout.
colors:
  primary: "#1a2547"
  secondary: "#3d4566"
  tertiary: "#6b7280"
  neutral: "#0a0a0a"
  surface: "#ffffff"
  surface-muted: "#f4f5f7"
  on-surface: "#0a0a0a"
  on-surface-muted: "#52525b"
  outline: "#d4d4d8"
  error: "#b91c1c"
typography:
  display-lg:
    family: "Inter Tight"
    weight: 600
    size: "4.5rem"
    line-height: "1.02"
    letter-spacing: "-0.03em"
  headline-lg:
    family: "Inter Tight"
    weight: 600
    size: "2.5rem"
    line-height: "1.1"
    letter-spacing: "-0.02em"
  headline-md:
    family: "Inter Tight"
    weight: 500
    size: "1.5rem"
    line-height: "1.2"
    letter-spacing: "-0.01em"
  body-lg:
    family: "Inter"
    weight: 400
    size: "1.125rem"
    line-height: "1.55"
  body-md:
    family: "Inter"
    weight: 400
    size: "1rem"
    line-height: "1.6"
  label-md:
    family: "Inter"
    weight: 500
    size: "0.75rem"
    line-height: "1.2"
    letter-spacing: "0.08em"
rounded:
  sm: "2px"
  md: "4px"
  lg: "6px"
  full: "9999px"
spacing:
  xs: "0.5rem"
  sm: "1rem"
  md: "1.5rem"
  lg: "2.5rem"
  xl: "4rem"
  2xl: "6rem"
---

## Overview
Mind Lab is a psychology and therapy institute. The visual system mirrors a university research clinic: restrained, geometric, evidence-driven. Whitespace dominates; color is used sparingly to mark hierarchy, not to decorate. The tone is serious, contemporary, intellectually confident — never therapeutic-cliché.

## Colors
- **Primary (deep navy `#1a2547`)** anchors headlines, primary buttons, and accent rules. It carries the "institutional" weight of the brand.
- **Secondary (muted slate-violet `#3d4566`)** for secondary type and quiet emphasis.
- **Neutral black `#0a0a0a`** for body text and 1px dividers — the institute's "hairline" detail.
- **Surface `#ffffff`** and **surface-muted `#f4f5f7`** alternate sections to create rhythm without color.
- **Outline `#d4d4d8`** for thin geometric borders, table rules, card edges.
- Avoid warm pastels, gradients, glow effects, or emoji-like color usage.

## Typography
Single grotesk family pair: **Inter Tight** (display + headlines, tight tracking) and **Inter** (body). Headlines are large and confident; tracking is negative on display sizes to convey precision. Labels use uppercase with wide tracking for section markers (`OI / 04`, `METHODS`, etc.). No serif, no script, no display fonts.

## Layout
- 12-column grid with generous gutters. Section padding `2xl` desktop, `xl` mobile.
- Hairline `1px` rules in `outline` separate sections and rows — the dominant graphic device.
- Asymmetric editorial hero: oversized headline left, supporting text/meta column right.
- Numeric indices (`01`, `02`) and small caps labels prefix sections — research-paper energy.
- Cards are flat, bordered (`1px outline`), no shadows.

## Elevation & Depth
**Shadows are banned.** Depth comes from: (a) 1px borders, (b) `surface` vs `surface-muted` alternation, (c) whitespace, (d) overlap of typography on grid lines. No `box-shadow`, no glassmorphism, no blur.

## Shapes
Rectangles only. Radii are tiny (`2–6px`) — buttons, inputs, cards. The only `full` radius is for the fixed WhatsApp button. No organic blobs, no rounded illustration shapes.

## Do's and Don'ts
- ✅ Hairline dividers, numeric section indices, uppercase labels with wide tracking.
- ✅ Big confident headlines in deep navy or black.
- ✅ Editorial photography — clinic interiors, books, clean architecture — never stock therapy clichés.
- ❌ No heart / brain / helping-hand icons. No watercolor splashes. No pastel gradients.
- ❌ No drop shadows or glow. No rounded "bubbly" cards.
- ❌ No motion beyond subtle fade-in on first load and quiet hover state changes.
