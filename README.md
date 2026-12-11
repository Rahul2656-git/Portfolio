# Kancharla Rahul — Graphic Design Portfolio

A motion-led personal graphic design portfolio built with **React**, **Vite**, **CSS3**, **Framer Motion**, and **Lucide React**.

## Local Development

```bash
npm install
npm run dev
```

Build and preview the production output locally:

```bash
npm run build
npm run preview
```

## Five-Section Structure

1. **Introduction** (`#introduction`) — Editorial hero typography, location, and primary CTA.
2. **Academic Details** (`#academic`) — B.Tech in Artificial Intelligence and Data Science, Seshadri Rao Gudlavalleru Engineering College (2023–2027).
3. **Projects / My Work** (`#work`) — Sticky scroll-synchronized navigation across **Poster Designs** (`Typography`, `Product Ad Designs`, `More`) and a separate **Motion Graphics** video showcase.
4. **Design Tools** (`#tools`) — Adobe Photoshop, Figma, Adobe Premiere Pro, Adobe After Effects, and Canva.
5. **Contact** (`#contact`) — Email (`mailto:`), telephone (`tel:`), clipboard copy, and minimal footer.

## Managing Posters & Motion Graphics

### Poster Designs (`posters/`)
Loaded automatically via `src/data/posters.js` (`import.meta.glob`):
- `posters/typography/` — Featured Typography collection
- `posters/product ad designs/` (or `product-ad-designs/`) — Featured Product Ad Designs collection
- `posters/more/` — Additional poster artwork

Supported image formats: `.png`, `.jpg`, `.jpeg`, `.webp`, `.svg`.

### Motion Graphics (`motion graphics/` or `motion-graphics/`)
Loaded automatically via `src/data/motionGraphics.js` (`import.meta.glob`):
- Place `.mp4`, `.webm`, or `.mov` files inside `motion graphics/` or `motion-graphics/` at the project root.
- Vite bundles assets into `dist/assets/` during production builds with no hardcoded machine paths. If your video library grows large (e.g., > 50–100 MB total), consider compressing MP4s for web delivery (H.264, 1080p or 720p) to stay well within static hosting bundle budgets.

## Deploying to Vercel

Vercel deploys this Vite frontend directly without Docker:
- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- `vercel.json` is included with SPA fallback rewrites.

## Optional Docker Usage

Build and run the multi-stage Nginx container locally:

```bash
docker build -t rahul-graphic-portfolio .
docker run --rm -p 8080:80 rahul-graphic-portfolio
```

Or with Docker Compose:

```bash
docker compose up --build
```

Then open `http://localhost:8080`.
