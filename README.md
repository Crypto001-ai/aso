<h1 align="center">ÀṢO</h1>

<p align="center"><em>Cloth for a city that keeps the lights on.</em></p>

<p align="center">
  <a href="https://aso.techabdullahi.tech"><strong>Live demo</strong></a> ·
  <a href="#features">Features</a> ·
  <a href="#getting-started">Getting started</a> ·
  <a href="#deployment">Deployment</a>
</p>

![ÀṢO landing page hero with the chrome wordmark](docs/screenshot.png)

## Overview

**ÀṢO** is a concept landing page for a fictional Lagos fashion house set in 2031. *Àṣọ* is the Yoruba word for cloth. The design combines wax-print colour, iridescent chrome and oversized type, and the page is built as a scroll-driven story: a letterboxed intro, a pinned manifesto, a colour palette, a collection, an atelier, a horizontal runway and a flagship drawn over the lagoon.

It is a single-page site written in plain HTML, CSS and JavaScript. Vite handles development and bundling, GSAP and ScrollTrigger drive the animation, and Lenis provides smooth scrolling.

**Live demo:** https://aso.techabdullahi.tech

## Features

- **Letterbox intro:** two curtains open, the wordmark letters reveal from bottom to top, and a hairline draws in underneath. A **Skip intro** button jumps straight to the page.
- **Responsive wordmark:** the hero title is measured and scaled in JavaScript so it fills the viewport without overflowing, and it is refitted on resize.
- **Smooth scrolling:** Lenis smooth scrolling is synced to the GSAP ticker and to ScrollTrigger.
- **Scroll progress bar:** a thin bar at the top of the page tracks how far you have scrolled.
- **Hero parallax:** as you scroll away from the hero, the wordmark drifts up, its letters spread apart and the drawn bridge line art behind it moves at a different speed.
- **Infinite marquee:** a looping strip of the house colours (Indigo, Saffron, Emerald, Coral, Magenta, Chrome, Wax, Lagos).
- **Pinned manifesto:** on screens 900px and wider, the manifesto section pins while scrolling and its three lines light up one after another.
- **Wax-print patterns drawn on canvas:** six repeating wax-print tiles (indigo, saffron, emerald, coral, magenta and chrome) are painted with the Canvas 2D API at runtime and cached, so no pattern images need to be downloaded.
- **Palette reveals:** the six colour swatches wipe in with a clip-path animation tied to the scroll position, and a large watermark drifts behind "The name" section.
- **Collection and atelier:** the looks (illustrated as inline SVG garments) and the three atelier rooms fade and rise into view as you scroll.
- **Horizontal runway:** on screens 900px and wider, the runway section pins and vertical scrolling moves the lookbook sideways, with a counter such as `01 / 07`. On smaller screens it becomes a swipeable, snap-scrolling row.
- **Flagship illustration:** an SVG scene of a lagoon, a bridge and an invented skyline, where the bridge deck draws itself as the section enters.
- **Index overlay:** a full-screen section menu built as a modal dialog. It locks scrolling while open, closes on Escape, moves focus to the close button and back, and scrolls smoothly to the chosen section.
- **Custom cursor:** on devices with a mouse, a dot and trailing ring replace the pointer, and the ring grows over links and buttons.
- **Lagos clock:** the hero shows the current time in Lagos (WAT), refreshed every 30 seconds.
- **Newsletter form:** client-side email validation with a live status message. Nothing is sent or stored.
- **Film-grain overlay** across the page for texture.

## Tech stack

| Area | Tools |
| --- | --- |
| Markup | Semantic HTML5 with ARIA attributes |
| Styling | Hand-written CSS with custom properties, `clamp()`, `dvh` units and media queries |
| Scripting | Vanilla JavaScript (ES modules), no UI framework |
| Animation | [GSAP](https://gsap.com/) 3 with the ScrollTrigger plugin |
| Smooth scroll | [Lenis](https://github.com/darkroomengineering/lenis) |
| Fonts | Self-hosted with [Fontsource](https://fontsource.org/): Unbounded, Bodoni Moda Variable and Outfit |
| Graphics | Inline SVG illustrations and Canvas 2D wax-print patterns |
| Build tool | [Vite](https://vite.dev/) 8 |

## Project structure

```
aso/
├── docs/
│   └── screenshot.png      # README screenshot
├── public/
│   ├── favicon.svg         # Site icon
│   ├── grain.png           # Film-grain texture
│   └── og.png              # Social preview image
├── src/
│   ├── fonts.css           # @font-face rules for Unbounded and Outfit
│   ├── main.js             # Intro, scroll animations, Lenis, cursor, menu, form, clock
│   ├── styles.css          # All page styles and responsive rules
│   └── wax.js              # Canvas-drawn wax-print patterns
├── index.html              # Page markup and meta tags
├── vite.config.js          # Vite config (relative base path)
├── package.json
├── package-lock.json
├── LICENSE
└── README.md
```

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) **20.19+ or 22.12+** (required by Vite 8)
- npm (bundled with Node.js)
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/Crypto001-ai/aso.git
cd aso

# Install dependencies
npm install
```

### Development

```bash
npm run dev
```

Open the local URL printed in the terminal (by default http://127.0.0.1:5173).

### Production build

```bash
npm run build     # outputs the static site to dist/
npm run preview   # serves dist/ locally to check the build
```

## Deployment

The Vite config sets `base: "./"`, so the built files in `dist/` use relative paths and work from a domain root or any subfolder.

### Vercel

1. Import this repository into Vercel.
2. Vercel detects **Vite** automatically. Keep these settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Click **Deploy**.

### Other static hosts

Run `npm run build` and upload the **contents** of the `dist/` folder (not the folder itself) to your host, for example Netlify, GitHub Pages or a `public_html` directory. No server-side code is needed.

## Accessibility and performance

- **Reduced motion:** when the visitor has `prefers-reduced-motion: reduce` turned on, the intro is skipped, the curtains are hidden, scroll-driven animations are not created, smooth scrolling is disabled and the looping marquee and wax animations stay paused.
- **Keyboard and screen readers:** a "Skip to content" link, visible `:focus-visible` outlines, a labelled modal index with Escape-to-close and focus handling, and a live region for form messages.
- Decorative graphics (curtains, grain, marquee, cursor, watermark and garment SVGs) are hidden from assistive technology with `aria-hidden`.
- **No JavaScript:** a `<noscript>` fallback hides the intro curtains so the content stays visible.
- **Fonts:** only the Latin and Latin Extended subsets are bundled, as `woff2`, and the page waits for fonts (with a timeout) before measuring the wordmark to avoid a layout jump.
- **Responsive:** layouts adapt below and above 900px, and the runway switches to touch-friendly horizontal scrolling on small screens.

## Credits

- **Fonts** (via Fontsource): [Unbounded](https://fonts.google.com/specimen/Unbounded), [Bodoni Moda](https://fonts.google.com/specimen/Bodoni+Moda) and [Outfit](https://fonts.google.com/specimen/Outfit), all under the SIL Open Font License.
- **Libraries:** [GSAP](https://gsap.com/) and [Lenis](https://github.com/darkroomengineering/lenis).
- **Build tool:** [Vite](https://vite.dev/).

## License

The source code is released under the [MIT License](LICENSE). The font files keep their own SIL Open Font License.

## Disclaimer

ÀṢO is a fictional brand created as a design concept. It is not a real company or store, nothing on the site is for sale, and the form does not send or store anything.

## Author

**Adeniran Abdullahi**

- GitHub: [@Crypto001-ai](https://github.com/Crypto001-ai)
- X: [@TechAbdullahi](https://x.com/TechAbdullahi)
