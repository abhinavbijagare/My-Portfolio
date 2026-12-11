---
version: alpha
name: Cesar Tortolero
description: A playful-yet-professional portfolio system with oversized editorial type, soft warm neutrals, and code-like annotation accents.
colors:
  primary: "#171716"
  secondary: "#6E6C66"
  tertiary: "#D7DECA"
  neutral: "#EEEDE8"
  surface: "#F7F6F0"
  on-surface: "#171716"
  border: "#D1D0C8"
  success: "#7DBA6A"
  warning: "#F0A24A"
  error: "#D96A5D"
  accent-pink: "#F46AA6"
  accent-purple: "#8C6CF0"
  accent-blue: "#63A7E4"
  accent-green: "#61C76E"
typography:
  headline-display:
    fontFamily: Archivo
    fontSize: 158px
    fontWeight: 850
    lineHeight: 190px
    letterSpacing: -7.9px
  headline-lg:
    fontFamily: Archivo
    fontSize: 88px
    fontWeight: 500
    lineHeight: 106px
    letterSpacing: -1.47px
  headline-md:
    fontFamily: Archivo
    fontSize: 49px
    fontWeight: 500
    lineHeight: 59px
    letterSpacing: -0.45px
  headline-sm:
    fontFamily: Archivo
    fontSize: 27px
    fontWeight: 500
    lineHeight: 33px
    letterSpacing: -0.9px
  body-lg:
    fontFamily: Archivo
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: Archivo
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: Archivo
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: Geist Mono
    fontSize: 15px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: 0px
  label-md:
    fontFamily: Geist Mono
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: 0px
  label-sm:
    fontFamily: Geist Mono
    fontSize: 11px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: 0px
  annotation:
    fontFamily: Geist Mono
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: 0px
  nav-link:
    fontFamily: Archivo
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: 0px
rounded:
  none: 0px
  sm: 4px
  md: 8px
  lg: 22px
  xl: 50px
  full: 9999px
spacing:
  xs: 4px
  sm: 12px
  md: 20px
  lg: 26px
  xl: 88px
  gutter: 30px
  section: 88px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: 11px 19px
    height: 44px
  button-secondary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: 11px 19px
    height: 44px
  button-tertiary:
    backgroundColor: "transparent"
    textColor: "{colors.primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.none}"
    padding: 0px
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: 30px
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: 11px 19px
  nav-item:
    backgroundColor: "transparent"
    textColor: "{colors.secondary}"
    typography: "{typography.nav-link}"
    rounded: "{rounded.full}"
    padding: 12px 18px
  tag:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: 4px 8px
  annotation-pill:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    typography: "{typography.annotation}"
    rounded: "{rounded.sm}"
    padding: 4px 8px

---

# Cesar Tortolero

## Overview
This interface feels like a creative portfolio with strong editorial confidence and a lightly experimental, developer-adjacent personality. It balances a warm paper-like background with oversized, ultra-bold headlines and small mono annotations, which gives it a mix of seriousness and playfulness. The overall tone is spacious, minimal, and highly typographic, with color used sparingly as a signal rather than decoration.

## Colors
- **Primary (#171716):** A near-black ink used for the massive headlines, core text, and dark annotation chips. It provides the strongest contrast in the system and anchors the entire page.
- **Secondary (#6E6C66):** A muted warm gray for navigation and less-emphatic text. It keeps the interface quiet and refined without competing with the hero typography.
- **Tertiary (#D7DECA):** A soft sage accent that reads as a calm, organic highlight. It works well for subtle emphasis, status chips, and supportive UI moments.
- **Neutral (#EEEDE8):** The primary canvas tone, a warm off-white that feels like paper. It softens the contrast of the black typography and supports the editorial mood.
- **Surface (#F7F6F0):** A slightly brighter surface for cards and elevated panels. Use it when a component needs separation from the background without becoming stark white.
- **Border (#D1D0C8):** A restrained divider color for hairline borders and structural edges. It keeps the UI crisp while preserving the soft palette.
- **Success / Accent Green (#61C76E):** Used for positive or “fixed” states in the annotated overlays. It brings energy without becoming neon.
- **Warning / Accent Orange (#F0A24A):** A warm signal color seen in callouts and active markers. It is expressive and attention-grabbing, but still earthy.
- **Error (#D96A5D):** A muted red used for error states and status emphasis. It should appear sparingly to preserve the calm baseline.
- **Accent Pink (#F46AA6):** A lively, playful highlight for annotations and tour markers. It adds personality and motion to the system.
- **Accent Purple (#8C6CF0):** A cool contrasting accent used for cursor labels and interface traces. It helps create the “live collaboration” feel.
- **Accent Blue (#63A7E4):** A clean technical accent for auxiliary markers and pointers. It reinforces the system’s coded, tool-assisted visual language.

## Typography
The system is built on Archivo for almost all editorial text, with Geist Mono reserved for utility labels, annotations, and system-like callouts. Headlines are intentionally oversized and tightly tracked, with the H1 style acting as a theatrical hero statement rather than a conventional page title. Body copy stays compact and readable at 15px/24px, while labels and nav items are smaller, lighter, and often feel like interface metadata.

Use `headline-display`, `headline-lg`, and `headline-md` for large, dramatic messaging; they are bold, condensed-feeling, and visually dominant. Use `body-md` and `body-sm` for supporting text, short descriptions, and hover/help content. Use `label-md`, `label-sm`, and `annotation` for navigation, tags, and status pills; these should feel precise, technical, and slightly detached from the main editorial voice. Uppercase text appears in short nav and annotation contexts, but the broader system is not aggressively all-caps.

## Layout
The page uses a spacious, fixed-max-width editorial composition with a centered content column and generous negative space around it. Major elements align to an underlying grid, but the presentation feels more like a carefully staged poster than a rigid dashboard. Vertical rhythm is driven by large gaps between hero copy, labels, and supporting annotations, with `xl` spacing reserved for section breaks and large visual separations.

Padding is typically generous in cards and pills, while interactive chips and annotations stay compact. The layout favors breathing room over density, and even the “busy” areas remain visually organized through alignment and clear spacing bands. Use the spacing scale in a stepped way: `xs` for fine separation, `sm` and `md` for most UI relationships, `lg` for larger content blocks, and `xl`/`section` for hero-to-content transitions.

## Elevation & Depth
The design is mostly flat and paper-like, with depth created through contrast, borders, and occasional soft shadows rather than heavy 3D elevation. The background and surfaces are very close in tone, so hierarchy comes from typography size, tonal layering, and thin outlines. Cards and overlays use subtle borders and restrained shadows to separate layers without breaking the calm aesthetic.

The annotation system introduces depth through floating chips, cursor-like markers, and thin connector lines. These should feel like lightweight overlays on top of the page rather than modal, blocking elements. If shadows are used, keep them soft and directional; avoid glossy, material-heavy treatment.

## Shapes
The shape language is rounded but disciplined. Navigation pills, tags, and key buttons use full rounding for a friendly, modern feel, while cards sit in a more measured 22px radius. Small utility elements can use 4px to 8px rounding, but the overall system should stay smooth rather than angular.

This creates a contrast between the soft editorial canvas and the sharp typographic hierarchy. Avoid overly squared components unless they are purely textual, like simple links or annotations. The consistent rounded treatment helps the interface feel approachable despite the scale of the headlines.

## Components
Buttons should feel compact, pill-shaped, and text-forward. `button-primary` and `button-secondary` both use dark backgrounds with `rounded.full`, 11px/19px padding, and 44px height, making them suitable for the top-level calls to action. Primary actions should rely on strong contrast and a subtle shadow when needed; secondary actions should remain nearly as prominent but slightly quieter. `button-tertiary` should be transparent, borderless, and used for low-emphasis inline actions or simple text links.

Cards use the `card` treatment: soft surface fill, 1px border, 22px radius, and 30px padding. Keep card content airy and typographically aligned; they should not feel dense or heavily shadowed. Inputs should follow the same restrained surface language, with modest padding and clear text contrast; keep focus states subtle but visible.

Navigation items should use `nav-item` styling: mono or compact text, muted color, and full-pill framing. Tags and annotation pills are important to the page’s personality; they should use small mono text, dark or colorful fills, and tight padding so they read like live system labels. Any chips, status badges, or cursor labels should feel like editable UI metadata rather than decorative stickers.

## Do's and Don'ts
- Do keep the primary voice typographic first, with scale and weight doing most of the work.
- Do use warm off-white backgrounds and restrained borders to preserve the paper-like feel.
- Do reserve accent colors for annotations, states, and small signals rather than large fills.
- Do keep buttons and pills rounded, compact, and visually light.
- Don't introduce heavy gradients, glassmorphism, or glossy surfaces.
- Don't use cool pure whites or harsh blacks that break the warm editorial palette.
- Don't overuse shadows; depth should stay subtle and mostly tonal.
- Don't make labels and annotations too large or too decorative; they should read as functional overlays.