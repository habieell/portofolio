# Habil Putra Wardana — Portfolio

A modern, premium personal portfolio built with **Next.js (App Router)**, **GSAP** (ScrollTrigger), and **Lenis** smooth scrolling. Dark, warm-gold aesthetic with masked text reveals, scroll-driven parallax, a custom cursor, and magnetic buttons.

## Tech stack

- **Next.js 15** + React 19 (App Router, JavaScript)
- **Tailwind CSS 3** — design tokens for the dark + gold theme
- **GSAP 3** + ScrollTrigger — entrance timelines, scroll reveals, parallax
- **Lenis** — buttered smooth scrolling, synced to the GSAP ticker
- Fonts via `next/font`: Space Grotesk (display), Manrope (body), Instrument Serif (accent)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm start
```

## Project structure

```
app/
  layout.jsx        # fonts + metadata
  page.jsx          # section composition
  globals.css       # theme tokens, cursor, grain, utilities
  icon.svg          # favicon
components/
  SmoothScroll.jsx  # Lenis ⇄ GSAP ScrollTrigger sync
  Cursor.jsx        # custom dot + trailing ring
  Magnetic.jsx      # magnetic hover wrapper
  AnimatedText.jsx  # masked, staggered word reveal
  Reveal.jsx        # generic scroll reveal
  Navbar.jsx  Hero.jsx  Marquee.jsx  About.jsx
  Skills.jsx  Projects.jsx  Experience.jsx  Contact.jsx  Footer.jsx
lib/
  content.js        # all copy/data (edit here to update content)
public/
  HabieellCV.pdf    # downloadable CV
```

## Customizing

- **Content** — edit `lib/content.js` (profile, projects, experience, education, skills).
- **Colors** — edit the `gold` / `bg` / `ink` tokens in `tailwind.config.js` and the CSS variables in `app/globals.css`.
- **CV** — replace `public/HabieellCV.pdf`.

## Deploy

Push to GitHub and import into **Vercel** — zero config. The site is already optimized for `habilportofolio.vercel.app`.

---

Accessibility: respects `prefers-reduced-motion`, custom cursor disabled on touch devices.
# portofolio
