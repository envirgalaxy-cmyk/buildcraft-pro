# Design Brief

## Direction

Refined Contemporary — premium construction brand exuding quiet confidence, sophistication, and timeless quality through architectural precision and deliberate simplicity.

## Tone

Clean minimalism with structural warmth. Intentional, spacious, unhurried. Not cold—warm and approachable but undeniably premium. Authority without arrogance.

## Differentiation

Asymmetric grid-breaking layouts with staggered project cards and dramatic negative space create visual momentum while maintaining premium restraint. Image-driven compositions with careful typography overlay.

## Color Palette

| Token              | OKLCH          | Role                          |
| ------------------ | -------------- | ----------------------------- |
| background         | 0.975 0.008 75 | Warm cream base (premium)     |
| foreground         | 0.15 0.02 50   | Deep charcoal text (authority)|
| card               | 0.99 0.005 75  | Content card base             |
| primary            | 0.22 0.01 0    | Deep charcoal (primary action)|
| accent             | 0.5 0.12 30    | Warm terracotta (energy, CTA)|
| muted              | 0.92 0.015 75  | Soft sand neutral             |
| secondary          | 0.92 0.015 75  | Light background sections     |
| destructive        | 0.55 0.22 25   | Red (errors, caution)         |

## Typography

- Display: Space Grotesk — bold, geometric, authoritative (headlines, hero text). All-caps labels. Tracks tight.
- Body: General Sans — clean, readable, refined (body copy, UI labels). Text-base default. Warm grey tones.
- Scale: hero `text-6xl md:text-7xl font-bold tracking-natural`, section heads `text-3xl md:text-4xl font-bold tracking-natural`, labels `text-xs font-semibold uppercase tracking-widest`, body `text-base leading-relaxed text-foreground/85`

## Elevation & Depth

Surface hierarchy through background color shifts (cream > off-white > sand) and minimal shadows (subtle 4-8px cards only). No gradients. Single-layer depth via border-bottom on headers and border-top on footers.

## Structural Zones

| Zone    | Background           | Border         | Notes                                    |
| ------- | -------------------- | -------------- | ---------------------------------------- |
| Header  | bg-background        | border-b       | Sticky, minimal border, sand tone       |
| Hero    | bg-background        | —              | Full-width image right, text left       |
| Section | Alternating bg-card / bg-secondary | — | Even sections shift to muted bg         |
| CTA     | bg-accent text-primary | —              | Warm terracotta, strong contrast        |
| Footer  | bg-primary text-background | border-t | Deep charcoal base, sand border         |

## Spacing & Rhythm

Generous outer padding (6rem top/bottom for sections), loose section gaps (8-10rem), tight component micro-spacing (0.5rem–1rem). Grid-based: 12-column at lg+, 4-column at mobile. Alternating section backgrounds create visual breathing room.

## Component Patterns

- Buttons: Rounded corners (sm = 4px, md = 6px), full width on mobile, accent color primary with hover darkening, white text for max contrast, transition-smooth
- Cards: Soft shadow, 6px radius, cream or white background, border-bottom accent stripe (2px terracotta) on hover, transition-subtle
- Badges: Inline pill shape (12px radius), muted background, primary text, uppercase label
- Project cards: Image-heavy, staggered grid layout, before/after sliders, shadow-card on hover, title overlay bottom-left

## Motion

- Entrance: slide-up 0.4s ease-out on sections (staggered per card). Fade-in on images.
- Hover: transition-subtle (0.2s) for button color + shadow shift, card elevation +2px
- Decorative: None. Motion reserved for functional feedback only. Premium brands favor restraint.

## Constraints

- No gradients, gradual color shifts, or experimental effects. Solid colors, material layering only.
- No neon, glow, or drop-shadow effects. Minimal shadows only (0.04–0.08 opacity, 4-12px blur).
- No bouncy easing. Use cubic-bezier(0.4, 0, 0.2, 1) for all transitions.
- AA+ contrast maintained across all text on all backgrounds (verified in OKLCH).
- Mobile-first responsive design with 4 column grid at sm, 8 at md, 12 at lg.

## Signature Detail

*Compositional rhythm through staggered project cards and alternating section backgrounds.* Creates visual momentum and guides eye flow while maintaining architectural precision and premium restraint. Asymmetry suggests construction phases and forward progress.
