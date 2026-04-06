# 🤝 Contributing to Web Developer Toolkit

Thanks for your interest in contributing!

## 📏 Conventions

This project follows [Workshop-DIY](https://github.com/abourdim/tools) conventions:

- **No frameworks** — vanilla HTML, CSS, JS only
- **3 files per app** — `index.html` + `script.js` + `style.css`
- **Fonts** — Google Fonts: Amiri, Righteous, Tajawal, Bangers, Orbitron
- **Bismillah** — always present, discreet, top centered
- **9 themes** — 6 dark + 2 light + 1 hidden (Retro via Konami)
- **Trilingual** — EN, FR, AR with auto RTL
- **All template features** — splash, log, panels, sound, pixel pet, etc.

## 🛠️ Development

```bash
# Clone
git clone https://github.com/abourdim/web-developer-toolkit.git
cd web-developer-toolkit

# Serve
python3 -m http.server 3000

# Test (browser-only, no npm)
# Open http://localhost:3000/test-suite/test-runner.html

# Test (full, with npm)
cd test-suite
npm install
npm test
```

## ✅ Before Submitting

1. Run the test suite and ensure all tests pass
2. Check your changes with the linter: `npm run test:lint`
3. Verify all 3 apps still work on mobile (375px viewport)
4. Test with at least 2 themes (one dark, one light)
5. Test with Arabic language (RTL layout)

## 📝 Commit Messages

Use clear, descriptive commit messages:

```
feat(fidelity): add image comparison to dashboard
fix(guide): copy button not working on mobile Safari
test: add E2E tests for theme persistence
docs: update README with CI/CD instructions
```

## 🐛 Reporting Issues

Include:
- Which app (Fidelity Checker / Field Guide / Test Suite)
- Browser + version
- Steps to reproduce
- Expected vs. actual behavior
- Console errors (if any)

## 📄 License

By contributing, you agree that your contributions will be licensed under the MIT License.
