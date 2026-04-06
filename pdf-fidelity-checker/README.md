# 📄 PDF Fidelity Checker — Workshop DIY v1.0

**Verify your web app is faithful to the original PDF — then generate a new one.**

Built on the [Workshop-DIY](https://github.com/abourdim/tools) template.

---

## 🚀 Quick Start

1. Put all 4 files in the same folder
2. Open `index.html` in a browser
3. Upload a PDF → run checks or generate a web app

No server required for core features. AI features need a proxy (see below).

---

## 📁 Files

| File | Lines | Purpose |
|------|-------|---------|
| `index.html` | 561 | UI — upload zones, dashboard, panels, generator |
| `script.js` | 2,414 | Engine — PDF extraction, diffing, generation, all template features |
| `style.css` | 1,353 | 9 themes, responsive, RTL, animations |
| `manifest.json` | 12 | PWA manifest (auto-loaded on http/https only) |

---

## 🔍 Fidelity Checker

Upload a PDF + provide web content (paste HTML, upload file, or fetch URL):

- **Text Coverage** — % of PDF words found in web app
- **Heading Match** — % of PDF headings present
- **Image Count** — comparison of embedded images
- **Content Diff** — line-by-line added/removed/same
- **Structure Report** — table comparing elements
- **Page Coverage** — per-page breakdown
- **AI Deep Analysis** — semantic comparison via Claude (needs proxy)
- **Test Script Generator** — ready-to-run Playwright, Cypress, Node.js scripts
- **Export** — downloadable HTML fidelity report

---

## 🚀 Web App Generator

Converts any PDF into a full Workshop-DIY web app:

### Template Mode (instant, offline)
- Parses PDF into sections automatically
- Generates `index.html` + `script.js` + `style.css`
- Includes all 20+ template features
- 3 strategies: Faithful / Interactive / Summary
- Download individual files or ZIP

### AI Mode (enhanced, needs proxy)
- Sends content to Claude for smarter structuring
- Better translations, section organization
- Requires a CORS proxy URL

---

## 🎨 Template Features (all included)

| Feature | Description |
|---------|-------------|
| 9 Themes | Mosque Gold, Zellige, Andalus, Riad, Medina, Space, Jungle, Robot + hidden Retro |
| Trilingual i18n | English, Français, العربية with auto RTL |
| Splash Screen | Animated, 2.5s auto-dismiss, tap to skip |
| Activity Log | Typewriter mode, filters, export, time-travel (Ctrl+Z) |
| Sound Effects | Web Audio API — click, success, error + theme melodies |
| Pixel Pet | Footer bot — happy on success, sad on error, sleeps after 60s |
| Konami Code | ↑↑↓↓←→←→BA → Retro CRT theme |
| Matrix Rain | Triple-click logo → Arabic calligraphy rain |
| Morse Code | Long-press log line → status dot blinks morse |
| Whisper Mode | Voice-to-log via Web Speech API (EN/FR/AR) |
| Breathing Guide | Deco bands pulse + dhikr counter (سبحان الله) |
| Ghost Users | Faint cursors from other tabs (localStorage sync) |
| Night Mode | Auto-detects sunset, suggests dark theme |
| Logo Tracker | Magnetic eyes follow cursor |
| Music Reactive | Mic input → deco bands = live equalizer |
| AR Mode | WebXR overlay (if supported) |
| Debug Panel | `?debug=1` → FPS + memory display |
| Shake Report | Shake phone → auto-export JSON bug report |
| App Messaging | Cross-tab communication via localStorage |
| Version Checker | Shows UPDATE badge when new version available |
| Hijri Date | Islamic calendar date in footer |

---

## 🔧 API Proxy Setup

Direct browser calls to `api.anthropic.com` are blocked by CORS when running from `file://`.

**For AI features** (Deep Analysis, AI Chat, AI Generator mode), you need either:

1. **Serve via HTTP** — `python3 -m http.server 8000` then open `http://localhost:8000`
2. **Use a proxy** — Enter your proxy URL in the Generation Mode settings
3. **Run in Claude.ai** — API calls work natively in Claude artifacts

---

## 📄 License

Workshop-DIY — [abourdim](https://github.com/abourdim)
