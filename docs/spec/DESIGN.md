---
name: Quietude & Craft
colors:
  surface: '#fbf9f4'
  surface-dim: '#dbdad5'
  surface-bright: '#fbf9f4'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3ee'
  surface-container: '#f0eee9'
  surface-container-high: '#eae8e3'
  surface-container-highest: '#e4e2dd'
  on-surface: '#1b1c19'
  on-surface-variant: '#41484a'
  inverse-surface: '#30312e'
  inverse-on-surface: '#f2f1ec'
  outline: '#72787b'
  outline-variant: '#c1c7ca'
  surface-tint: '#44636d'
  primary: '#44636d'
  on-primary: '#ffffff'
  primary-container: '#7b9ba6'
  on-primary-container: '#11333c'
  inverse-primary: '#abccd7'
  secondary: '#83523e'
  on-secondary: '#ffffff'
  secondary-container: '#febda4'
  on-secondary-container: '#7a4a37'
  tertiary: '#5b6241'
  on-tertiary: '#ffffff'
  tertiary-container: '#939a75'
  on-tertiary-container: '#2b3115'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#c7e8f4'
  primary-fixed-dim: '#abccd7'
  on-primary-fixed: '#001f27'
  on-primary-fixed-variant: '#2c4b55'
  secondary-fixed: '#ffdbce'
  secondary-fixed-dim: '#f8b89f'
  on-secondary-fixed: '#331104'
  on-secondary-fixed-variant: '#683b29'
  tertiary-fixed: '#dfe6bd'
  tertiary-fixed-dim: '#c3caa3'
  on-tertiary-fixed: '#181e05'
  on-tertiary-fixed-variant: '#434a2b'
  background: '#fbf9f4'
  on-background: '#1b1c19'
  surface-variant: '#e4e2dd'
typography:
  display-lg:
    fontFamily: Literata
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Literata
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Literata
    fontSize: 28px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Literata
    fontSize: 24px
    fontWeight: '500'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Source Sans Three
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Source Sans Three
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-md:
    fontFamily: Source Sans Three
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.2'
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
  container-max: 800px
  gutter: 24px
  margin-mobile: 20px
  stack-lg: 48px
  stack-xl: 80px
---

## Brand & Style

The design system is rooted in the concept of "The Digital Sanctuary." It rejects the frantic pace of modern interfaces in favor of a breathable, stable, and emotionally safe environment designed for deep reflection. The aesthetic merges **Tactile Minimalism** with **Organic warmth**, aiming to evoke the physical sensation of high-quality stationery and the rhythmic calm of natural landscapes.

The UI should feel like an "exhale"—using generous whitespace to reduce cognitive load and a structured, grounded layout to provide a sense of stability. It avoids the "dashboard" look entirely, opting for singular, focused views that treat every interaction as a moment of mindfulness. The ultimate goal is to facilitate a transition from digital thought to physical artifact (print) without friction or overstimulation.

## Colors

The palette is divided into two atmospheric poles that work in harmony to create a grounded, serene experience.

- **Serenity Water (Primary):** A collection of muted blues and soft grays (#7B9BA6) used for primary actions and calming backgrounds. It represents clarity and fluid thought.
- **Grounded Earth (Secondary & Tertiary):** Terracotta (#C58B74) and Moss Green (#7D8461) are used for accents and emotional "anchors." These colors should be used to highlight growth, stability, and completion.
- **Paper Neutrals:** The background is never pure white. It uses a soft, warm cream (#F9F7F2) to mimic the texture of archival paper, reducing eye strain and increasing the tactile feel of the interface.
- **Ink:** Typography should use a deep, desaturated charcoal rather than black to maintain a soft contrast that remains highly legible for printing.

## Typography

Typography is the primary vehicle for the "wisdom and stability" of the design system. 

- **Literata (Serif):** Used for all headings and reflective prompts. Its bookish, scholarly nature provides an authoritative yet warm voice. It should be typeset with generous leading to let the words "breathe."
- **Source Sans Three (Sans-Serif):** Used for functional UI elements, instructions, and labels. It is chosen for its exceptional legibility and neutral, humble character, ensuring it does not compete with the user's personal reflections.
- **Print Optimization:** All typography is selected to ensure that when converted to a physical print, the stroke weights remain clear and the ink usage is efficient.

## Layout & Spacing

The layout philosophy is **Centered & Focused**. Most content resides in a single-column, fixed-width container (max 800px) to prevent the user's eyes from wandering and to mimic the width of a physical page.

- **Generous Margins:** Vertical spacing between sections (stack-lg/xl) is intentionally large to create "mental pauses" during the reflection process.
- **Fixed Grid:** A simple 12-column grid is used for internal card layouts, but the primary container remains centered on the screen.
- **Responsive Reflow:** On mobile, margins tighten but the emphasis on vertical whitespace remains. Elements never feel "cramped"; if space is limited, the design system favors longer scrolling over density.

## Elevation & Depth

This design system avoids heavy shadows and floating elements that feel "digital." Depth is created through **Tonal Layering** and **Subtle Ambient Shadows**.

- **Tonal Layers:** Surfaces are distinguished by slight shifts in hue (e.g., a slightly warmer cream for a card sitting on a neutral cream background) rather than heavy drop shadows.
- **Paper-Press Shadows:** Where shadows are necessary (such as on an active reflection card), they should be extremely diffused, low-opacity, and tinted with the primary color (#7B9BA6) to feel like a soft shadow on a page rather than a light-source shadow on a screen.
- **Flattened State:** For the print preview mode, all elevation is removed to provide a 1:1 visual representation of the final tactile product.

## Shapes

The shape language is organic and soft. High-precision sharp corners are avoided to minimize visual "tension."

- **Corner Radius:** A standard 0.5rem (8px) radius is used for cards and buttons. Larger containers, such as reflection prompts or modal surfaces, use 1.5rem (24px) to emphasize the "gentle" nature of the container.
- **Interactive Elements:** Buttons and inputs follow the same rounded logic, ensuring a consistent tactile language across the entire journey.

## Components

- **Reflection Cards:** These are the heart of the system. They use a slightly elevated tonal background, generous internal padding (32px+), and a serif heading to invite the user into a safe space for writing.
- **Ink-Efficient Buttons:** Primary buttons use a solid fill of the Primary color, while secondary buttons use a thin (1px) border with a transparent center. This preserves the "lightness" of the UI.
- **Quiet Inputs:** Text input fields do not use heavy borders. They use a soft bottom-border or a subtle tonal background to feel like lines on a notepad.
- **The "Print Rail":** A dedicated, persistent but unobtrusive component that shows the user how their reflection is mapping to a physical page, using a miniature "paper" metaphor.
- **Progress Markers:** Instead of "loading bars," use "growth markers"—organic, moss-green shapes that expand softly, avoiding the stress of a ticking timer or a technical percentage.