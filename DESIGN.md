---
name: The Sarz Academy (TSA)
description: Pure-black music academy pairing Roslindale Variable Display and Graphik with terracotta, plum, and crimson studio lighting.
colors:
  pure-black: "#000000"
  surface-stage: "#060607"
  surface-card: "#0C0C0C"
  surface-elevated: "#141414"
  surface-control: "#1E1E1E"
  terracotta-accent: "#B07565"
  terracotta-action: "#A46251"
  terracotta-action-hover: "#8F5243"
  terracotta-tint: "#DF9F89"
  plum-accent: "#95577D"
  crimson-accent: "#932628"
  ink-primary: "#FFFFFF"
  ink-secondary: "#B5B5B5"
  ink-muted: "#8E8E8E"
  border-hairline: "rgba(255, 255, 255, 0.1)"
  border-card: "rgba(255, 255, 255, 0.13)"
typography:
  display:
    fontFamily: "Roslindale Variable Display, Abhaya Libre, Georgia, serif"
    fontSize: "clamp(2.35rem, 5.2vw, 4.45rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Roslindale Variable Display, Abhaya Libre, Georgia, serif"
    fontSize: "clamp(2rem, 3.5vw, 3.35rem)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.025em"
  metric:
    fontFamily: "Roslindale Variable Display, Abhaya Libre, Georgia, serif"
    fontSize: "clamp(2.8rem, 4.2vw, 3.7rem)"
    fontWeight: 700
    lineHeight: 1
    fontFeature: "tnum"
  title:
    fontFamily: "Roslindale Variable Display, Abhaya Libre, Georgia, serif"
    fontSize: "clamp(1.25rem, 1.65vw, 1.48rem)"
    fontWeight: 700
    lineHeight: 1.15
  body:
    fontFamily: "Graphik, Inter, system-ui, -apple-system, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.56
  label:
    fontFamily: "Graphik, Inter, system-ui, -apple-system, sans-serif"
    fontSize: "0.88rem"
    fontWeight: 600
    lineHeight: 1.25
  micro:
    fontFamily: "Graphik, Inter, system-ui, -apple-system, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.08em"
rounded:
  none: "0px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  card: "22px"
  stage: "24px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  section-mobile: "52px"
  section-desktop: "116px"
components:
  button-primary:
    backgroundColor: "{colors.terracotta-action}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "14px 28px"
  button-primary-hover:
    backgroundColor: "{colors.terracotta-action-hover}"
  button-secondary:
    backgroundColor: "#0D0C0D"
    textColor: "#F2F2F2"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "9px 18px"
  button-secondary-hover:
    backgroundColor: "#221614"
  nav-pill:
    backgroundColor: "rgba(255, 255, 255, 0.045)"
    textColor: "#B0B0B0"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "5px 6px"
  nav-action:
    backgroundColor: "#1B1B1B"
    textColor: "#F7F7F7"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "10px 20px"
  feature-card:
    backgroundColor: "{colors.surface-stage}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.stage}"
    padding: "22px 26px 26px"
  pricing-card:
    backgroundColor: "#080809"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.card}"
    padding: "32px"
  input-field:
    backgroundColor: "#0E0D0E"
    textColor: "{colors.ink-primary}"
    typography: "{typography.body}"
    rounded: "10px"
    padding: "12px 15px"
---

# Design System: The Sarz Academy (TSA)

<!-- impeccable:design-map -->
Name: The Sarz Academy (TSA)
Colors: primary: terracotta-accent #B07565; secondary: plum-accent #95577D; neutral: pure-black #000000; primary: terracotta-action #A46251; primary: terracotta-action-hover #8F5243 (+11 more in the sidecar)
Fonts: Roslindale Variable Display (display, headline, metric, title); Graphik (body, label, micro)
Type sizes: display clamp(2.35rem, 5.2vw, 4.45rem), headline clamp(2rem, 3.5vw, 3.35rem), metric clamp(2.8rem, 4.2vw, 3.7rem), title clamp(1.25rem, 1.65vw, 1.48rem), body 0.95rem, label 0.88rem (+1 more in the frontmatter)
Spacing: xs 8px, sm 12px, md 16px, lg 24px, xl 32px, section-mobile 52px, section-desktop 116px
Radius: none 0px, sm 8px, md 12px, lg 16px, card 22px, stage 24px, pill 999px
North Star: "The Midnight Listening Room"
Rules:
- The No-Conflict Nav Rule. Keep `#A46251` off the top navigation bar; nav actions stay neutral charcoal so the hero CTA owns terracotta.
- The Pure Black Canvas Rule. Keep `#000000` absolute; introduce brand color strictly via edge glows, halos, and halftone screens.
- The Tabular Metric Rule. Enable `font-variant-numeric: tabular-nums` on every price, streak, XP, and progress counter.
- The Diagonal Chamfer Rule. Every button clips top-left and bottom-right corners (`0.45em`–`0.65em`) at rest, flips corners on hover (`230ms cubic-bezier(0.23, 1, 0.32, 1)`), and scales `0.967` on press.
Don't:
- Don't put Terracotta Action (`#A46251`) buttons in the top nav bar.
- Don't use `mix-blend-mode` inside `preserve-3d` flip cards (use CSS `filter` + alpha scrims).
- Don't hide tall mobile sections at `opacity: 0` or embed an interactive AI chatbot widget on the site.
- Don't cap programmes at six or reintroduce off-palette blue-slate surfaces (`#0B0E16`, `#131622`).
Do:
- Do keep `#000000` pure and restrict `#B07565`, `#95577D`, and `#932628` to edge glows, blooms, and highlights.
- Do pair `Roslindale Variable Display` headings/metrics with `Graphik` UI copy and diagonal-chamfered buttons site-wide.
- Do gate hover effects with `@media (hover: hover) and (pointer: fine)` and honor `prefers-reduced-motion`.
- Do state exact economics: subscription covers platform access + intro courses; advanced and partner courses cost extra per course.
Components (8): Buttons (`.ts-button`, `.ts-inline-btn`), Pricing & Bookends, Primary Chamfered Button, Secondary Chamfered Button, Floating Pill Navigation, Segmented Currency Switcher, Product-UI Feature Card, Enrollment Input Field
Full: .impeccable/design-full.md (read a section when you need its detail)
