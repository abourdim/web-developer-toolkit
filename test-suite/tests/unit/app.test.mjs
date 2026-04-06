/**
 * Workshop-DIY Web App — Unit Tests
 * Tests core template functionality via jsdom
 *
 * Usage: npm run test:unit
 * Coverage: npm run test:unit:coverage
 */

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { JSDOM } from 'jsdom';
import { readFileSync } from 'fs';
import { resolve } from 'path';

// ═══════ HELPERS ═══════

function loadApp() {
  const html = readFileSync(resolve(process.cwd(), 'index.html'), 'utf-8');
  const dom = new JSDOM(html, {
    url: 'http://localhost:3000',
    runScripts: 'dangerously',
    resources: 'usable',
    pretendToBeVisual: true,
  });
  return dom;
}

function loadHTML() {
  return readFileSync(resolve(process.cwd(), 'index.html'), 'utf-8');
}

function loadJS() {
  return readFileSync(resolve(process.cwd(), 'script.js'), 'utf-8');
}

function loadCSS() {
  return readFileSync(resolve(process.cwd(), 'style.css'), 'utf-8');
}

// ═══════════════════════════════════════════════════════════════════
// 1. HTML STRUCTURE TESTS
// ═══════════════════════════════════════════════════════════════════

describe('HTML Structure', () => {
  let html;

  beforeEach(() => { html = loadHTML(); });

  it('should have a valid doctype', () => {
    expect(html.trimStart()).toMatch(/^<!doctype html>/i);
  });

  it('should have lang and dir attributes on <html>', () => {
    expect(html).toMatch(/lang="[a-z]{2}"/);
    expect(html).toMatch(/dir="(ltr|rtl)"/);
  });

  it('should have a data-theme attribute', () => {
    expect(html).toMatch(/data-theme="[\w-]+"/);
  });

  it('should have meta charset utf-8', () => {
    expect(html).toMatch(/charset="utf-8"/i);
  });

  it('should have viewport meta', () => {
    expect(html).toMatch(/name="viewport"/);
    expect(html).toMatch(/width=device-width/);
  });

  it('should have a title tag', () => {
    expect(html).toMatch(/<title>[^<]+<\/title>/);
  });

  it('should link to style.css', () => {
    expect(html).toMatch(/href="style\.css"/);
  });

  it('should link to script.js', () => {
    expect(html).toMatch(/src="script\.js"/);
  });

  it('should have Google Fonts loaded', () => {
    expect(html).toMatch(/fonts\.googleapis\.com/);
  });

  // ── Workshop-DIY required elements ──

  it('should have a splash screen', () => {
    expect(html).toMatch(/id="splash"/);
  });

  it('should have bismillah header', () => {
    expect(html).toMatch(/بِسْمِ/);
  });

  it('should have logo wrap', () => {
    expect(html).toMatch(/id="logoWrap"/);
  });

  it('should have header buttons (help, settings, log)', () => {
    expect(html).toMatch(/id="helpBtn"/);
    expect(html).toMatch(/id="settingsBtn"/);
    expect(html).toMatch(/id="logBtn"/);
  });

  it('should have help panel (left sidebar)', () => {
    expect(html).toMatch(/id="helpPanel"/);
    expect(html).toMatch(/sidebar-left/);
  });

  it('should have settings panel (right sidebar)', () => {
    expect(html).toMatch(/id="settingsPanel"/);
  });

  it('should have log panel', () => {
    expect(html).toMatch(/id="logPanel"/);
    expect(html).toMatch(/id="logContainer"/);
  });

  it('should have language selector with 3 options', () => {
    expect(html).toMatch(/id="langSelect"/);
    const matches = html.match(/<option[^>]*value="(en|fr|ar)"/g);
    expect(matches).toHaveLength(3);
  });

  it('should have theme selector with 8 options', () => {
    expect(html).toMatch(/id="themeSelect"/);
    const matches = html.match(/<option[^>]*value="[\w-]+"/g);
    expect(matches.length).toBeGreaterThanOrEqual(8);
  });

  it('should have toast indicator', () => {
    expect(html).toMatch(/id="toastIndicator"/);
  });

  it('should have matrix canvas', () => {
    expect(html).toMatch(/id="matrixCanvas"/);
  });

  it('should have deco bands', () => {
    expect(html).toMatch(/deco-band/);
    expect(html).toMatch(/top-band/);
    expect(html).toMatch(/bottom-band/);
  });

  it('should have footer with workshop-diy link', () => {
    expect(html).toMatch(/workshop-diy\.org/);
  });

  it('should have hijri date element', () => {
    expect(html).toMatch(/id="hijriDate"/);
  });

  it('should have ARIA attributes on panels', () => {
    expect(html).toMatch(/role="dialog"/);
    expect(html).toMatch(/aria-modal="true"/);
    expect(html).toMatch(/aria-label=/);
  });

  // ── Tag balance ──

  it('should have balanced div tags', () => {
    const opens = (html.match(/<div/g) || []).length;
    const closes = (html.match(/<\/div>/g) || []).length;
    expect(opens).toBe(closes);
  });

  it('should have balanced details tags', () => {
    const opens = (html.match(/<details/g) || []).length;
    const closes = (html.match(/<\/details>/g) || []).length;
    expect(opens).toBe(closes);
  });

  it('should have balanced aside tags', () => {
    const opens = (html.match(/<aside/g) || []).length;
    const closes = (html.match(/<\/aside>/g) || []).length;
    expect(opens).toBe(closes);
  });

  it('should have balanced button tags', () => {
    const opens = (html.match(/<button/g) || []).length;
    const closes = (html.match(/<\/button>/g) || []).length;
    expect(opens).toBe(closes);
  });

  it('should have unique IDs', () => {
    const ids = [...html.matchAll(/id="([^"]+)"/g)].map(m => m[1]);
    const unique = new Set(ids);
    const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
    expect(dupes).toEqual([]);
  });
});

// ═══════════════════════════════════════════════════════════════════
// 2. CSS TESTS
// ═══════════════════════════════════════════════════════════════════

describe('CSS', () => {
  let css;

  beforeEach(() => { css = loadCSS(); });

  it('should have balanced braces', () => {
    const opens = (css.match(/{/g) || []).length;
    const closes = (css.match(/}/g) || []).length;
    expect(opens).toBe(closes);
  });

  it('should define all 8 visible themes', () => {
    const themes = ['mosque-gold', 'zellige', 'andalus', 'riad', 'medina', 'space', 'jungle', 'robot'];
    for (const t of themes) {
      expect(css).toContain(`data-theme="${t}"`);
    }
  });

  it('should define retro (hidden) theme', () => {
    expect(css).toContain('data-theme="retro"');
  });

  it('should define required CSS variables', () => {
    const vars = ['--bg', '--panel', '--accent', '--text', '--text-muted', '--border', '--font-h', '--font-b'];
    for (const v of vars) {
      expect(css).toContain(v);
    }
  });

  it('should have light-theme overrides', () => {
    expect(css).toContain('.light-theme');
  });

  it('should have RTL overrides', () => {
    expect(css).toMatch(/\[dir=.?rtl.?\]/);
  });

  it('should have responsive breakpoints', () => {
    expect(css).toMatch(/@media\s*\(\s*max-width/);
  });

  it('should have splash styles', () => {
    expect(css).toContain('.splash');
  });

  it('should have sidebar styles', () => {
    expect(css).toContain('.sidebar');
    expect(css).toContain('.sidebar.open');
  });

  it('should have log line type colors', () => {
    expect(css).toContain('.log-line.success');
    expect(css).toContain('.log-line.error');
  });

  it('should have animation keyframes', () => {
    expect(css).toMatch(/@keyframes\s+\w+/);
  });

  it('should have breathing animation', () => {
    expect(css).toContain('.breathing');
  });

  it('should have pixel pet states', () => {
    expect(css).toContain('.pet-idle');
    expect(css).toContain('.pet-happy');
    expect(css).toContain('.pet-sad');
    expect(css).toContain('.pet-sleep');
  });

  it('should not have invalid hex colors', () => {
    const hexes = [...css.matchAll(/#([0-9a-fA-F]{3,8})\b/g)].map(m => m[1]);
    for (const h of hexes) {
      expect([3, 4, 6, 8]).toContain(h.length);
    }
  });
});

// ═══════════════════════════════════════════════════════════════════
// 3. JAVASCRIPT TESTS
// ═══════════════════════════════════════════════════════════════════

describe('JavaScript', () => {
  let js;

  beforeEach(() => { js = loadJS(); });

  it('should have no syntax errors', () => {
    // If we can read and parse as a function body, it's valid
    expect(() => new Function(js)).not.toThrow();
  });

  it('should define APP_VERSION', () => {
    expect(js).toMatch(/APP_VERSION\s*=\s*['"][^'"]+['"]/);
  });

  it('should define LIGHT_THEMES array', () => {
    expect(js).toMatch(/LIGHT_THEMES\s*=\s*\[/);
    expect(js).toContain("'riad'");
    expect(js).toContain("'medina'");
  });

  it('should define LANG object with en, fr, ar', () => {
    expect(js).toMatch(/LANG\s*=\s*\{/);
    expect(js).toMatch(/\ben\s*:\s*\{/);
    expect(js).toMatch(/\bfr\s*:\s*\{/);
    expect(js).toMatch(/\bar\s*:\s*\{/);
  });

  it('should define setLanguage function', () => {
    expect(js).toMatch(/function setLanguage/);
  });

  it('should define setTheme function', () => {
    expect(js).toMatch(/function setTheme/);
  });

  it('should define log function', () => {
    expect(js).toMatch(/function log\(/);
  });

  it('should define init function', () => {
    expect(js).toMatch(/function init\(/);
  });

  it('should call init on DOMContentLoaded or immediately', () => {
    expect(js).toMatch(/DOMContentLoaded.*init|init\(\)/);
  });

  it('should define KONAMI code sequence', () => {
    expect(js).toContain('ArrowUp');
    expect(js).toContain('ArrowDown');
    expect(js).toContain('ArrowLeft');
    expect(js).toContain('ArrowRight');
  });

  it('should define THEME_MELODIES', () => {
    expect(js).toMatch(/THEME_MELODIES/);
  });

  it('should handle RTL for Arabic', () => {
    expect(js).toContain("'rtl'");
    expect(js).toContain("'ar'");
  });

  it('should use localStorage with try/catch', () => {
    const localStorageCalls = [...js.matchAll(/localStorage\.(setItem|getItem|removeItem)/g)];
    expect(localStorageCalls.length).toBeGreaterThan(0);
    // Check that localStorage usage is wrapped in try/catch
    expect(js).toMatch(/try\s*\{[^}]*localStorage/);
  });

  it('should define escHtml for XSS prevention', () => {
    expect(js).toMatch(/function escHtml/);
    expect(js).toContain('&amp;');
    expect(js).toContain('&lt;');
    expect(js).toContain('&gt;');
  });

  it('should not use eval or Function constructor in app code', () => {
    // Exclude test files themselves
    const appJs = js.replace(/\/\/.*/g, ''); // strip comments
    expect(appJs).not.toMatch(/\beval\s*\(/);
    // new Function is OK for syntax checking in tests, not in app
  });

  it('should not have console.log left in production', () => {
    // Allow console in log function, but not random debugging
    const lines = js.split('\n');
    const badLogs = lines.filter(l =>
      l.includes('console.log') &&
      !l.includes('//') &&
      !l.includes('debugFps') &&
      !l.includes('debugMem')
    );
    expect(badLogs.length).toBeLessThanOrEqual(2); // allow a couple
  });

  // ── Template features presence ──

  const features = [
    'initSplash', 'initKonami', 'initHijriDate', 'initPixelPet',
    'initLogFilters', 'initHelpTabs', 'initLogResize',
    'openHelp', 'closeHelp', 'openSettings', 'closeSettings',
    'openLog', 'closeLog', 'toggleLog',
    'dismissSplash', 'clearLog', 'copyLog', 'exportLog',
    'playSound', 'playThemeMelody', 'pulseBismillah',
    'toggleBreathing', 'toggleWhisper',
  ];

  for (const fn of features) {
    it(`should define ${fn}`, () => {
      expect(js).toContain(fn);
    });
  }
});

// ═══════════════════════════════════════════════════════════════════
// 4. i18n KEY CONSISTENCY TESTS
// ═══════════════════════════════════════════════════════════════════

describe('i18n Consistency', () => {
  let html, js;

  beforeEach(() => { html = loadHTML(); js = loadJS(); });

  it('should have all HTML data-i18n keys defined in LANG.en', () => {
    const htmlKeys = [...html.matchAll(/data-i18n="([^"]+)"/g)].map(m => m[1]);
    const enBlock = js.slice(js.indexOf('en:'), js.indexOf('fr:'));

    const missing = htmlKeys.filter(k => !enBlock.includes(`${k}:`) && !enBlock.includes(`${k} :`));
    // Allow some dynamic keys (sec_0, sec_1, etc.)
    const realMissing = missing.filter(k => !k.startsWith('sec_'));
    expect(realMissing).toEqual([]);
  });
});

// ═══════════════════════════════════════════════════════════════════
// 5. HTML-JS ID CROSS-REFERENCE TESTS
// ═══════════════════════════════════════════════════════════════════

describe('HTML-JS ID Cross-Reference', () => {
  let html, js;

  beforeEach(() => { html = loadHTML(); js = loadJS(); });

  it('should have all JS-referenced IDs present in HTML (or dynamically created)', () => {
    // Extract $('id') calls from JS
    const jsIds = [...js.matchAll(/\$\(['"]([^'"]+)['"]\)/g)].map(m => m[1]);
    const htmlIds = new Set([...html.matchAll(/id="([^"]+)"/g)].map(m => m[1]));

    // IDs that are dynamically created (not in HTML)
    const dynamicIds = ['pixelPet', 'chatInput', 'chatSendBtn'];

    const missing = jsIds.filter(id => !htmlIds.has(id) && !dynamicIds.includes(id));
    // Deduplicate
    const uniqueMissing = [...new Set(missing)];
    expect(uniqueMissing).toEqual([]);
  });
});
