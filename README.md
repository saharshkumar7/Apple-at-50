<div align="center">

#  Apple at 50

**A scroll-driven concept site celebrating fifty years of Apple, from a garage in 1976 to the 2026 lineup.**

[![Live demo](https://img.shields.io/badge/live-demo-0071e3?style=for-the-badge&logo=githubpages&logoColor=white)](https://saharshkumar7.github.io/Apple-at-50/)
[![Deploy](https://img.shields.io/github/actions/workflow/status/saharshkumar7/apple-at-50/deploy.yml?branch=main&style=for-the-badge&label=deploy)](https://github.com/saharshkumar7/apple-at-50/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-1d1d1f?style=for-the-badge)](LICENSE)

![HTML5](https://img.shields.io/badge/HTML5-e34f26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572b6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla_JS-f7df1e?logo=javascript&logoColor=black)
![Node](https://img.shields.io/badge/Node-26_LTS-5fa04e?logo=nodedotjs&logoColor=white)
![Zero dependencies](https://img.shields.io/badge/runtime_dependencies-0-30d158)

### [**→ View the live site**](https://saharshkumar7.github.io/Apple-at-50/)

</div>

---

## About

**Apple at 50** is a single-page, cinematic landing experience built with plain HTML, CSS and JavaScript. It tells Apple's story through scroll-driven scenes, then lets you play: unfold a foldable phone, spin devices in a 3D try-on studio, compare models side by side, engrave a pair of AirPods, take a "Which iPhone is you?" quiz, and jump anywhere with a command palette.

There is no framework, no bundler and no runtime dependency. The whole site is about 300 KB of hand-written code.

> **Unofficial fan project.** This is an independent concept and design exercise. It is not affiliated with, endorsed by or sponsored by Apple Inc. Product names, specifications and prices shown on the page are illustrative and may not match anything Apple has announced. See [Disclaimer](#disclaimer).

## Features

| | |
|---|---|
| **Scrollytelling** | Pinned, scroll-driven scenes for the hero, the 1976 to 2026 story, iPhone Duo, the A20 Pro chip, and Vision Pro, with smooth inertial scrolling and animated headlines. |
| **3D try-on studio** | Rotate and inspect devices built with pure CSS 3D transforms (no WebGL library), switch models and colours, and view them from different angles. |
| **Product explorer** | Product detail modals, an X-ray "See what's inside" teardown, and an interactive unboxing view per product. |
| **Compare** | Side-by-side comparison of the iPhone lineup, plus transparent pricing and plans. |
| **AirPods engraving** | Type a custom engraving and preview it live. |
| **"Find your iPhone" quiz** | A short quiz that recommends a model and links straight into the 3D studio. |
| **Siri assistant** | An in-page Siri-style assistant with suggestion chips. |
| **World map** | An interactive map of Apple around the world, drawn with D3 and TopoJSON. |
| **Shopping bag** | A working bag drawer that remembers its contents in `localStorage`. |
| **Command palette** | Press <kbd>Ctrl</kbd>/<kbd>⌘</kbd> + <kbd>K</kbd> or <kbd>/</kbd> to jump to any section, try on a model, or open a product. |
| **Accessible by design** | Semantic landmarks, ARIA labels, keyboard navigation, native `<dialog>` modals, and `prefers-reduced-motion` support. |
| **Responsive** | Fluid layouts from phones to ultrawide displays. |

## Tech stack

- **HTML5, CSS3, vanilla JavaScript (ES2020+)** with no framework and no build step required to run
- **[Lenis](https://github.com/darkroomengineering/lenis)** for smooth scrolling (CDN)
- **[D3](https://d3js.org/) + [TopoJSON](https://github.com/topojson/topojson)** for the world map, lazy-loaded only when needed (CDN)
- **Google Fonts**: Inter and Instrument Serif
- **Node.js 26 LTS** for validation, build and local preview scripts (no `npm install` needed)
- **GitHub Actions** with `actions/setup-node@v7` for automatic deploys to GitHub Pages

## Getting started

### Run locally

```bash
git clone https://github.com/saharshkumar7/apple-at-50.git
cd apple-at-50

# Option A: Node (zero dependencies)
npm start                 # http://localhost:5173

# Option B: any static server
python3 -m http.server 5173
```

> Open the site through a server rather than double-clicking `index.html`, so the CDN scripts and fonts load consistently.

### Scripts

| Command | What it does |
|---|---|
| `npm start` | Serves the site locally at `http://localhost:5173` |
| `npm run check` | Verifies every local asset referenced in `index.html` exists and every JS file parses |
| `npm run build` | Runs the checks, then writes the deployable site to `dist/` |

Requires Node.js 22 or newer. Node 26 LTS is recommended (see `.nvmrc`).

## Deployment

Every push to `main` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which:

1. Checks out the repo (`actions/checkout@v7`)
2. Sets up **Node 26** (`actions/setup-node@v7`)
3. Runs `npm run check` and `npm run build`
4. Uploads `dist/` and deploys it to GitHub Pages (`actions/deploy-pages@v5`)

**One-time setup:** in the repository go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**. After that the site publishes itself at:

```
https://saharshkumar7.github.io/Apple-at-50/
```

## Project structure

```
apple-at-50/
├── index.html              # The whole page: markup, SVG sprite, meta tags
├── 404.html                # Friendly not-found page for GitHub Pages
├── css/
│   └── style.css           # Design tokens, layout, scenes, components, dark/light sections
├── js/
│   ├── main.js             # Core: data, scroll engine, 3D phones, try-on, bag, modals, command palette
│   ├── extras.js           # X-ray teardown, unboxing, quiz, lazy-loaded D3 world map
│   └── plus.js             # Lenis smooth scrolling, Siri assistant, engraving studio, custom cursor
├── scripts/
│   ├── build.mjs           # Validate and build ./dist (zero-dependency)
│   └── serve.mjs           # Local dev server (zero-dependency)
├── .github/workflows/
│   └── deploy.yml          # CI/CD to GitHub Pages
├── package.json
├── .nvmrc
├── LICENSE
└── README.md
```

## Customising

- **Copy and sections:** edit `index.html`; each section has a clear `id` (`#story`, `#duo`, `#chip`, `#lineup`, `#tryon`, `#compare`, …).
- **Colours, type and spacing:** adjust the design tokens at the top of `css/style.css`.
- **Products, models, colours and palette commands:** the data lives at the top of `js/main.js`.
- **Self-hosting libraries:** to remove all third-party requests, download Lenis, D3 and TopoJSON into `js/vendor/` and update the `<script>` tags and the `loadScript` calls in `js/extras.js`.

When you change `css/` or `js/` files, bump the `?v=` query string on their tags in `index.html` so returning visitors get the new version.

## Browser support

Current versions of Chrome, Edge, Safari and Firefox. The page uses the native `<dialog>` element and modern CSS. Animations are reduced automatically for visitors who prefer reduced motion.

## Disclaimer

This project is an unofficial tribute built for learning and portfolio purposes. Apple, the Apple logo, iPhone, AirPods, Vision Pro, Siri and other marks are trademarks of Apple Inc., registered in the U.S. and other countries. This project is not affiliated with or endorsed by Apple Inc. Any product details, specifications, release information and pricing displayed are illustrative; refer to [apple.com](https://www.apple.com) for official information.

## License

The source code in this repository is released under the [MIT License](LICENSE). Third-party trademarks and the libraries loaded from CDNs remain the property of their respective owners and licensors.

<div align="center">

Made by [**@saharshkumar7**](https://github.com/saharshkumar7)

</div>
