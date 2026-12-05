---
name: Clinical Precision
colors:
  surface: '#fff8f7'
  surface-dim: '#f0d4d0'
  surface-bright: '#fff8f7'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fff0ef'
  surface-container: '#ffe9e6'
  surface-container-high: '#ffe2de'
  surface-container-highest: '#f9dcd9'
  on-surface: '#271816'
  on-surface-variant: '#5b403d'
  inverse-surface: '#3e2c2a'
  inverse-on-surface: '#ffedea'
  outline: '#8f706c'
  outline-variant: '#e4beba'
  surface-tint: '#b91d20'
  primary: '#a20513'
  on-primary: '#ffffff'
  primary-container: '#c62828'
  on-primary-container: '#ffe0dd'
  inverse-primary: '#ffb4ac'
  secondary: '#b3272a'
  on-secondary: '#ffffff'
  secondary-container: '#fc5d59'
  on-secondary-container: '#600009'
  tertiary: '#00557a'
  on-tertiary: '#ffffff'
  tertiary-container: '#006e9d'
  on-tertiary-container: '#d1eaff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad6'
  primary-fixed-dim: '#ffb4ac'
  on-primary-fixed: '#410003'
  on-primary-fixed-variant: '#93000e'
  secondary-fixed: '#ffdad7'
  secondary-fixed-dim: '#ffb3ae'
  on-secondary-fixed: '#410004'
  on-secondary-fixed-variant: '#910816'
  tertiary-fixed: '#c8e6ff'
  tertiary-fixed-dim: '#88ceff'
  on-tertiary-fixed: '#001e2f'
  on-tertiary-fixed-variant: '#004c6e'
  background: '#fff8f7'
  on-background: '#271816'
  surface-variant: '#f9dcd9'
typography:
  headline-xl:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-bold:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  container-margin: 20px
  gutter: 16px
---

## Brand & Style

The brand personality is authoritative yet accessible, designed to evoke trust, urgency, and clinical excellence. This design system focuses on a **Modern Corporate** aesthetic with heavy leanings toward **Minimalism**. By utilizing a high-contrast red palette against expansive white space, the UI directs attention to critical healthcare data and member management tasks without cognitive overload. 

The target audience consists of healthcare administrators and club members who require a mobile-first experience that feels as reliable as a medical instrument. The emotional response should be one of "calm efficiency"—where professional medical standards meet modern digital convenience.

## Colors

The palette is rooted in medical semiotics. The **Primary Deep Red** is used for core branding, primary actions, and critical status indicators to signify importance and professional urgency. The **Secondary Soft Red** serves as a hover state or a supportive highlight for less critical interactive elements.

A "Paper & Ink" philosophy is applied to the neutrals: **White** serves as the primary canvas to ensure a sterile and clean environment, while **Light Gray** provides subtle containment for cards and sections. **Dark Gray** is used for all primary legibility to avoid the harshness of pure black while maintaining high accessibility standards.

## Typography

This design system utilizes **Inter** for its systematic, utilitarian nature. The typeface's tall x-height and neutral character provide the clarity required for medical documentation and data-heavy interfaces. 

Hierarchy is established through weight and scale rather than decorative shifts. Headlines use tighter letter-spacing and bolder weights to anchor pages, while body text maintains generous line-heights to ensure readability during high-stress usage. Labels use uppercase styling and increased tracking for metadata and secondary navigation elements.

## Layout & Spacing

The layout follows a **Fluid Grid** model optimized for mobile-first consumption. A 4px baseline grid ensures vertical rhythm across all components. For mobile screens, use a 4-column grid with 20px side margins; for larger viewports, transition to a 12-column centered layout.

Spacing is used to group related medical data. Use `md` (16px) for internal card padding and `lg` (24px) to separate distinct functional blocks. This generous use of negative space reinforces the "Minimalist" brand pillar and prevents the "clinical" look from feeling cluttered.

## Elevation & Depth

Visual hierarchy is conveyed through **Ambient Shadows** and **Tonal Layers**. This design system avoids heavy gradients, favoring flat surfaces that appear to float slightly above the background.

- **Level 0 (Background):** Solid White (#FFFFFF).
- **Level 1 (Subtle Containment):** Accent Light Gray (#F5F5F5) used for grouping background sections.
- **Level 2 (Interactive Cards):** White surfaces with a soft, diffused shadow (Offset: 0 4px, Blur: 12px, Color: rgba(33, 33, 33, 0.05)).
- **Level 3 (Modals/Overlays):** White surfaces with a more pronounced shadow (Offset: 0 8px, Blur: 24px, Color: rgba(33, 33, 33, 0.1)).

Borders are used sparingly, primarily as low-contrast separators (#EEEEEE) within list items to maintain a clean aesthetic.

## Shapes

The shape language is defined by a consistent **Rounded** approach, utilizing a 12px to 16px corner radius. This softening of the UI counteracts the "sharp" and "cold" associations of traditional medical software, making the "Club" aspect of the app feel more welcoming and modern.

- **Buttons & Small Components:** 12px radius.
- **Cards & Modals:** 16px radius.
- **Search Inputs:** Fully rounded (pill-shaped) to distinguish them from data-entry fields.

## Components

### Buttons
Primary buttons use the Deep Red (#C62828) background with White text and a 12px radius. Secondary buttons use the Light Gray (#F5F5F5) background with Dark Gray text. High-emphasis actions should include a Material Icon to the left of the text.

### Cards
Cards are the primary container for member info and medical records. They must feature a 16px corner radius, Level 2 elevation, and 16px internal padding. Card headers should use `headline-md` with a 1px bottom border separator.

### Input Fields
Inputs are outlined with a 1px border (#E0E0E0) and a 12px radius. When focused, the border transitions to Deep Red. Use `label-sm` for persistent floating labels to ensure the user never loses context.

### Chips & Badges
Used for status indicators (e.g., "Active Member," "Pending Lab"). Use a 10% opacity fill of the status color (Success/Warning/Primary) with bold text in the 100% color weight.

### Lists
Mobile lists should utilize a "Full-Width" style with 16px horizontal padding and subtle dividers. Each list item should have a minimum tap target height of 56px to ensure ease of use on mobile devices.

### Suggested Components
- **Health Progress Bars:** Utilizing the Soft Red (#EF5350) to show completion or health metrics.
- **Quick-Action FAB:** A floating action button in Deep Red for "Add New Record" or "Emergency Contact."