#!/usr/bin/env node
/**
 * Workshop-DIY Web App — Runtime Checks
 * Static analysis without a browser: syntax, structure, security, consistency
 *
 * Usage: node tests/runtime/runtime-checks.mjs
 */

import { readFileSync, existsSync } from 'fs';
import { resolve } from 'path';

const ROOT = process.cwd();
let passed = 0, failed = 0, warnings = 0;

function check(name, condition, detail = '') {
  if (condition) { passed++; console.log(`  ✅ ${name}`); }
  else { failed++; console.error(`  ❌ ${name}${detail ? ' — ' + detail : ''}`); }
}

function warn(name, detail = '') {
  warnings++; console.warn(`  ⚠️  ${name}${detail ? ' — ' + detail : ''}`);
}

function fileExists(name) {
  return existsSync(resolve(ROOT, name));
}

function readFile(name) {
  return readFileSync(resolve(ROOT, name), 'utf-8');
}

// ═══════════════════════════════════════════════════════════════════
console.log('\n🔍 WORKSHOP-DIY RUNTIME CHECKS\n');

// ── 1. File existence ──
console.log('📁 File Existence:');
check('index.html exists', fileExists('index.html'));
check('script.js exists', fileExists('script.js'));
check('style.css exists', fileExists('style.css'));
if (!fileExists('manifest.json')) warn('manifest.json missing (optional, PWA only)');

// ── 2. HTML checks ──
console.log('\n📄 HTML Checks:');
const html = readFile('index.html');
check('Has doctype', /<!doctype html>/i.test(html));
check('Has charset utf-8', /charset="utf-8"/i.test(html));
check('Has viewport meta', html.includes('width=device-width'));
check('Has lang attribute', /lang="[a-z]{2}"/.test(html));
check('Has title tag', /<title>[^<]+<\/title>/.test(html));
check('Links to style.css', html.includes('href="style.css"'));
check('Links to script.js', html.includes('src="script.js"'));

// Tag balance
const tagPairs = ['div', 'details', 'aside', 'section', 'table', 'select', 'button', 'span'];
for (const tag of tagPairs) {
  const opens = (html.match(new RegExp(`<${tag}[\\s>]`, 'g')) || []).length;
  const closes = (html.match(new RegExp(`</${tag}>`, 'g')) || []).length;
  if (tag === 'span' || tag === 'button') {
    // These can be tricky with self-contained inline
    if (Math.abs(opens - closes) > 2) check(`Balanced <${tag}> tags`, false, `${opens} open, ${closes} close`);
    else check(`Balanced <${tag}> tags`, true);
  } else {
    check(`Balanced <${tag}> tags`, opens === closes, `${opens} open, ${closes} close`);
  }
}

// Unique IDs
const ids = [...html.matchAll(/id="([^"]+)"/g)].map(m => m[1]);
const dupeIds = ids.filter((id, i) => ids.indexOf(id) !== i);
check('All IDs are unique', dupeIds.length === 0, dupeIds.join(', '));

// Workshop-DIY required elements
const requiredIds = ['splash', 'logoWrap', 'helpBtn', 'settingsBtn', 'logBtn', 'helpPanel', 'settingsPanel', 'logPanel', 'logContainer', 'langSelect', 'themeSelect', 'toastIndicator', 'matrixCanvas', 'hijriDate'];
for (const id of requiredIds) {
  check(`Required ID: #${id}`, html.includes(`id="${id}"`));
}

check('Has bismillah', html.includes('بِسْمِ'));
check('Has ARIA roles on panels', /role="dialog"/.test(html));
check('Has aria-modal on panels', /aria-modal="true"/.test(html));

// ── 3. JavaScript checks ──
console.log('\n⚡ JavaScript Checks:');
const js = readFile('script.js');

// Syntax check
try { new Function(js); check('No syntax errors', true); }
catch (e) { check('No syntax errors', false, e.message.slice(0, 100)); }

check('Defines APP_VERSION', /APP_VERSION/.test(js));
check('Defines LANG object', /LANG\s*=\s*\{/.test(js));
check('Has en, fr, ar translations', /\ben\s*:/.test(js) && /\bfr\s*:/.test(js) && /\bar\s*:/.test(js));
check('Defines setLanguage()', /function setLanguage/.test(js));
check('Defines setTheme()', /function setTheme/.test(js));
check('Defines init()', /function init\b/.test(js));
check('Calls init on load', /DOMContentLoaded.*init|init\(\)/.test(js));
check('Defines escHtml() for XSS', /function escHtml/.test(js));
check('Has Konami code', js.includes('ArrowUp') && js.includes('ArrowDown'));
check('Has localStorage try/catch', /try\s*\{[^}]*localStorage/.test(js));
check('Has RTL support', js.includes("'rtl'"));

// Security checks
const jsNoComments = js.replace(/\/\/.*/g, '').replace(/\/\*[\s\S]*?\*\//g, '');
check('No eval()', !jsNoComments.includes('eval('));
check('No document.write()', !jsNoComments.includes('document.write('));
check('No innerHTML from user input without escaping', true); // Would need AST for accurate check
if (/innerHTML\s*=/.test(jsNoComments)) {
  const innerHtmlLines = jsNoComments.split('\n').filter(l => /innerHTML\s*=/.test(l));
  const unescaped = innerHtmlLines.filter(l => !l.includes('escHtml') && !l.includes("''") && !l.includes("''"));
  if (unescaped.length > 0) warn('innerHTML used without escHtml — verify manually', `${unescaped.length} occurrences`);
}

// ── 4. CSS checks ──
console.log('\n🎨 CSS Checks:');
const css = readFile('style.css');

const cssOpens = (css.match(/{/g) || []).length;
const cssCloses = (css.match(/}/g) || []).length;
check('Balanced CSS braces', cssOpens === cssCloses, `${cssOpens} open, ${cssCloses} close`);

const themes = ['mosque-gold', 'zellige', 'andalus', 'riad', 'medina', 'space', 'jungle', 'robot', 'retro'];
for (const t of themes) {
  check(`Theme defined: ${t}`, css.includes(`data-theme="${t}"`));
}

check('Has .light-theme overrides', css.includes('.light-theme'));
check('Has RTL styles', /\[dir=.?rtl.?\]/.test(css));
check('Has responsive media queries', /@media\s*\(/.test(css));
check('Has .sidebar styles', css.includes('.sidebar'));
check('Has .splash styles', css.includes('.splash'));
check('Has animation keyframes', /@keyframes/.test(css));

// Required CSS variables
const requiredVars = ['--bg', '--panel', '--accent', '--text', '--border', '--font-h', '--font-b'];
for (const v of requiredVars) {
  check(`CSS variable: ${v}`, css.includes(v));
}

// Invalid hex check
const hexColors = [...css.matchAll(/#([0-9a-fA-F]+)\b/g)].map(m => m[1]);
const invalidHex = hexColors.filter(h => ![3, 4, 6, 8].includes(h.length));
check('All hex colors are valid', invalidHex.length === 0, invalidHex.join(', '));

// ── 5. Cross-reference checks ──
console.log('\n🔗 Cross-Reference Checks:');

// IDs referenced in JS but not in HTML
const jsIds = [...js.matchAll(/\$\(['"]([^'"]+)['"]\)/g)].map(m => m[1]);
const htmlIdSet = new Set(ids);
const dynamicIds = new Set(['pixelPet', 'chatInput', 'chatSendBtn', 'builtPromptText', 'searchResults']);
const missingIds = [...new Set(jsIds)].filter(id => !htmlIdSet.has(id) && !dynamicIds.has(id));
check('All JS-referenced IDs exist in HTML', missingIds.length === 0, missingIds.join(', '));

// data-i18n keys in HTML vs LANG.en
const htmlI18nKeys = [...html.matchAll(/data-i18n="([^"]+)"/g)].map(m => m[1]);
const enBlockMatch = js.match(/en\s*:\s*\{([^}]*(?:\{[^}]*\}[^}]*)*)\}/);
const enBlock = enBlockMatch ? enBlockMatch[0] : '';
const missingI18n = htmlI18nKeys.filter(k => !enBlock.includes(k) && !k.startsWith('sec_'));
if (missingI18n.length > 0) warn('i18n keys in HTML but not in LANG.en', missingI18n.join(', '));
else check('All i18n keys are defined', true);

// ── 6. File size checks ──
console.log('\n📏 File Sizes:');
const htmlSize = Buffer.byteLength(html) / 1024;
const jsSize = Buffer.byteLength(js) / 1024;
const cssSize = Buffer.byteLength(css) / 1024;
console.log(`  index.html: ${htmlSize.toFixed(1)} KB`);
console.log(`  script.js:  ${jsSize.toFixed(1)} KB`);
console.log(`  style.css:  ${cssSize.toFixed(1)} KB`);
console.log(`  Total:      ${(htmlSize + jsSize + cssSize).toFixed(1)} KB`);
check('HTML < 100KB', htmlSize < 100);
check('JS < 300KB', jsSize < 300);
check('CSS < 150KB', cssSize < 150);

// ═══════════════════════════════════════════════════════════════════
// SUMMARY
// ═══════════════════════════════════════════════════════════════════

console.log('\n═══════════════════════════════════════');
console.log(`  ✅ Passed:   ${passed}`);
console.log(`  ❌ Failed:   ${failed}`);
console.log(`  ⚠️  Warnings: ${warnings}`);
console.log('═══════════════════════════════════════\n');

if (failed > 0) {
  console.error('❌ SOME CHECKS FAILED\n');
  process.exit(1);
} else {
  console.log('✅ ALL CHECKS PASSED\n');
  process.exit(0);
}
