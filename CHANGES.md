# 📋 CHANGES — Web Developer Toolkit

## v1.0 — 2026-04-06

### 🆕 Initial Release

#### 📄 PDF Fidelity Checker
- PDF upload with drag-and-drop (pdf.js v3.11)
- Web content input: paste HTML, upload file, fetch URL
- Client-side checks: text coverage, heading match, image count, word ratio
- Line-by-line content diff with color coding
- Structure report table + page-by-page coverage
- AI deep analysis via Claude (proxy-based, CORS-safe)
- Test script generator: Playwright, Cypress, Node.js
- Web app generator (template mode + AI mode)
  - Smart content parser: detects code blocks, skips boilerplate
  - 3 strategies: faithful, interactive, summary
  - Full Workshop-DIY output with all features
  - ZIP download (pure JS, no dependencies)
- Exportable HTML fidelity report
- All 24 Workshop-DIY template features

#### 📖 Prompt Field Guide
- 24 prompts across 6 categories
- Each card: copy-paste prompt, "Why This Works", Before/After, tier rating
- Category filter navigation
- Interactive Prompt Builder (8 tasks × 8 languages × 3 detail levels)
- Magazine/editorial typography (Playfair Display + Source Serif)
- All Workshop-DIY template features

#### 🧪 Test Suite
- 71 Vitest unit tests (jsdom)
- 29 Playwright E2E tests (4 browsers)
- 9 accessibility tests (WCAG AA)
- 7 performance tests (load time, memory, FCP)
- 50 Node.js runtime checks (static analysis)
- 47 browser-based checks (standalone HTML runner, no npm)
- ESLint config (30+ rules)
- Stylelint config (CSS validation)
- HTMLHint config (tag pairing, unique IDs)
- Coverage thresholds: 60% statements, 50% branches

#### 🏠 Landing Page
- Links to all 3 apps
- Workshop-DIY styled cards with stats
- Hijri date in footer
- Responsive, single-file, no dependencies
