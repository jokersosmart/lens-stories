# LensStories

LensStories is a cinematic brand-story archive built as a visual portfolio piece for **Joker**. It explores how a brand can document culture, craft and quiet human moments through an editorial interface that feels closer to a gallery catalogue than a conventional blog.

## Creative direction

The visual system, **Obsidian Screening Room**, uses a near-black canvas, ivory typography, warm photographic grading and safelight terracotta accents. The layout follows exhibition wayfinding: asymmetric frames, film-index metadata, deliberate negative space and restrained motion turn scrolling into a sequence of reveals.

## Highlights

- Immersive split-screen hero with cinematic brand-story framing.
- Story archive grid with theme and year filters, animated reflow and empty-state recovery.
- Three story routes with image-led editorial reading layouts.
- Hero parallax, staged title entrance and photographic frame reveal animations.
- Local browser-based story saving with visual state feedback.
- Web Share API sharing with clipboard fallback for unsupported browsers.
- Responsive desktop and mobile layouts with reduced-motion support.
- Custom editorial wordmark, film-index metadata and behind-the-scenes section.

## Tech stack

React 19, TypeScript, Vite, Tailwind CSS 4, Framer Motion, Wouter and Lucide React.

## Run locally

```bash
pnpm install
pnpm dev
```

The development server runs at `http://localhost:3000` by default. Production verification is available with:

```bash
pnpm run check
pnpm run build
```

## Project structure

```text
client/
  src/
    components/   Shared UI primitives
    pages/        Home archive and story detail routes
    index.css     LensStories visual system and responsive styles
server/           Static hosting compatibility server
```

## Portfolio note

This repository is a static frontend showcase. Story imagery is referenced through the project’s managed asset storage, while content, filters, animations and saved-story state are implemented on the client.

## Product documentation

The product and future implementation direction are documented in [`docs/PRD.md`](./docs/PRD.md). Supporting documents define the system boundary in [`docs/SYSTEM_SPEC.md`](./docs/SYSTEM_SPEC.md), the content model in [`docs/DATA_MODEL.md`](./docs/DATA_MODEL.md), and the future backend / CMS contract in [`docs/API_SPEC.md`](./docs/API_SPEC.md). These files are intended to be used as the baseline for Spec-kit or other specification-driven development workflows.

## Author

Designed and built by **Joker**.
