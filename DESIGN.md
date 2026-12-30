---
name: The Sarz Academy (TSA)
description: Dark-mode studio academy and interactive music learning hub built on The Sarz Academy's binding brand palette and self-hosted Heebo typography.
colors:
  studio-ink: "#0B0E16"
  console-slate: "#131622"
  elevated-slate: "#181C2B"
  control-surface: "#23283B"
  terracotta-accent: "#B07565"
  terracotta-action: "#9A5A49"
  terracotta-action-hover: "#864C3D"
  terracotta-tint: "#E2A994"
  deep-indigo: "#2C335F"
  crimson-red: "#932628"
  plum-mauve: "#95577D"
  chalk-primary: "#F6F7F7"
  silver-secondary: "#A2A8B6"
  ash-muted: "#9399AB"
  border-hairline: "rgba(255, 255, 255, 0.08)"
  border-card: "rgba(255, 255, 255, 0.11)"
typography:
  display:
    fontFamily: "Heebo, system-ui, -apple-system, sans-serif"
    fontSize: "46px"
    fontWeight: 700
    lineHeight: 1.09
    letterSpacing: "-0.024em"
  headline:
    fontFamily: "Heebo, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(28px, 3vw, 40px)"
    fontWeight: 700
    lineHeight: 1.14
    letterSpacing: "-0.025em"
  metric:
    fontFamily: "Heebo, system-ui, -apple-system, sans-serif"
    fontSize: "46px"
    fontWeight: 700
    lineHeight: 1
    fontFeature: "tnum"
  title:
    fontFamily: "Heebo, system-ui, -apple-system, sans-serif"
    fontSize: "22px"
    fontWeight: 700
    lineHeight: 1.2
  card-title:
    fontFamily: "Heebo, system-ui, -apple-system, sans-serif"
    fontSize: "16.5px"
    fontWeight: 700
    lineHeight: 1.25
  lead:
    fontFamily: "Heebo, system-ui, -apple-system, sans-serif"
    fontSize: "16.5px"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Heebo, system-ui, -apple-system, sans-serif"
    fontSize: "14.5px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Heebo, system-ui, -apple-system, sans-serif"
    fontSize: "13.5px"
    fontWeight: 500
    lineHeight: 1.3
  micro:
    fontFamily: "Heebo, system-ui, -apple-system, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.25
rounded:
  sm: "8px"
  md: "12px"
  lg: "16px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  section-mobile: "64px"
  section-desktop: "96px"
components:
  button-primary:
    backgroundColor: "{colors.terracotta-action}"
    textColor: "#FFFFFF"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "13px 22px"
  button-primary-hover:
    backgroundColor: "{colors.terracotta-action-hover}"
  button-outline:
    backgroundColor: "rgba(15, 19, 31, 0.85)"
    textColor: "#EEEFF2"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "13px 22px"
  button-outline-hover:
    backgroundColor: "rgba(24, 29, 45, 0.92)"
  filter-tab:
    backgroundColor: "transparent"
    textColor: "{colors.silver-secondary}"
    typography: "{typography.label}"
    rounded: "7px"
    padding: "8px 14px"
  filter-tab-active:
    backgroundColor: "{colors.control-surface}"
    textColor: "#FFFFFF"
  surface-card:
    backgroundColor: "{colors.console-slate}"
    textColor: "{colors.chalk-primary}"
    rounded: "{rounded.md}"
    padding: "16px"
  inspector-panel:
    backgroundColor: "#141826"
    textColor: "{colors.chalk-primary}"
    rounded: "{rounded.lg}"
    padding: "28px"
  input-field:
    backgroundColor: "#0F131F"
    textColor: "#FFFFFF"
    typography: "{typography.body}"
    rounded: "9px"
    padding: "12px 15px"
  streak-pill:
    backgroundColor: "#2C211E"
    textColor: "#DCA285"
    typography: "{typography.micro}"
    rounded: "{rounded.pill}"
    padding: "6px 12px"
  ai-tutor-banner:
    backgroundColor: "{colors.deep-indigo}"
    textColor: "#FFFFFF"
    padding: "20px 26px"
  pricing-card-featured:
    backgroundColor: "{colors.console-slate}"
    textColor: "{colors.chalk-primary}"
    rounded: "{rounded.lg}"
    padding: "34px 32px"
---

# Design System: The Sarz Academy (TSA)

## Overview

**Creative North Star: "The Studio Control Room"**

The Sarz Academy visual system treats online music education like stepping into a lit recording studio at night: a deep ink-black canvas recedes so studio photography, live lesson playback, mastery gates, and structured tracks take focus without decorative noise. Rather than abstract marketing slogans or pre-launch waitlist minimalism, the interface puts working academy machinery—the interactive TSA Learning Hub, track syllabus inspector, assignment lock progression, streak telemetry, and AI Music Tutor—front and center at MasterClass-level dark-mode craft.

Color carries clear semantic discipline instead of neon saturation. The Sarz Academy's binding terracotta leads primary actions, active progress, focus outlines, and selection cues, while deep indigo anchors the AI Music Tutor and specialist programme chrome, and crimson and plum distinguish studio intensives and earned badges. High-contrast crisp grotesque typography, hairline translucent dividers, and tonal slate layering keep dense curriculum and subscription details calm and scannable across desktop and mobile.

This system rejects generic white-card SaaS templates, flashy gradient marketing blobs, fabricated partner logo walls, and passive video-carousel layouts that hide how mastery and certification work.

**Key Characteristics:**
- Deep ink-black studio canvas (`#0B0E16`) layered with tight midnight-slate product containers (`#131622` and `#181C2B`).
- Binding TSA brand palette led by warm terracotta (`#B07565` accent / `#9A5A49` AA-compliant CTA fill), supported by deep indigo (`#2C335F`), crimson (`#932628`), and plum (`#95577D`).
- Single self-hosted variable grotesque (`Heebo`) with tight display tracking (`-0.024em` to `-0.025em`) and tabular numerals on timers, streaks, stats, and prices.
- Hairline translucent white rules (`rgba(255, 255, 255, 0.08)` and `0.11`) paired with reserved dark ambient shadows on focal interactive consoles.
- Product-forward dark UI photography with vignette legibility masks and unmistakable interactive affordances (`:hover`, `:focus-visible`, and reduced-motion compliance).

## Colors

A nocturnal ink-and-slate studio palette anchored by warm terracotta actions and punctuated selectively by indigo, crimson, and plum semantic accents.

### Primary
- **Terracotta Accent** (`#B07565`, `--brand-terracotta`): Signature TSA brand hue for active borders, video scrubber fills, lock/check icons, focus rings (`2px solid`), text carets, and subtle `0.38` alpha selection highlights.
- **Terracotta Action** (`#9A5A49`, `--brand-terracotta-btn`): Darkened accessible primary button and merch-pill fill pairing with pure white (`#FFFFFF`) labels at ~5.0:1 WCAG AA contrast.
- **Terracotta Action Hover** (`#864C3D`, `--brand-terracotta-btn-hover`): Pressed and hover state fill for primary terracotta buttons.
- **Terracotta Warm Tint** (`#E2A994`): High-contrast warm foreground tint for inline status badges (`Included`, completed gate icons, streak hit days, and enrollment status feedback) on dark slate surfaces.

### Secondary
- **Deep Indigo** (`#2C335F`, `--brand-indigo`): Intelligence and specialist-programme accent used on the TSA AI Music Tutor header banner (`linear-gradient(90deg, #2C335F 0%, #1F2547 100%)`), active currency toggle, mentor specialty selection, partner programme pills, custom scrollbars, and subtle atmospheric radial section washes (`rgba(44, 51, 95, 0.20)`–`0.22`).

### Tertiary
- **Crimson Red** (`#932628`, `--brand-crimson`): Used sparingly for intensive bootcamp tags, accredited studio partner pills, badge indicators, and a faint `0.12` alpha ambient wash in the live bootcamps band.
- **Plum Mauve** (`#95577D`, `--brand-plum`): Used sparingly for executive partner programme pills and earned assignment badge indicators.

### Neutral
- **Studio Ink** (`#0B0E16`, `--bg-ink`): Primary page canvas and dark document ground; footer recesses slightly deeper to `#090C13`.
- **Console Slate** (`#131622`, `--bg-surface`): Primary container fill for track rows, partner cards, workbench panels, bootcamp rows, and alumni quote blocks (`#141826` on the track inspector).
- **Elevated Slate** (`#181C2B`, `--bg-surface-2`): Nested surface fill for streak counters, XP boxes, and secondary interactive blocks.
- **Control Surface** (`#23283B`): Active pill surface for selected filter tabs and embedded AI tutor prompt bubbles.
- **Chalk Primary** (`#F6F7F7`, `--text-primary`): Primary display and body foreground color on dark ink, stepping to `#FFFFFF` on active labels, headings inside cards, and filled CTA text.
- **Silver Secondary** (`#A2A8B6`, `--text-secondary`): Section leads, card descriptions, and inactive tab labels (`>= 7.5:1` contrast on `#0B0E16`).
- **Ash Muted** (`#9399AB`, `--text-muted`): Metadata captions, footnotes, and locked/unearned status labels (`>= 6.3:1` contrast on `#0B0E16`).
- **Border Hairline** (`rgba(255, 255, 255, 0.08)`, `--border-hairline`): 1px section band dividers, nav separator, and resting card outlines.
- **Border Card** (`rgba(255, 255, 255, 0.11)`, `--border-card`): 1px structural border for focal panels (Track Inspector, Workbench panels, Pricing cards, Enrollment panel).

### Named Rules

**The Action-Contrast Split Rule.** Reserve raw Brand Terracotta (`#B07565`) for strokes, progress fills, focus rings, and icons on dark surfaces; always step filled white-text buttons and pills down to Terracotta Action (`#9A5A49`, hover `#864C3D`) and step small warm text labels up to Terracotta Warm Tint (`#E2A994`) so every foreground meets WCAG AA contrast. Audit test: no `#FFFFFF` text sits directly on `#B07565`.

**The Ambient Wash Discipline.** Introduce brand color behind page bands only as large radial gradients capped at `0.05`–`0.22` alpha fading to transparent over `#0B0E16`; never flood a full section with flat indigo, crimson, or terracotta.

**The Tonal Step Ladder.** Build container hierarchy through tight luminance steps—`#0B0E16` canvas -> `#131622` panel -> `#181C2B` nested module -> `#23283B` active control—separated by `1px` translucent white borders (`0.08`–`0.11` alpha) instead of opaque gray strokes.

## Typography

**Display, Body & UI Font:** Self-hosted variable `Heebo` (`font-weight: 100 900`, `fonts/heebo-latin.woff2` and `fonts/heebo-latin-ext.woff2`, `font-display: swap`) with fallback `system-ui, -apple-system, sans-serif`. `Heebo` delivers geometric crispness at bold display weights while staying clean and compact inside dense studio controls, module checklists, and pricing tables.

### Hierarchy
- **Display** (`700`, `46px` at 1344px desktop stage / `clamp(32px, 8.5vw, 44px)` mobile, line-height `1.09`, tracking `-0.024em`): Hero `h1` headline only, set in `#F6F7F7`.
- **Headline** (`700`, `clamp(28px, 3vw, 40px)`, line-height `1.14`, tracking `-0.025em`, `text-wrap: balance`): Band-level `h2` section titles across all six below-the-fold sections.
- **Metric** (`700`, `46px` pricing / `40px` heritage stats / `24px` streak & XP counters, line-height `1`–`1.1`, `font-variant-numeric: tabular-nums`): Annual plan prices, heritage numbers, and live gamification counters.
- **Title** (`700`, `20px`–`24px`, line-height `1.2`): Track Inspector title (`24px`), plan card titles (`22px`), and workbench/enrollment panel headers (`20px`).
- **Card Title** (`700`, `16px`–`18px`, line-height `1.25`): Track rows (`16.5px`), partner cards (`18px`), bootcamp rows (`16px`), and mentor steps (`16px`).
- **Lead** (`400`, `16.5px`, line-height `1.6`, max measure `64ch`): Section intro copy in `--text-secondary` (`#A2A8B6`) and hero subcopy (`16.6px`, line-height `1.5`).
- **Body** (`400`, `14px`–`14.5px`, line-height `1.5`–`1.55`): Card descriptions, plan feature items, AI chat bubbles, and form controls.
- **Label** (`500`–`600`, `13px`–`15px`, line-height `1.3`): Navigation links, filter tabs, buttons (`btn-lg` at `15px`, `btn-xs` at `13px`), module rows, and interactive slot chips.
- **Micro** (`500`–`600`, `11.5px`–`12.5px`, line-height `1.25`): Included tags, partner pills, track metadata, video timecodes (`tabular-nums`), and preview footnotes.

### Named Rules

**The Single-Grotesque Authority Rule.** Keep the entire surface inside one self-hosted variable face (`Heebo`); establish hierarchy strictly through weight jumps (`700` headings vs `400`/`500` body), tight negative display tracking (`-0.024em` to `-0.025em`), and luminance separation (`#F6F7F7` vs `#A2A8B6` vs `#9399AB`).

**The Tabular Studio Clock Rule.** Apply `font-variant-numeric: tabular-nums` to every live counter, video timecode, heritage stat, and currency-switchable price so numeric updates never shift adjacent layout geometry.

## Layout

Below the fold, content sits inside a centered container (`width: min(1120px, calc(100% - 48px))`) divided into six full-bleed horizontal bands (`96px` vertical padding on desktop, `64px` at `<= 960px`, separated by `1px solid var(--border-hairline)`). Section headers pair a left-aligned copy block (`max-width: 650px`) with optional right-aligned segmented filter controls (`margin-bottom: 40px`).

Above the fold on desktop (`> 960px`), `.hero-stage` uses a CSS container-query stage (`container-type: inline-size`, `aspect-ratio: 1344 / 756`, unit token `--u: calc(100cqi / 1344)`) to hold the top navigation bar, asymmetric left-column headline/CTAs/alumni proof, right-column interactive TSA Learning Hub, and bottom fold-peek track strip in locked proportion. At `<= 960px`, the stage collapses into a normal-flow vertical flex stack (`padding: 84px 20px 36px`, `gap: 18px`), swaps desktop nav links for a `40px` hamburger button and drawer, and groups the Learning Hub inside framed mobile shells.

**Observed Grid Proportions & Breakpoints:**
- Tracks Explorer: `1.15fr 0.85fr` (`28px` gap) pairing the 6-item selectable track list with the Track Inspector panel.
- Partner Programmes & Alumni Heritage: `0.92fr 1.08fr` (`48px` gap) balancing narrative copy against stacked cards or portrait spotlight.
- Interactive Platform Workbench: `1.05fr 0.95fr` (`22px` gap) with the full-width TSA AI Music Tutor spanning both columns (`grid-column: 1 / -1`).
- Live Bootcamps & Mentorship: `1.08fr 0.92fr` (`44px` gap).
- Subscription Pricing: symmetric `1fr 1fr` (`24px` gap) above a full-width inline enrollment form (`1fr 1fr auto`, `12px` gap).
- Breakpoints: `960px` collapses all multi-column grids to `1fr` and switches the hero to vertical stack; `560px` stacks workbench headers, wraps gate-step buttons, collapses the 2-column streak meter to `1fr`, and reduces track thumbnails from `88px x 76px` to `68px x 68px`.

## Elevation & Depth

This system uses tonal dark layering as its baseline and reserves deep ambient black shadows strictly for focal interactive consoles, selected states, and featured subscription offers. No hard offset shadows or light-mode card glows exist anywhere in the system.

**Shadow Vocabulary:**
- **Hero Console Shadow** (`0 20px 54px rgba(0, 0, 0, 0.45)`): Anchors the desktop TSA Learning Hub frame (`0 18px 40px rgba(0, 0, 0, 0.42)` on mobile) above the studio ink canvas.
- **Featured Plan Shadow** (`0 24px 56px rgba(0, 0, 0, 0.38)`): Lifts the highlighted `$70/yr + TSA Merch` subscription card over the standard tier.
- **Inspector Panel Shadow** (`0 22px 48px rgba(0, 0, 0, 0.35)`): Separates the interactive Track Inspector from the adjacent track selector list.
- **Selected Row Shadow** (`0 12px 32px rgba(0, 0, 0, 0.3)`): Pairs with a terracotta border when a learning track row is selected.
- **Active Playback Halo** (`0 0 0 6px rgba(176, 117, 101, 0.22)`): Soft terracotta ring around the video play button while lesson preview playback is active.

### Named Rules

**The Console Depth Rule.** Resting content cards stay flat with `1px` translucent borders (`--border-hairline`) over `#131622`; apply deep diffused shadows (`rgba(0, 0, 0, 0.30)`–`0.45`) only to primary focal panels, selected interactive rows, and the featured subscription card.

## Shapes

Corner radii follow a tight nested scale so inner controls sit cleanly inside outer containers:
- **Small (`8px`, `--radius-sm`):** Buttons, track thumbnails, mentor step icon tiles, slot chips, and social icon buttons (`7px` on compact tabs/xs buttons, `9px` on form inputs and module list rows).
- **Medium (`12px`, `--radius-md`):** Track selector items, partner programme cards, bootcamp rows, streak/XP tiles, AI chat bubbles, and mobile drawer.
- **Large (`16px`, `--radius-lg`):** Major panels—Track Inspector, Workbench panels, Mentorship panel, Alumni quote frame, Pricing cards, and Enrollment panel (`14px` on the desktop Learning Hub frame).
- **Pill (`999px`):** Status badges (`Included`, `External Partner Programme`, `Plan includes TSA Merch`), streak pill, AI quick-prompt chips, alumni roster chips, and video scrubber tracks.
- **Circle (`50%`):** Video play button, mastery-gate step icons (`30px`), alumni avatars (`30px`), and 10px semantic status dots.

Photography inside video posters and cards uses full-bleed `object-fit: cover` with clean clipping (`overflow: hidden`); the hero video frame adds a top-and-bottom linear vignette (`rgba(8, 10, 16, 0.72)` top, `0.88` bottom) so overlaid white titles and scrubber controls remain legible over studio lighting.

## Components

Every interactive component shares a restrained studio motion curve (`--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`), fast color/border transitions (`180ms ease`–`220ms ease`), a global terracotta keyboard focus ring (`2px solid #B07565`, `outline-offset: 2px`), and full `@media (prefers-reduced-motion: reduce)` collapse (`0.01ms` transition/animation duration, `scroll-behavior: auto`).

### Primary CTA Button (`.btn-terracotta`)
Direct, warm studio action trigger for subscribing, submitting assignments, and sending AI Tutor prompts.
- **Anatomy & Shape:** `8px` radius (`7px` for `.btn-xs`), borderless solid fill, inline-flex centered with `8px` icon gap.
- **Color Roles:** Background `#9A5A49` (`--brand-terracotta-btn`), foreground `#FFFFFF`, font weight `600`.
- **Padding:** `13px 22px` (`.btn-lg`, `15px` text) or `8px 14px` (`.btn-xs`, `13px` text).
- **States:** Hover darkens to `#864C3D`; active nudges `translateY(1px)`; focus-visible shows `2px solid #B07565` outline.

### Secondary Outline Button (`.btn-outline`)
Quiet dark hardware button for secondary exploration (`See $70/yr + Merch`, `Try Module Gate Demo`, `Reserve Seat`, `$35/yr` plan selector).
- **Anatomy & Shape:** `8px` radius (`7px` for `.btn-xs`), `1px solid rgba(255, 255, 255, 0.16)` border.
- **Color Roles:** Background `rgba(15, 19, 31, 0.85)`, foreground `#EEEFF2`, font weight `600`.
- **States:** Hover shifts border to `rgba(176, 117, 101, 0.65)` and background to `rgba(24, 29, 45, 0.92)`; focus-visible uses global terracotta outline.

### Segmented Filter Tabs & Currency Switcher (`.filter-tabs`, `.currency-switch`)
Recessed dark control trays for filtering tracks, bootcamp formats, and billing currency previews.
- **Anatomy & Shape:** Outer tray (`#131724`, `1px` border, `10px` radius, `4px` padding) containing `7px`-radius buttons (`8px 14px` or `7px 14px` padding).
- **States:** Resting text `#A2A8B6`; hover `#FFFFFF`; active tab fills with `#23283B` (track/bootcamp filters) or `#2C335F` (currency switcher) and `#FFFFFF` text.

### Track Selector Row & Track Inspector (`.track-item`, `.track-inspector`)
Master-detail curriculum browser connecting the six music career tracks to their sequential syllabus.
- **Anatomy & Shape:** Track row uses `88px 1fr` grid (`16px` padding, `12px` radius, `#131622` fill, `1px` hairline border) with an `88px x 76px` `8px`-radius studio photograph and an `Included` terracotta-tinted pill (`rgba(176, 117, 101, 0.16)` fill, `#E2A994` text). Inspector sits in a `28px`-padded `#141826` container (`16px` radius, `1px solid --border-card`, Inspector Panel Shadow) listing `5` course rows (`#1A1F31`, `9px` radius) and a terracotta-tinted Mastery Gate callout box.
- **States:** Row hover adds `rgba(176, 117, 101, 0.45)` border and `#171B2A` fill; `.is-selected` locks `#B07565` border, `#181D2D` fill, and Selected Row Shadow; switching tracks fades the module list briefly (`opacity: 0.45` over `220ms`).

### Mastery-Gate Step (`.gate-step`)
Signature sequential progression unit demonstrating that assignments unlock subsequent modules and Final Project certification.
- **Anatomy & Shape:** Horizontal flex row (`12px 14px` padding, `10px` radius, `#171B29` background, `1px solid rgba(255, 255, 255, 0.06)`) with a `30px` circular status icon, title/subtitle stack, and optional `.btn-xs` action.
- **States:** `.is-complete` shows `#E2A994` checkmark on `rgba(176, 117, 101, 0.18)`; `.is-active` highlights border with `rgba(176, 117, 101, 0.55)`, `#1D2131` fill, and `#B07565` active icon badge; `.is-locked` drops opacity to `0.72` with muted lock icon (`#808698`); newly unlocked steps trigger a `680ms` `unlockSweep` border/fill flash.

### Daily Streak Pill, Week Calendar & Skill Badges (`.r-hub-streak-pill`, `.day-pill`, `.skill-badge`)
Tactile habit telemetry tying daily studio practice to XP and earned credentials.
- **Anatomy & Shape:** Streak pill uses `#2C211E` fill, `rgba(176, 117, 101, 0.38)` border, `#DCA285` label, and warm flame icon (`#E68A4C`). Seven-day bars use `9px` rounded tiles (`#171B29`) with `10px` status dots turning `#B07565` on `.is-hit`. Skill badges pair a `10px` brand-coded dot with a `9px`-radius `#161A27` chip that brightens border and text (`#ECEEF4`) when `.is-earned`.

### TSA AI Music Tutor Console (`.wb-ai`)
Dedicated study companion anchored by TSA Deep Indigo so AI assistance reads distinctly from terracotta conversion actions.
- **Anatomy & Shape:** `16px`-radius `#131622` panel topped by a `20px 26px` Deep Indigo gradient banner (`#2C335F` to `#1F2547`), scrollable chat log (`max-height: 260px`) with bot bubbles (`#1B2032`, left-aligned) and user bubbles (`rgba(176, 117, 101, 0.22)` fill, `rgba(176, 117, 101, 0.42)` border, right-aligned), pill-shaped `.prompt-chip` suggestions (`#181D2D`), and a bottom input bar.

### Inputs & Select Controls (`.ai-chat-form input`, `.enroll-form input`, `.enroll-form select`)
Recessed dark fields that sit darker than their parent panel for unmistakable editability.
- **Anatomy & Shape:** `9px` radius, `12px 14px`–`15px` padding, `#0F131F` or `#0D101B` fill, `1px solid rgba(255, 255, 255, 0.13)`–`0.14`, `#FFFFFF` text, muted placeholder (`#787F92`), and terracotta text caret.

### Subscription Plan Cards (`.plan-card`, `.plan-card.is-featured`)
Two-tier annual membership comparison (`$35/yr` vs `$70/yr + TSA Merch`) designed for zero-ambiguity value scanning.
- **Anatomy & Shape:** `34px 32px` padding, `16px` radius, `1px solid --border-card`, `rgba(19, 22, 34, 0.92)` fill, `46px` tabular price readout, hairline-separated checklist with `#B07565` checkmarks, and full-width bottom CTA.
- **Featured State:** `.is-featured` upgrades border to `rgba(176, 117, 101, 0.7)`, shifts background to a slate-indigo vertical gradient (`rgba(31, 36, 58, 0.92)` to `rgba(19, 22, 34, 0.96)`), adds Featured Plan Shadow, and carries a solid `#9A5A49` `Plan includes TSA Merch` pill.

### Navigation Bar & Mobile Drawer (`.r-nav-links`, `.mobile-menu-btn`, `.mobile-drawer`)
Minimal single-row top bar anchored by the stacked `THE SARZ ACADEMY` wordmark plate, six centered section links (`#9399A8`, hover `#FFFFFF`), and one right-aligned primary terracotta CTA above a `1px` hairline rule. Below `960px`, links collapse into a `40px x 40px` `#141826` menu toggle and a `12px`-radius `#141826` drawer.

## Do's and Don'ts

### Do:
- **Do** build every surface on `#0B0E16` ink with `#131622` and `#181C2B` slate containers and `1px` translucent white hairlines (`rgba(255, 255, 255, 0.08)`–`0.11`).
- **Do** use `#9A5A49` (hover `#864C3D`) for filled primary buttons with `#FFFFFF` labels, and reserve `#B07565` for borders, icons, scrubber fills, carets, and `2px` `:focus-visible` outlines.
- **Do** keep `Heebo` as the sole UI and display typeface, pairing tight negative tracking (`-0.024em` to `-0.025em`) on bold headings with `font-variant-numeric: tabular-nums` on timers, streaks, stats, and prices.
- **Do** pair interactive platform previews (illustrative partner courses, bootcamp schedules, AI Tutor demo, enrollment checkout) with explicit preview cues so visitors never confuse demo interactivity with live account telemetry.
- **Do** maintain a top-and-bottom dark vignette gradient over studio video/photo surfaces whenever white typography or playback controls sit on top.
- **Do** respect `@media (prefers-reduced-motion: reduce)` by collapsing all transition and keyframe durations to `0.01ms` and switching smooth scrolling to `auto`.

### Don't:
- **Don't** place `#FFFFFF` text directly on raw `#B07565` buttons or pills—it falls below WCAG AA contrast for normal text.
- **Don't** introduce light-mode white cards, hard offset shadows, neon gradients, or unverified third-party partner logos onto TSA surfaces.
- **Don't** add decorative uppercase kickers/eyebrows above section `h2` headings or replicate the hero console's decorative window dots on general content cards.
- **Don't** invent additional brand hues outside the binding TSA palette (`#0B0E16`, `#B07565`/`#9A5A49`, `#2C335F`, `#932628`, `#95577D`) or introduce secondary display fonts.
- **Don't** hide subscription pricing behind waitlist gates or obscure the `$35/yr` and `$70/yr + TSA Merch` annual membership options.
