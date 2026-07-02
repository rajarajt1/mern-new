# MERN Path — The Visual Full-Stack Learning Guide

A polished, interactive learning guide for **MERN full-stack development** (MongoDB · Express · React · Node.js), built as a React single-page app. Eight curriculum phases, **43 lessons**, 8 quizzes and 3 capstone project specs take you from "what is a server?" to shipping authenticated, deployed full-stack applications.

![Home — dark theme](docs/screenshots/home.png)

## ✨ Features

- **Complete curriculum** — 8 phases: Web & JS Foundations → Node.js → Express → MongoDB & Mongoose → React → Full-Stack Integration (JWT auth) → Deployment & CI → Capstone Projects & interview prep
- **Progress tracking** — mark lessons complete; per-module and overall progress persist in `localStorage`, so you always resume where you stopped
- **Interactive quizzes** — 5 questions per module with instant explanations; best scores saved
- **Syntax-highlighted code** — a built-in lightweight tokenizer (JS/JSX, JSON, bash, HTML, CSS, HTTP) with line numbers and one-click copy, zero highlighting dependencies
- **Full-text search** — `⌘K` / `Ctrl K` (or `/`) searches every lesson's title, goal and body, with keyboard navigation
- **Dark & light themes** — two hand-tuned themes; module accent palettes are colorblind-validated for both surfaces
- **Practice on every lesson** — concrete tasks, key takeaways, and prev/next lesson pagers
- **Fully responsive** — desktop sidebar collapses to a mobile drawer
- **Self-contained** — self-hosted fonts, hand-drawn icon set, no UI framework; the only runtime dependencies are `react` and `react-dom`

![Lesson view](docs/screenshots/lesson.png)
![Module — light theme](docs/screenshots/module-light.png)

## 🚀 Getting started

```bash
npm install
npm run dev        # → http://localhost:5173
```

Production build (static, host anywhere):

```bash
npm run build      # outputs dist/
npm run preview    # serve the build locally
```

The app uses **hash routing** and relative asset paths (`base: './'`), so the `dist/` folder works on GitHub Pages, Netlify, Vercel or any static file server — including deep links.

## 🗺️ The curriculum

| Phase | Module | Lessons | Focus |
|------:|--------|:-------:|-------|
| 1 | Web & JavaScript Foundations | 5 | HTTP mental model, ES6+, arrays, async/await, modules |
| 2 | Node.js Fundamentals | 5 | runtime, core modules, npm, raw HTTP server, event loop |
| 3 | Express.js — APIs Done Right | 6 | routing, middleware, REST CRUD, errors, project structure |
| 4 | MongoDB & Mongoose | 6 | documents, Atlas, CRUD operators, schemas, modeling, indexes |
| 5 | React — Building the Frontend | 7 | components, props, state, effects, hooks, context, router |
| 6 | Full-Stack Integration | 6 | architecture, CORS, JWT auth, protected routes, security |
| 7 | Deployment & Going Live | 4 | production builds, hosting API + SPA, CI, monitoring |
| 8 | Capstone Projects & Career Prep | 4 | three graded project specs, portfolio and interview prep |

Every lesson ships with a stated goal, runnable code samples, callouts for the classic pitfalls, key takeaways and a hands-on practice block.

## 🏗️ Project structure

```
src/
├── components/        # Sidebar, Topbar, CodeBlock, Quiz, SearchModal, Blocks…
├── data/
│   ├── curriculum/    # the guide's content — one file per module
│   └── resources.js   # curated external-links library
├── hooks/             # useHashRoute, useProgress (localStorage), useTheme
├── lib/               # syntax tokenizer, inline-markdown renderer, icon set
├── pages/             # Home, Module, Lesson, Resources, NotFound
└── styles/            # design tokens (two themes), base, app styles
```

Content is plain data: each module file exports lessons made of typed blocks (`p`, `h`, `code`, `ul`, `note`, `table`, `flow`…). Adding a lesson = appending an object — no component work needed.

## 🛠️ Tech

React 18 · Vite 5 · hand-rolled hash router, state and design system — no CSS framework, no icon library, no markdown/highlighting dependencies. Inter Variable + JetBrains Mono Variable are bundled via Fontsource so the guide renders identically offline.
