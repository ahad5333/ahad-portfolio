# Mohammed Ahadullah — Portfolio

Personal portfolio of **Mohammed Ahadullah**, full stack & AI developer in Hyderabad, India.
Red, black and white, with a 3D keycap as the signature object.

## What's inside

| Section | What it does |
|---|---|
| Preloader | Build-log style counter, then a black/red wipe |
| Hero | Name layered around a cut-out portrait, 3D keycap that follows the cursor (click to swap colourways) |
| Message | Words light up as you scroll |
| Behind the build | Pinned horizontal photo strip with stats and quotes (swipe carousel on phones) |
| Projects | A 3D keyboard assembles on scroll; each key loads a project onto a monitor |
| Experience | Counters and a role-by-role timeline |
| The Lab | Side projects as a terminal-style list with a cursor-following preview |
| Services | Five keyboard keys, one per service |
| Contact | Form that opens WhatsApp or email with the message filled in (nothing stored) |

## Tech

React 19 · TypeScript · Vite · Three.js / React Three Fiber / Drei · GSAP (ScrollTrigger, SplitText) · Lenis.
The keycaps are generated in code (no 3D model files). Fonts are self-hosted via Fontsource (OFL).

Accessibility: keyboard navigation throughout, `prefers-reduced-motion` support, non-WebGL fallbacks.

## Run locally

Requires Node 22.12 or newer.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the build
```

## Deploy (Cloudflare Workers)

Connect the repo in Cloudflare → Workers & Pages → Create → Import a repository.

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy` (uses `wrangler.jsonc`, which serves `./dist`)
- Node version: picked up from `.node-version` (22)

## Deploy (Cloudflare Pages, alternative)

- Framework preset: **Vite**
- Build command: `npm run build`
- Output directory: `dist`
- Node version: picked up from `.node-version` (22)

Live at **https://ahad-portfolio.ahad53344.workers.dev**. `public/_headers` sets caching and
security headers. If the site moves to a custom domain, update the `og:url`, `og:image` and
canonical tags in `index.html`.

## Content

All copy lives in `src/content.ts`. Project screenshots are in `public/images/projects/`.
