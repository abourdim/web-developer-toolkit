# 🧪 Workshop-DIY Test Suite v1.0

**Complete testing toolkit for any Workshop-DIY web app.**

Drop these files into your app folder and run.

---

## 📁 Structure

```
your-app/
├── index.html              ← Your app
├── script.js               ← Your app
├── style.css               ← Your app
├── manifest.json           ← Your app (optional)
│
├── test-runner.html         ← Standalone browser test runner (no npm!)
├── package.json             ← npm dependencies
├── eslint.config.mjs        ← JS linter config
├── .stylelintrc.json        ← CSS linter config
├── .htmlhintrc              ← HTML linter config
├── vitest.config.mjs        ← Unit test config
├── playwright.config.mjs    ← E2E test config
│
└── tests/
    ├── unit/
    │   └── app.test.mjs     ← 70+ unit tests (Vitest + jsdom)
    ├── e2e/
    │   ├── app.spec.mjs     ← 25+ E2E tests (Playwright)
    │   ├── accessibility.spec.mjs ← 10 a11y tests
    │   └── performance.spec.mjs   ← 8 perf tests
    └── runtime/
        └── runtime-checks.mjs ← 60+ static checks (Node.js)
```

---

## 🚀 Quick Start

### Option A: No npm needed (browser only)

1. Copy `test-runner.html` into your app folder
2. Serve your app: `python3 -m http.server 3000`
3. Open `http://localhost:3000/test-runner.html`
4. Tests run automatically — 70+ checks in seconds

### Option B: Full suite with npm

```bash
# Install dependencies
npm install

# Run everything
npm test

# Or individual suites:
npm run test:lint          # ESLint + Stylelint + HTMLHint
npm run test:unit          # Vitest unit tests (jsdom)
npm run test:unit:coverage # With coverage report
npm run test:e2e           # Playwright E2E tests
npm run test:e2e:headed    # Watch tests in browser
npm run test:e2e:debug     # Step-through debugger
npm run test:runtime       # Node.js static analysis
npm run test:a11y          # Accessibility tests only
npm run test:perf          # Performance tests only
```

---

## 📋 What Gets Tested

### 🔧 Linting (npm run test:lint)

| Tool | What it checks |
|------|---------------|
| **ESLint** | JS syntax, `no-eval`, `no-undef`, `eqeqeq`, `prefer-const`, unused vars |
| **Stylelint** | CSS validity, duplicate properties, invalid hex, unknown units |
| **HTMLHint** | Tag pairing, unique IDs, doctype, alt text, double quotes |

### 🧩 Unit Tests (npm run test:unit) — 70+ tests

| Category | Tests |
|----------|-------|
| **HTML Structure** | Doctype, charset, viewport, title, lang, balanced tags, unique IDs |
| **Workshop-DIY Elements** | Splash, bismillah, logo, panels, selects, toast, matrix, deco bands |
| **ARIA** | role=dialog, aria-modal, aria-label on panels |
| **CSS** | Braces balance, 9 themes, CSS variables, light-theme, RTL, responsive |
| **JavaScript** | Syntax, APP_VERSION, LANG, all 20+ template functions |
| **i18n** | HTML data-i18n keys match LANG.en entries |
| **Cross-Reference** | JS $('id') calls match HTML IDs |
| **Security** | No eval(), escHtml defined, localStorage try/catch |

### 🌐 E2E Tests (npm run test:e2e) — 25+ tests

| Category | Tests |
|----------|-------|
| **Page Load** | No errors, correct title, splash dismiss (timeout + click) |
| **Themes** | All 8 themes switch, light-theme class, localStorage persist |
| **i18n** | French, Arabic + RTL, back to English, localStorage persist |
| **Panels** | Open/close help, settings, log; Escape key; overlay click |
| **Log** | Entries exist, clear works, filters work |
| **Keyboard** | Tab focus, Escape closes panels |
| **Responsive** | Mobile (375px), tablet (768px), no horizontal scroll |
| **Collapsibles** | Toggle on click |

### ♿ Accessibility (npm run test:a11y) — 10 tests

- All images have alt text
- All buttons have accessible names
- Dialogs have aria-modal + role
- Form inputs have labels
- Single h1 per page
- lang attribute set
- No auto-playing media

### ⚡ Performance (npm run test:perf) — 8 tests

- Page loads under 3 seconds
- DOM < 2000 nodes
- No memory leaks after 20 theme switches
- No event listener leaks after 10 panel cycles
- CSS < 100KB, JS < 200KB
- First Contentful Paint < 1 second

### 🔍 Runtime Checks (npm run test:runtime) — 60+ checks

- File existence (index.html, script.js, style.css)
- HTML: doctype, charset, viewport, tag balance, unique IDs, required elements
- CSS: brace balance, all 9 themes, required variables, responsive, RTL
- JS: syntax, template functions, security (no eval), localStorage safety
- Cross-reference: JS IDs vs HTML IDs, i18n keys consistency
- File sizes within limits

---

## 🏗️ CI/CD Integration

### GitHub Actions

```yaml
name: Test Workshop-DIY App
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20 }
      - run: npm ci
      - run: npm run test:lint
      - run: npm run test:unit:coverage
      - run: npm run test:runtime
      - run: npx playwright install --with-deps
      - run: npm run test:e2e
      - uses: actions/upload-artifact@v4
        if: failure()
        with:
          name: playwright-report
          path: playwright-report/
```

---

## 📏 Coverage Thresholds

Default thresholds in `vitest.config.mjs`:

| Metric | Threshold |
|--------|-----------|
| Statements | 60% |
| Branches | 50% |
| Functions | 50% |
| Lines | 60% |

Adjust in `vitest.config.mjs` → `coverage.thresholds`.

---

## 📄 License

Workshop-DIY — [abourdim](https://github.com/abourdim)
