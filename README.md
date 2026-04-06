# 🛠️ Web Developer Toolkit v1.0

**3 Workshop-DIY apps for web developers — offline-first, themeable, trilingual.**

[![License](https://img.shields.io/badge/license-Workshop--DIY-d4a03c)](LICENSE)
[![Apps](https://img.shields.io/badge/apps-3-4ade80)]()
[![Tests](https://img.shields.io/badge/tests-213-38bdf8)]()
[![Themes](https://img.shields.io/badge/themes-9-c084fc)]()
[![Languages](https://img.shields.io/badge/i18n-EN%20·%20FR%20·%20AR-fbbf24)]()

---

## 📦 What's Inside

| App | Purpose | Lines |
|-----|---------|-------|
| [📄 PDF Fidelity Checker](#-pdf-fidelity-checker) | Verify web apps match their source PDF | 4,596 |
| [📖 Prompt Field Guide](#-prompt-field-guide) | 24 battle-tested AI prompts for devs | 2,199 |
| [🧪 Test Suite](#-test-suite) | 213 tests for any Workshop-DIY app | 1,691 |
| 🏠 Landing Page | Links to all 3 apps | 118 |
| **Total** | | **8,604** |

---

## 🚀 Quick Start

```bash
# Clone
git clone https://github.com/abourdim/web-developer-toolkit.git
cd web-developer-toolkit

# Serve (no build needed)
python3 -m http.server 3000

# Open
open http://localhost:3000
```

That's it. No npm, no build step, no framework. Just HTML, CSS, and vanilla JS.

---

## 📄 PDF Fidelity Checker

**Verify your web app is faithful to the original PDF — then generate a new one.**

```
pdf-fidelity-checker/
├── index.html      (561 lines)
├── script.js       (2,682 lines)
├── style.css       (1,353 lines)
└── manifest.json
```

### Features

- **Upload PDF** — drag-and-drop, extracts text/headings/images via pdf.js
- **Compare** — paste HTML, fetch URL, or upload file
- **Client-side checks** — text coverage %, heading match, image count, content diff
- **Dashboard** — pass/warn/fail cards + coverage bars
- **AI Deep Analysis** — semantic comparison via Claude (needs proxy)
- **Test Script Generator** — Playwright, Cypress, Node.js scripts
- **Web App Generator** — converts PDF → full Workshop-DIY app
  - Template mode (instant, offline)
  - AI mode (enhanced, via proxy)
  - 3 strategies: Faithful / Interactive / Summary
  - ZIP download with all files

### Generator Output

The generator creates a complete Workshop-DIY app from any PDF:

```
generated-app/
├── index.html    ← Collapsible sections, search, bismillah, panels
├── script.js     ← All template features, i18n (EN/FR/AR), themes
└── style.css     ← 9 themes, responsive, RTL, animations
```

---

## 📖 Prompt Field Guide

**24 battle-tested prompts for HTML · JS · CSS developers.**

```
prompt-field-guide/
├── index.html    (224 lines)
├── script.js     (537 lines)
└── style.css     (1,438 lines)
```

### Categories

| Category | Prompts | Best Prompt (S-Tier) |
|----------|---------|---------------------|
| 🪲 Debugging | 4 | The Rubber Duck Debugger |
| 🔍 Code Review | 4 | The Senior Dev Review |
| ✍️ Writing Code | 4 | The Spec-Driven Generator |
| ♻️ Refactoring | 4 | The Legacy Code Modernizer |
| 🏗️ Architecture | 4 | The System Design Architect |
| ⚡ DevOps & Testing | 4 | The Test Suite Generator |

### Each Prompt Card Includes

- Copy-paste ready prompt with placeholder highlighting
- **"Why This Works"** — deep explanation of the principle
- **Before / After** — weak prompt vs. strong prompt comparison
- **Tier rating** (S / A / B)

### Interactive Prompt Builder

Pick your task + language + context → generates a tailored prompt.

---

## 🧪 Test Suite

**213 tests across 5 layers — works with any Workshop-DIY app.**

```
test-suite/
├── test-runner.html           ← Browser-only (no npm!)
├── package.json               ← npm dependencies
├── eslint.config.mjs          ← JS linter
├── .stylelintrc.json          ← CSS linter
├── .htmlhintrc                ← HTML linter
├── vitest.config.mjs          ← Unit test config
├── playwright.config.mjs      ← E2E config (4 browsers)
└── tests/
    ├── unit/app.test.mjs      ← 71 unit tests
    ├── e2e/app.spec.mjs       ← 29 E2E tests
    ├── e2e/accessibility.spec.mjs ← 9 a11y tests
    ├── e2e/performance.spec.mjs   ← 7 perf tests
    └── runtime/runtime-checks.mjs ← 50 static checks
```

### Quick Test (no npm)

1. Copy `test-runner.html` into any app folder
2. Serve with `python3 -m http.server 3000`
3. Open `http://localhost:3000/test-runner.html`
4. 47 checks run automatically in the browser

### Full Test (npm)

```bash
cd test-suite
npm install
npm test                    # lint + unit + e2e
npm run test:unit:coverage  # with coverage report
npm run test:e2e:headed     # watch in browser
npm run test:runtime        # static analysis
```

### Test Coverage

| Layer | Tool | Tests | What |
|-------|------|-------|------|
| Lint | ESLint + Stylelint + HTMLHint | rules | JS/CSS/HTML quality |
| Unit | Vitest + jsdom | 71 | Structure, themes, i18n, security |
| E2E | Playwright (4 browsers) | 29 | UI interactions, panels, responsive |
| A11y | Playwright | 9 | ARIA, labels, keyboard, contrast |
| Perf | Playwright | 7 | Load time, memory, DOM size, FCP |
| Runtime | Node.js | 50 | Static analysis, cross-reference |
| Browser | HTML runner | 47 | Same as runtime, visual dashboard |

---

## 🎨 Workshop-DIY Template Features

All 3 apps include the full Workshop-DIY template:

| Feature | Description |
|---------|-------------|
| 9 Themes | Mosque Gold, Zellige, Andalus, Riad, Medina, Space, Jungle, Robot + hidden Retro |
| Trilingual | 🇬🇧 English · 🇫🇷 Français · 🇩🇿 العربية (auto RTL) |
| Splash Screen | Animated, 2.5s auto-dismiss |
| Activity Log | Typewriter, filters, export, time-travel (Ctrl+Z) |
| Sound Effects | Web Audio API — click, success, error + theme melodies |
| Pixel Pet | Happy on success, sad on error, sleeps after 60s |
| Konami Code | ↑↑↓↓←→←→BA → Retro CRT theme |
| Matrix Rain | Triple-click logo → Arabic calligraphy rain |
| Morse Code | Long-press log line → status dot blinks |
| Whisper Mode | Voice-to-log (EN/FR/AR) |
| Breathing Guide | Deco bands pulse + dhikr counter |
| Ghost Users | Cross-tab cursor sync |
| Night Mode | Auto-detect sunset |
| Logo Tracker | Magnetic eyes follow cursor |
| AR Mode | WebXR overlay (if supported) |
| Debug Panel | `?debug=1` |
| Hijri Date | Islamic calendar in footer |
| PWA | Manifest + theme-color (http/https only) |

---

## 📁 Repository Structure

```
web-developer-toolkit/
├── README.md                    ← You are here
├── CHANGES.md                   ← Full changelog
├── LICENSE                      ← License
├── CONTRIBUTING.md              ← How to contribute
├── .gitignore                   ← Git ignore rules
├── index.html                   ← Landing page
│
├── pdf-fidelity-checker/        ← App 1: PDF tools
│   ├── index.html
│   ├── script.js
│   ├── style.css
│   ├── manifest.json
│   ├── README.md
│   └── CHANGES.md
│
├── prompt-field-guide/          ← App 2: Prompt collection
│   ├── index.html
│   ├── script.js
│   └── style.css
│
└── test-suite/                  ← Shared test suite
    ├── test-runner.html
    ├── package.json
    ├── eslint.config.mjs
    ├── vitest.config.mjs
    ├── playwright.config.mjs
    ├── .stylelintrc.json
    ├── .htmlhintrc
    ├── README.md
    └── tests/
        ├── unit/
        ├── e2e/
        └── runtime/
```

---

## 🔧 CI/CD

### GitHub Actions

```yaml
name: Test
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20 }
      - working-directory: test-suite
        run: npm ci
      - working-directory: test-suite
        run: npm run test:lint
      - working-directory: test-suite
        run: npm run test:unit
      - working-directory: test-suite
        run: npm run test:runtime
      - working-directory: test-suite
        run: |
          npx playwright install --with-deps
          npm run test:e2e
```

---

## 📏 Tech Specs

- **No frameworks** — vanilla HTML, CSS, JS
- **No build step** — open `index.html` and it works
- **Fonts** — Google Fonts: Amiri, Righteous, Tajawal, Playfair Display, Orbitron, Bangers
- **PDF parsing** — pdf.js v3.11.174
- **Conventions** — Workshop-DIY v1.2 template

---

## 📄 License

Workshop-DIY — [abourdim](https://github.com/abourdim)

---

## 🤝 Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.
