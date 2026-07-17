---
name: Lumina Portfolio System
colors:
  surface: '#10131a'
  surface-dim: '#10131a'
  surface-bright: '#363941'
  surface-container-lowest: '#0b0e15'
  surface-container-low: '#191b23'
  surface-container: '#1d2027'
  surface-container-high: '#272a31'
  surface-container-highest: '#32353c'
  on-surface: '#e1e2ec'
  on-surface-variant: '#c2c6d6'
  inverse-surface: '#e1e2ec'
  inverse-on-surface: '#2e3038'
  outline: '#8c909f'
  outline-variant: '#424754'
  surface-tint: '#adc6ff'
  primary: '#adc6ff'
  on-primary: '#002e6a'
  primary-container: '#4d8eff'
  on-primary-container: '#00285d'
  inverse-primary: '#005ac2'
  secondary: '#c6c6c7'
  on-secondary: '#2f3131'
  secondary-container: '#454747'
  on-secondary-container: '#b4b5b5'
  tertiary: '#ffb786'
  on-tertiary: '#502400'
  tertiary-container: '#df7412'
  on-tertiary-container: '#461f00'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#d8e2ff'
  primary-fixed-dim: '#adc6ff'
  on-primary-fixed: '#001a42'
  on-primary-fixed-variant: '#004395'
  secondary-fixed: '#e2e2e2'
  secondary-fixed-dim: '#c6c6c7'
  on-secondary-fixed: '#1a1c1c'
  on-secondary-fixed-variant: '#454747'
  tertiary-fixed: '#ffdcc6'
  tertiary-fixed-dim: '#ffb786'
  on-tertiary-fixed: '#311400'
  on-tertiary-fixed-variant: '#723600'
  background: '#10131a'
  on-background: '#e1e2ec'
  surface-variant: '#32353c'
typography:
  display-xl:
    fontFamily: Inter
    fontSize: 72px
    fontWeight: '700'
    lineHeight: 80px
    letterSpacing: -0.04em
  display-xl-mobile:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 52px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 80px
  gutter: 24px
  margin-mobile: 20px
  max-width: 1200px
---

## Brand & Style

The brand personality of this design system is authoritative, sophisticated, and technologically advanced. It is tailored for high-end creative professionals and developers who require a digital presence that feels both premium and high-fidelity. The design system prioritizes content through a "dark-mode first" philosophy, ensuring that work samples—whether photography, code, or design—pop against a deep, structural background.

The aesthetic blends **Minimalism** with **Modern Corporate** sensibilities. It utilizes heavy whitespace (or "darkspace") to prevent visual clutter, while employing subtle high-fidelity effects like low-opacity borders and precise accent hits to guide the user's eye. The goal is to evoke a sense of calm, precision, and elite craftsmanship.

## Colors

The palette is rooted in a "Void and Neon" concept. The foundation is built on deep charcoals and blacks to provide maximum contrast for information.

- **Primary (#3b82f6):** An electric, vibrant blue used sparingly for interactive triggers and brand indicators. It should feel like a light source in a dark environment.
- **Surface (#171717):** Used for cards, navigation bars, and secondary containers to create subtle depth against the true black background.
- **Text:** High-contrast white (#ffffff) is reserved for primary headings and body text, while muted grays (#a3a3a3) are used for metadata and labels to maintain a clear visual hierarchy.

## Typography

This design system utilizes **Inter** exclusively to achieve a systematic, utilitarian aesthetic that remains highly readable at all scales. 

Headlines use tight letter-spacing and bold weights to feel impactful and structural. The scale is dramatic, moving from massive display type for hero sections to highly legible, well-spaced body copy for case studies. Labels use slightly increased tracking and medium weights to ensure clarity on dark backgrounds where light text can sometimes "bleed."

## Layout & Spacing

The layout follows a **Fixed Grid** philosophy for desktop to maintain a premium, editorial feel, transitioning to a fluid model for mobile.

- **Desktop:** A 12-column grid with a max-width of 1200px. Gutters are kept wide (24px) to emphasize the minimalist aesthetic.
- **Mobile:** A 4-column fluid grid with 20px side margins. 
- **Spacing Rhythm:** An 8px linear scale is used for all internal component spacing, ensuring a mathematically consistent vertical rhythm. Large "xl" spacing (80px+) is encouraged between major sections to allow the design to breathe.

## Elevation & Depth

Depth is achieved through **Tonal Layers** and **Low-contrast outlines** rather than heavy shadows. 

1. **Base Level:** `#0a0a0a` (Background)
2. **Elevated Level:** `#171717` (Cards, Modals)
3. **Stroke Detail:** All elevated elements must have a 1px solid border of `#262626`. This creates a crisp, architectural definition that avoids the "muddy" look typical of dark UI.

For interactions, a subtle "glow" can be applied using a primary-tinted drop shadow with 0% spread and high blur (e.g., `0px 4px 20px rgba(59, 130, 246, 0.15)`), suggesting the element is backlit.

## Shapes

The shape language is modern and "friendly-tech." This design system uses the **Rounded** setting (0.5rem base) but scales aggressively for larger containers to create a distinct, high-fidelity look.

- **Standard Elements (Inputs, Small Buttons):** 8px (0.5rem)
- **Large Elements (Cards, Featured Hero Images):** 24px (1.5rem)
- **Interactive Pill Components:** 100px (Full round)

## Components

### Buttons
- **Primary:** Solid `#3b82f6` fill with white text. No border. On hover, increase brightness slightly.
- **Secondary:** Transparent fill with a 1px border of `#262626`. On hover, background becomes `#171717`.

### Cards
Cards are the primary content vehicle. They feature the `#171717` surface color, 24px rounded corners, and a 1px `#262626` border. Hover states should involve a slight border-color shift to `#3b82f6` or a subtle scale-up (1.02x).

### Inputs
Fields use the `#0a0a0a` background to "recede" into the UI, defined by the standard 1px `#262626` border. On focus, the border transitions to the primary electric blue.

### Chips/Tags
Small, pill-shaped indicators using a subtle `#171717` background and `#a3a3a3` text. Used for skill sets or categories.

### Lists
Clean, border-bottom separated items. Use `label-md` for headers and `body-md` for list content, ensuring generous 16px padding between rows.