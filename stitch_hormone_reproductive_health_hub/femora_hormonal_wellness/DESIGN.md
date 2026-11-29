---
name: Femora Hormonal Wellness
colors:
  surface: '#fbf9f9'
  surface-dim: '#dbdada'
  surface-bright: '#fbf9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3f3'
  surface-container: '#efeded'
  surface-container-high: '#e9e8e8'
  surface-container-highest: '#e4e2e2'
  on-surface: '#1b1c1c'
  on-surface-variant: '#564146'
  inverse-surface: '#303031'
  inverse-on-surface: '#f2f0f0'
  outline: '#897176'
  outline-variant: '#dcbfc5'
  surface-tint: '#a8315d'
  primary: '#7c093d'
  on-primary: '#ffffff'
  primary-container: '#9c2754'
  on-primary-container: '#ffb7c9'
  inverse-primary: '#ffb1c5'
  secondary: '#aa2f59'
  on-secondary: '#ffffff'
  secondary-container: '#ff719b'
  on-secondary-container: '#720033'
  tertiary: '#004743'
  on-tertiary: '#ffffff'
  tertiary-container: '#1d5f5a'
  on-tertiary-container: '#98d6d0'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffd9e1'
  primary-fixed-dim: '#ffb1c5'
  on-primary-fixed: '#3f001b'
  on-primary-fixed-variant: '#881645'
  secondary-fixed: '#ffd9e0'
  secondary-fixed-dim: '#ffb1c3'
  on-secondary-fixed: '#3f0019'
  on-secondary-fixed-variant: '#8a1342'
  tertiary-fixed: '#afeee8'
  tertiary-fixed-dim: '#94d2cc'
  on-tertiary-fixed: '#00201e'
  on-tertiary-fixed-variant: '#03504c'
  background: '#fbf9f9'
  on-background: '#1b1c1c'
  surface-variant: '#e4e2e2'
typography:
  headline-xl:
    fontFamily: Inter
    fontSize: 40px
    fontWeight: '600'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-xl-mobile:
    fontFamily: Inter
    fontSize: 30px
    fontWeight: '600'
    lineHeight: 38px
    letterSpacing: -0.015em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.015em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: -0.005em
  title-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 22px
  body-lg:
    fontFamily: Inter
    fontSize: 17px
    fontWeight: '400'
    lineHeight: 26px
  body-md:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 22px
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.04em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.25rem
  gutter-mobile: 0.75rem
  margin: 2rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system establishes an empathetic, clinically credible, and elevated digital experience dedicated to women's hormonal health and reproductive wellness. It shifts women's health away from clinical sterility and neon tech conventions, moving into an editorial, restorative aesthetic centered on biological dignity, cyclical rhythm, and clarity.

The visual style combines modern softness with structured clinical utility:
- **Warm Restorative Minimalism:** Expansive, breathing compositions with gentle surface transitions rather than aggressive structural lines.
- **Organic Depth:** Muted tonal layering reminiscent of soft botanical parchment and rose quartz, creating a safe, calm environment for logging symptoms, reading biomarker analyses, and tracking wellness cycles.
- **Dignified Modernity:** Typography and spacing deliver absolute legibility without institutional coldness.

## Colors

The palette balances visceral berry tones with stabilizing mineral neutrals and biological accents:

- **Primary (`#9C2754` - Deep Berry) & Secondary (`#B83A64` - Warm Berry):** The expressive lifeblood of the interface. Used for key call-to-actions, cycle phase highlights, primary milestones, and emphasized metrics.
- **Deep Plum Accent (`#4A152E`):** Serves as high-contrast display text, authoritative headers, and deep anchoring elements.
- **Tertiary (`#3E7C77` - Muted Sage/Teal):** A restorative, balancing counterbalance used for health benchmarks, positive clinical feedback, ovulation windows, and therapeutic notes.
- **Soft Mauve / Lavender (`#F5EEF4`):** Mid-tone surface tint for cards, input backgrounds, and grouped wellness logs.
- **Neutral Canvas (`#FAF8F8` - Warm Off-White):** A soft, eye-resting foundation that eliminates sterile digital glare.
- **Slate Support (`#5C6470` / `#23272E`):** Refined slate neutrals for secondary body copy and structured data tables.

## Typography

The type system relies on `Inter` across all structural roles, utilizing optical sizing and weight orchestration to maintain human warmth alongside clinical clarity.

- **Headlines:** Set with tight tracking (-0.01em to -0.02em) and medium-bold weights to anchor symptom dashboards and daily phase journals with authority.
- **Body:** Generous line heights (1.5x - 1.6x) ensure effortless reading during high-cognitive-load situations (e.g., hormone level breakdowns, medical history intake).
- **Labels & Metadata:** Displayed in medium-weight uppercase or sentence case with slight positive tracking (+0.02em to +0.04em) to deliver precise legibility on compact data pills and tracking toggles.

## Layout & Spacing

Layouts follow a fluid, responsive structure designed to comfort the user through generous breathing room:

- **Grid Systems:** A 12-column grid is used for desktop (max width 1280px) with 1.25rem gutters. A 4-column layout is used on mobile with 0.75rem gutters and 1rem canvas margins.
- **Rhythm & Proportions:** Vertical flow adheres to multiples of 8px. Spacing between related symptom trackers uses `space-sm` or `space-md`, while macro wellness sections and phase cards rely on `space-lg` and `space-xl` to prevent clutter.
- **Adaptive Breakpoints:**
  - **Mobile (< 640px):** Single-column stacked layouts, bottom-docked navigation, and continuous vertical scroll for symptom dials.
  - **Tablet (640px - 1024px):** 8-column layout, two-column split cards for cycle trends vs. daily logs.
  - **Desktop (> 1024px):** 12-column layout with fixed-width contextual insight panels and wide temporal graphs.

## Elevation & Depth

Visual hierarchy avoids heavy drop shadows and harsh drop borders, employing tonal stacking and diffused ambient light:

- **Surface Tiers:**
  - **Base Canvas:** Warm off-white (`#FAF8F8`).
  - **Level 1 (Resting Cards):** Pure white (`#FFFFFF`) or pale lavender/mauve (`#F5EEF4`) with a soft perimeter stroke (`rgba(156, 39, 84, 0.08)`).
  - **Level 2 (Interactive Floating Surfaces / Menus):** Pure white with dual diffused diffusion: `0 4px 20px -2px rgba(74, 21, 46, 0.06), 0 2px 6px -1px rgba(74, 21, 46, 0.03)`.
  - **Level 3 (Modals & Bottom Sheets):** `0 16px 40px -8px rgba(74, 21, 46, 0.12)`.
- **Hormone Phase Overlays:** Soft, translucent gradients blending from `#B83A64` (12% opacity) into `#FAF8F8` (0% opacity) give cyclical charts an ambient, living glow.

## Shapes

The interface embraces organic curvature without sacrificing space efficiency:

- **Standard Containers:** Interactive elements like cards, modal containers, and data blocks use `0.5rem` (`roundedness: 2`), expanding to `1rem` on desktop cards (`rounded-lg`) and `1.5rem` for highlighted wellness hero banners (`rounded-xl`).
- **Pill Elements:** Category badges, cycle phase chips, and symptom tracker pills adopt continuous full-radius pill styling to echo organic biological shapes.

## Components

### Buttons
- **Primary:** Background in `#9C2754` with white text. On hover, transitions to `#B83A64`. Padding: `0.75rem 1.5rem`. Border radius: `0.5rem` (or fully pill-shaped for quick mobile entry).
- **Secondary:** Surface tint in `#F5EEF4` with `#9C2754` text and an ultra-subtle border `rgba(156, 39, 84, 0.15)`.
- **Tertiary / Clinical:** Background in transparent wash with `#3E7C77` text and underline hover for protocol citations and doctor notes.

### Cards
- Constructed with `#FFFFFF` or `#F5EEF4` bases, 1rem to 1.5rem padding, and soft 1px border `rgba(156, 39, 84, 0.08)`. Never use harsh black borders. Content groups (e.g., Follicular Phase, Estrogen levels) feature distinct top-edge accents in berry or sage.

### Chips & Symptom Tags
- Interactive filters and symptom indicators (e.g., "Mood: Grounded", "Cramping: Mild").
- Unselected: `#FFFFFF` fill, 1px border `rgba(92, 100, 112, 0.2)`, text in `#5C6470`.
- Selected: `#9C2754` fill with `#FFFFFF` text, or subtle `#F5EEF4` fill with `#9C2754` text and an active border.

### Form Inputs & Checkboxes
- **Inputs:** Crisp `#FFFFFF` field with a recessed `#FAF8F8` state on idle. Focus state reveals a 1.5px ring in `#9C2754` with a 3px soft outer ring in `rgba(184, 58, 100, 0.15)`.
- **Checkboxes & Radios:** Curved check targets (`rounded: 0.25rem` for checks, circular for radios). Filled with `#9C2754` when checked; inner check glyph rendered in clean white.

### Specialized Wellness Components
- **Cycle Phase Wheel:** Circular, multi-ring chart utilizing `#9C2754` (Menstrual), `#B83A64` (Follicular), `#3E7C77` (Ovulatory), and `#F5EEF4` (Luteal) with clean central status typography.
- **Biomarker Metric Pill:** A dual-sided metric container featuring numerical values alongside qualitative wellness indicators with sage teal or berry status pips.