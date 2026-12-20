# Design System: Fashion Home

## 1. Visual Theme & Atmosphere
Quiet, warm and photographic. The site behaves like an Apple product page: huge confident type, generous
white space, one idea per screen, and photography doing the selling. Nothing decorative competes with the
furniture. Motion is slow and physical (long ease-out curves), never bouncy or constant.

## 2. Color Palette & Roles
Forest & Terracotta: a clean warm-white base, deep forest for depth, one vivid terracotta accent.
- **Warm White (#FAF8F4)**: page background.
- **Light Stone (#F0EBE3)**: alternating panels, image placeholders.
- **Ink (#1A1A17)**: headlines and body text (16.4:1 on white).
- **Slate Taupe (#5C584E)**: secondary text (6.7:1 on white).
- **Deep Forest (#173B2C)**: dark sections (story, closing call to action, footer), outlines, links.
- **Terracotta (#B4491F)**: primary buttons with white text (5.4:1). Hover #963A14.
- **Terracotta Large (#C65A33)**: big accent headline words and numerals only (4.0:1, large text).
- **Terracotta Text (#A8461F)**: small accent labels (5.6:1).
- **Peach (#EE9A70)**: accent on dark forest (5.6:1) and hover fills.
The original brown logo is kept as supplied.

## 3. Typography Rules
Family: **Outfit** only (weights 300-600), with system sans as fallback.

| Style | Use | Size (phone to desktop) | Weight | Line height | Tracking |
|---|---|---|---|---|---|
| Display | Hero headline only | 52px to 128px | 600 (second line 300) | 0.98 | -0.04em |
| H1 | Section headings | 40px to 96px | 500 | 1.02 | -0.035em |
| Product title | Chapters, product page | 44px to 120px | 500 | 1.02 | -0.035em |
| Lead | Intro paragraphs | 17px to 20px | 400 | 1.5 | 0 |
| Body | Paragraphs | 16-17px | 400 | 1.6 | 0 |
| Eyebrow | Small labels | 12px uppercase | 500 | 1.4 | 0.22em |

Rules: headings use `text-wrap: balance`; paragraphs `text-wrap: pretty` and stay under ~65 characters per line;
prices and steps use tabular numerals; weight contrast (600 against 300), not a second color, creates hierarchy over
photos. Text over photos is always white on a dark gradient strong enough to reach 4.5:1.

## 4. Component Stylings
- **Buttons:** Pill-shaped, minimum 48px tall. Primary is solid Terracotta with white text; secondary is an outlined pill. Press feedback is a 2% scale-down.
- **Navigation:** A floating liquid-glass pill (blur, 1px hairline edge, inner top highlight), inset from the screen edges, with a glass dropdown sheet on mobile.
- **Image panels:** Very generously rounded corners (28-44px) on Sandstone. Labels sit outside and below, never on top of the photo, except one glass chip on the hero.
- **Inputs (admin):** Softly rounded, hairline border, 16px text on mobile, clear focus ring.

## 5. Layout Principles
Left-aligned, asymmetric 12-column grid, max width 1400px. Hero text sits left with the supporting copy
offset right, and the photo is cut by the fold so people scroll. Sections are separated by space and
hairlines, not boxes. Mobile first: two-column product grid, swipeable photo strip on product pages, a
fixed Enquire bar at the bottom.

## Motion
Transform and opacity only. Headline words rise from a mask; sections fade up once on scroll; the story
paragraph lights up word by word with scroll; the hero photo drifts slightly on scroll. Everything is
disabled for visitors who prefer reduced motion.
