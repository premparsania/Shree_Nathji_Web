# Shree Balaji Wirecab — React Clone

A React 19 + TypeScript + Vite recreation of the balajiwirecab.com homepage:
same section order, layout, spacing, typography, colour palette, and motion
patterns as the source site.

**Content note:** factual details (company name, CIN, address, contact info,
product/section names) match the source. Marketing paragraphs are original
paraphrases and all images are dimension-matched placeholders — drop in the
company's real copy and photography (via `src/data/content.ts`) if you own the
rights to them.

## Tech stack

- React 19 + TypeScript + Vite 6
- Tailwind CSS 3 (design tokens in `tailwind.config.ts`)
- Framer Motion (scroll/entrance animations, `fadeInUp` timing to match Elementor)
- Swiper (hero slider, fade effect + autoplay)

## Run locally

```bash
npm install
npm run dev      # http://localhost:5174
npm run build    # type-checks then builds to dist/
```

## Design tokens (extracted from the live source site)

| Token | Value |
|---|---|
| Primary (buttons) | `#024a94` |
| Headings / dark panels | `#03254c` |
| Muted text | `#475b73` |
| Body text | `#0b0a0a` (18px / 1.6) |
| Body font | DM Sans 400/500/700/800 |
| Heading font | Onest 500/600/700 (H2 44px/1.1 desktop) |
| Container | max-width 1300px |
| Buttons | 12px radius, 13px 20px padding |
| Entrance animation | fadeInUp: opacity+40px rise, ~1s ease-out-quad, 100ms stagger |

## Structure

```
src/
├── App.tsx                  # Section order mirrors source homepage
├── main.tsx                 # MotionConfig reducedMotion="user"
├── index.css                # Base typography + .btn/.eyebrow/.section-title
├── data/content.ts          # ALL copy and image slots — edit here
└── components/
    ├── Header.tsx           # Sticky header, off-canvas mobile drawer
    ├── Hero.tsx             # Swiper fade slider with staggered text entrance
    ├── About.tsx            # 25+ years badge, image stack, info boxes
    ├── Products.tsx         # Collage + product cards
    ├── Commitment.tsx       # 4 icon cards
    ├── Features.tsx         # Facility panorama + checklist
    ├── Goals.tsx            # 4 image cards
    ├── Estimate.tsx         # Dark CTA band
    ├── Blog.tsx             # 3 post cards
    ├── Footer.tsx           # 4-column dark footer + newsletter
    ├── SectionHeading.tsx   # Shared eyebrow + H2
    └── motion/Reveal.tsx    # fadeInUp scroll-reveal wrapper
```

## Responsive breakpoints

Verified at 375px (mobile), 768px (tablet), 1024px (laptop), 1440px (desktop).
Mobile nav collapses into the off-canvas drawer below `lg` (1024px).
