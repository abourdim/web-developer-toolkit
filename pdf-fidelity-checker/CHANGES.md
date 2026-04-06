# 📋 CHANGES — PDF Fidelity Checker

## v1.0 — 2026-04-06

### 🆕 Initial Release

**Fidelity Checker**
- PDF upload with drag-and-drop (pdf.js v3.11 extraction)
- Web content input: paste HTML, upload file, or fetch URL
- Client-side checks: text coverage, heading match, image count, word ratio
- Line-by-line content diff with color coding
- Structure report table
- Page-by-page coverage breakdown
- AI deep analysis via Claude (semantic comparison)
- Test script generator: Playwright, Cypress, Node.js
- Exportable HTML fidelity report

**Web App Generator**
- Template mode: instant offline generation, no API needed
- AI mode: enhanced generation via Claude proxy
- 3 content strategies: faithful, interactive, summary
- Generates full Workshop-DIY app (index.html + script.js + style.css)
- Live preview in iframe + full-screen preview
- Individual file download + ZIP bundle
- Fidelity check on generated output

**Template Features**
- All 24 Workshop-DIY template features included
- 9 themes (8 visible + Retro via Konami)
- Trilingual i18n (EN/FR/AR) with RTL
- Full activity log with typewriter, filters, export
- All easter eggs: Konami, Matrix rain, Morse code
- All magic features: Ghost users, Pixel pet, Whisper, Breathing+Dhikr
- PWA manifest (http/https only)

**CORS Fixes**
- All API calls routed through configurable proxy
- manifest.json loaded conditionally (JS, http/https only)
- iframe sandbox secured (allow-scripts only)
