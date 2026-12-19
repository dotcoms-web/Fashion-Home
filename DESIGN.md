# Design System: Fashion Home

## 1. Visual Theme & Atmosphere
Quiet, warm and photographic. The site behaves like an Apple product page: huge confident type, generous
white space, one idea per screen, and photography doing the selling. Nothing decorative competes with the
furniture. Motion is slow and physical (long ease-out curves), never bouncy or constant.

## 2. Color Palette & Roles
Sampled from the Fashion Home logo.
- **Linen Cream (#FAF1E8)**: page background. Also the logo's own background.
- **Walnut Brown (#5E4429)**: primary buttons, headings accents, the logo's ink.
- **Deep Espresso (#3A2A1A)**: body text, dark sections (footer, closing call to action).
- **Sandstone (#F1E3D3)**: image placeholders and alternate section backgrounds.
- **Clay Tan (#BA9F83)**: the chair in the logo. Decorative only (hairlines, dark-section accents); too light for text on cream.
- **Mocha (#8A7050)**: large secondary headline text (4.2:1 on cream, large text only).
- **Umber (#7A6148)**: small secondary text and labels (5.2:1 on cream).

## 3. Typography Rules
One family, Outfit. Headlines are medium weight (500) with tight tracking (-0.035em) and a line height
near 1.0, sized with `clamp()` so they scale from phone to desktop. Body is 16-17px, regular, generous
line height, capped at about 65 characters. Small labels are uppercase with wide tracking. Numbers in
prices and steps use tabular figures. Headlines use `text-wrap: balance`.

## 4. Component Stylings
- **Buttons:** Pill-shaped, minimum 48px tall. Primary is solid Walnut with cream text; secondary is an outlined pill. Press feedback is a 2% scale-down.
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
