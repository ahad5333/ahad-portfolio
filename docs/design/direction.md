# Design direction — Mohammed Ahadullah portfolio

**Level 3 (immersive 3D)**: the owner asked for it, and a developer portfolio benefits from showing craft. Without WebGL, the hero falls back to photo + type.

## Concept
Structure and motion language inspired by landonorris.com (built by OFF+BRAND with Webflow, Three.js, GSAP, Lenis and Rive). No code, models, fonts or assets are copied. Lando's helmet becomes a **keycap**: a personal object that comes in "designs". The hero keycap cycles colourways on click, which previews the Project Hall of Fame (one keycap design per project).

## Tokens (src/styles/global.css)
- Black `#0B0B0C`, off-white `#F4F2EE`, red `#E8191F` (shapes and large type only)
- Small red text: `#C8101A` on light (5:1), `#FF3B3B` on dark (5.3:1)
- Display: Big Shoulders Display 800/900 · Body: Mona Sans Variable · Labels: JetBrains Mono (all OFL, self-hosted via Fontsource)

## Signature moments
1. Preloader: build log + 000→100 counter, black/red double wipe
2. Hero: MOHAMMED (behind) → cut-out portrait → AHADULLAH (front) → 3D keycap following the cursor; lines drift apart and the keycap flies off on scroll
3. Message: words light up with scroll, red accent words

## Section plan (Lando → Ahad)
Hero ✅ · Message ✅ · Horizontal photo strip · Client Work / The Lab split · Project Hall of Fame (14 keycaps) · Stats + experience-by-year table · Git-graph visualiser · Services (in place of Store) · Clients + tech logo wall · Socials · Footer ("Always shipping.")

## Asset log
- `public/images/hero-cutout.webp`: owner's portfolio photo, background removed locally (@imgly/background-removal-node)
- `public/images/*_3d.webp`, `profile_about.webp`: from the owner's existing portfolio repo
- `assets-source/selfies/`: owner-supplied, for Gemini face reference; crop out store signage if used directly
