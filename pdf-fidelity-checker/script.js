/**
 * PDF Fidelity Checker — Workshop DIY v1.0
 * Based on Workshop-DIY Template v1.2
 * Themes · i18n · RTL · Log · Toast · Status · Panels · Sound
 * + PDF extraction · Content diff · Coverage · AI analysis · Test generation
 */

const $ = id => document.getElementById(id);
const APP_VERSION = '1.0';
const LIGHT_THEMES = ['riad', 'medina'];

/* ═══════ LOGO SVG ═══════ */

const LOGO_SVG = `<svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:44px;height:44px">
<rect x="4" y="4" width="52" height="52" rx="12" stroke="currentColor" stroke-width="2.5" fill="none"/>
<path d="M16 18h28M16 28h20M16 38h24" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
<circle cx="44" cy="42" r="8" stroke="currentColor" stroke-width="2" fill="none"/>
<path d="M42 42l2 2 4-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

const FOOTER_ICON = 'data:image/svg+xml;base64,' + btoa(LOGO_SVG.replace('currentColor', '#888'));

/* ═══════ i18n ═══════ */

const LANG = {
  en: {
    title: 'PDF Fidelity Checker', subtitle: '📄 extract · 🔍 compare · ✅ verify',
    disconnected: 'No PDF loaded', connected: 'PDF loaded',
    mainSection: 'Source Files', mainDesc: 'Upload your PDF and provide the web app to compare',
    sectionA: 'Section A', sectionB: 'Section B', sectionDash: 'Fidelity Dashboard',
    activityLog: '📜 Activity Log', eventsMsg: 'Events & messages',
    clear: 'Clear', copy: 'Copy', theme: 'Theme',
    settings: '⚙️ Settings', language: 'Language',
    help: '❓ Help', faq: 'FAQ', howto: 'How-To', wiki: 'Wiki',
    faq_q1: 'What does this tool do?', faq_a1: 'It compares a PDF against a web app to verify faithful conversion — text, headings, images, structure.',
    faq_q2: 'What checks run client-side?', faq_a2: 'Text extraction, word counting, heading matching, image counting, and content diffing all run locally.',
    faq_q3: 'What does AI Deep Analysis do?', faq_a3: 'Sends both contents to Claude for semantic comparison — catches paraphrased text and meaning changes.',
    faq_q4: 'Is my data private?', faq_a4: 'Client-side checks are 100% local. AI analysis uses Anthropic\'s API.',
    howto_1: 'Upload your source PDF file.',
    howto_2: 'Provide the web app (paste HTML, URL, or upload).',
    howto_3: 'Click "Run Fidelity Check" for instant analysis.',
    howto_4: 'Use "Deep Analysis (AI)" for semantic comparison.',
    wiki_themes_title: '🎨 Themes', wiki_themes: '8 built-in themes: 6 dark + 2 light Islamic themes.',
    wiki_i18n_title: '🌐 Languages', wiki_i18n: 'Trilingual: English, Français, العربية with auto RTL.',
    wiki_log_title: '📜 Activity Log', wiki_log: 'Timestamped, color-coded log with filters and export.',
    wiki_privacy_title: '🔒 Privacy', wiki_privacy: 'Local-first. Client-side checks send nothing. AI uses Anthropic API.',
    working: 'Working…',
    t_mosque: 'Mosque', t_zellige: 'Zellige', t_andalus: 'Andalus',
    t_riad: 'Riad', t_medina: 'Medina',
    t_space: 'Space', t_jungle: 'Jungle', t_robot: 'Robot',
    ready: '🚀 PDF Fidelity Checker ready!',
    logCleared: 'Log cleared', copied: 'Copied!', copyFail: 'Copy failed',
    export: 'Export', filterAll: 'All',
    soundEffects: '🔊 Sound effects',
    whisperMode: 'Whisper mode', breathingGuide: 'Breathing guide', dhikrTap: 'Tap',
    musicMode: 'Music reactive', chatPlaceholder: 'Talk to the robot...',
    splashHint: 'tap to skip', newVersion: 'UPDATE',
    langChanged: '🌐 Language → English',
    themeChanged: '🎨 Theme →',
    uploadPdf: 'Drop your PDF here or click to browse',
  },
  fr: {
    title: 'Vérificateur PDF', subtitle: '📄 extraire · 🔍 comparer · ✅ vérifier',
    disconnected: 'Aucun PDF', connected: 'PDF chargé',
    mainSection: 'Fichiers sources', mainDesc: 'Téléversez votre PDF et fournissez l\'app web à comparer',
    sectionDash: 'Tableau de fidélité',
    activityLog: '📜 Journal', eventsMsg: 'Événements & messages',
    clear: 'Effacer', copy: 'Copier', theme: 'Thème',
    settings: '⚙️ Paramètres', language: 'Langue',
    help: '❓ Aide', faq: 'FAQ', howto: 'Guide', wiki: 'Wiki',
    faq_q1: 'Que fait cet outil ?', faq_a1: 'Il compare un PDF à une app web pour vérifier la fidélité — texte, titres, images, structure.',
    faq_q2: 'Quels tests sont locaux ?', faq_a2: 'Extraction, comptage, correspondance de titres, images et diff sont 100% locaux.',
    faq_q3: 'Que fait l\'analyse IA ?', faq_a3: 'Envoie les contenus à Claude pour comparaison sémantique — détecte les paraphrases et changements de sens.',
    faq_q4: 'Mes données sont privées ?', faq_a4: 'Tests locaux = 100% privé. L\'analyse IA utilise l\'API Anthropic.',
    howto_1: 'Téléversez votre fichier PDF.', howto_2: 'Fournissez l\'app web (coller HTML, URL ou fichier).',
    howto_3: 'Cliquez "Vérifier" pour l\'analyse instantanée.', howto_4: 'Utilisez "Analyse IA" pour la comparaison sémantique.',
    working: 'En cours…',
    t_mosque: 'Mosquée', t_zellige: 'Zellige', t_andalus: 'Andalous',
    t_riad: 'Riad', t_medina: 'Médina',
    t_space: 'Espace', t_jungle: 'Jungle', t_robot: 'Robot',
    ready: '🚀 Vérificateur PDF prêt !',
    logCleared: 'Journal effacé', copied: 'Copié !', copyFail: 'Échec de copie',
    export: 'Exporter', filterAll: 'Tout',
    soundEffects: '🔊 Effets sonores',
    whisperMode: 'Mode murmure', breathingGuide: 'Guide respiration', dhikrTap: 'Tap',
    musicMode: 'Mode musical', chatPlaceholder: 'Parle au robot...',
    splashHint: 'appuyez pour passer', newVersion: 'MAJ',
    langChanged: '🌐 Langue → Français', themeChanged: '🎨 Thème →',
    uploadPdf: 'Déposez votre PDF ici ou cliquez',
  },
  ar: {
    title: 'مدقق دقة PDF', subtitle: '📄 استخراج · 🔍 مقارنة · ✅ تحقق',
    disconnected: 'لا يوجد PDF', connected: 'PDF محمّل',
    mainSection: 'الملفات المصدر', mainDesc: 'ارفع ملف PDF وقدّم تطبيق الويب للمقارنة',
    sectionDash: 'لوحة الدقة',
    activityLog: 'سجل النشاط', eventsMsg: 'الأحداث والرسائل',
    clear: 'مسح', copy: 'نسخ', theme: 'المظهر',
    settings: '⚙️ الإعدادات', language: 'اللغة',
    help: '❓ مساعدة', faq: 'أسئلة شائعة', howto: 'كيف تستخدم', wiki: 'ويكي',
    faq_q1: 'ماذا يفعل هذا التطبيق؟', faq_a1: 'يقارن PDF بتطبيق ويب للتحقق من الدقة — نص، عناوين، صور، هيكل.',
    faq_q2: 'ما الفحوصات المحلية؟', faq_a2: 'استخراج النص والعدّ ومطابقة العناوين والصور والمقارنة كلها محلية.',
    faq_q3: 'ماذا يفعل التحليل بالذكاء الاصطناعي؟', faq_a3: 'يرسل المحتويين إلى Claude للمقارنة الدلالية.',
    faq_q4: 'هل بياناتي خاصة؟', faq_a4: 'الفحوصات المحلية خاصة 100%. تحليل الذكاء الاصطناعي يستخدم API Anthropic.',
    howto_1: 'ارفع ملف PDF المصدر.',
    howto_2: 'قدّم تطبيق الويب (لصق HTML أو رابط أو ملف).',
    howto_3: 'انقر "فحص الدقة" للتحليل الفوري.',
    howto_4: 'استخدم "تحليل ذكي" للمقارنة الدلالية.',
    working: 'جارٍ…',
    t_mosque: 'مسجد', t_zellige: 'زليج', t_andalus: 'أندلس',
    t_riad: 'رياض', t_medina: 'مدينة',
    t_space: 'فضاء', t_jungle: 'أدغال', t_robot: 'روبوت',
    ready: '🚀 مدقق الدقة جاهز!',
    logCleared: 'تم مسح السجل', copied: 'تم النسخ!', copyFail: 'فشل النسخ',
    export: 'تصدير', filterAll: 'الكل',
    soundEffects: '🔊 مؤثرات صوتية',
    whisperMode: 'وضع الهمس', breathingGuide: 'دليل التنفس', dhikrTap: 'اضغط',
    musicMode: 'تفاعل موسيقي', chatPlaceholder: 'تحدث مع الروبوت...',
    splashHint: 'انقر للتخطي', newVersion: 'تحديث',
    langChanged: '🌐 اللغة ← العربية', themeChanged: '🎨 المظهر ←',
    uploadPdf: 'أسقط ملف PDF هنا أو انقر للتصفح',
  }
};

let currentLang = 'en';

function setLanguage(lang) {
  currentLang = lang;
  const s = LANG[lang];
  if (!s) return;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.dataset.i18n;
    if (s[k] != null) el.textContent = s[k];
  });
  document.querySelectorAll('[data-i18n-opt]').forEach(opt => {
    const k = opt.dataset.i18nOpt;
    if (s[k] != null) opt.textContent = s[k];
  });
  document.title = `${s.title} — Workshop DIY`;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.lang = lang;
  const sel = $('langSelect');
  if (sel) sel.value = lang;
  try { localStorage.setItem('wdiy-lang', lang); } catch {}
  log(s.langChanged, 'info');
}

/* ═══════ THEMES ═══════ */

function setTheme(name) {
  document.documentElement.dataset.theme = name;
  document.documentElement.classList.toggle('light-theme', LIGHT_THEMES.includes(name));
  const sel = $('themeSelect');
  if (sel) sel.value = name;
  const s = LANG[currentLang];
  const label = s['t_' + name] || name;
  try { localStorage.setItem('wdiy-theme', name); } catch {}
  playThemeMelody(name);
  log(`${s.themeChanged} ${label}`, 'info');
}

/* ═══════ SOUND ═══════ */

const AudioCtx = window.AudioContext || window.webkitAudioContext;
let audioCtx = null;
let soundEnabled = false;

function playSound(type) {
  if (!soundEnabled) return;
  if (!audioCtx) audioCtx = new AudioCtx();
  const t = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain); gain.connect(audioCtx.destination);
  if (type === 'click') { osc.frequency.value = 800; gain.gain.value = 0.04; osc.start(t); osc.stop(t + 0.05); }
  else if (type === 'success') {
    osc.frequency.value = 523; gain.gain.value = 0.06;
    osc.start(t); osc.stop(t + 0.15);
    const o2 = audioCtx.createOscillator(), g2 = audioCtx.createGain();
    o2.connect(g2); g2.connect(audioCtx.destination);
    o2.frequency.value = 659; g2.gain.value = 0.06;
    o2.start(t + 0.12); o2.stop(t + 0.25);
  }
  else if (type === 'error') { osc.type = 'sawtooth'; osc.frequency.value = 150; gain.gain.value = 0.05; osc.start(t); osc.stop(t + 0.2); }
}

/* ═══════ LOG ═══════ */

let logContainer;
let typewriterEnabled = true;

function log(msg, type = 'info') {
  if (!logContainer) logContainer = $('logContainer');
  if (!logContainer) return;
  const d = document.createElement('div');
  d.className = `log-line ${type}`;
  const fullText = `[${new Date().toLocaleTimeString()}] ${msg}`;
  if (typewriterEnabled) {
    logContainer.appendChild(d);
    typewriterAppend(d, fullText);
  } else {
    d.textContent = fullText;
    logContainer.appendChild(d);
  }
  logContainer.scrollTop = logContainer.scrollHeight;
  if (type === 'success') { playSound('success'); pulseBismillah('success'); setPetState('happy'); }
  else if (type === 'error') { playSound('error'); pulseBismillah('error'); setPetState('sad'); }
  logWithHistory(msg, type);
  applyLogFilter();
  resetPetSleep();
}

function clearLog() {
  if (!logContainer) logContainer = $('logContainer');
  if (logContainer) logContainer.innerHTML = '';
  log(LANG[currentLang].logCleared);
}

async function copyLog() {
  if (!logContainer) logContainer = $('logContainer');
  if (!logContainer) return;
  const t = Array.from(logContainer.children).map(d => d.textContent).join('\n');
  try { await navigator.clipboard.writeText(t); log(LANG[currentLang].copied, 'success'); }
  catch { log(LANG[currentLang].copyFail, 'error'); }
}

/* ═══════ TOAST ═══════ */

let toastTimer = null;

function showToast(msg, autoHideMs = 0) {
  const el = $('toastIndicator'), t = $('toastMessage');
  if (el && t) { t.textContent = msg || LANG[currentLang].working; el.style.display = 'block'; }
  if (toastTimer) clearTimeout(toastTimer);
  if (autoHideMs > 0) toastTimer = setTimeout(hideToast, autoHideMs);
}

function hideToast() {
  const el = $('toastIndicator');
  if (el) el.style.display = 'none';
  if (toastTimer) { clearTimeout(toastTimer); toastTimer = null; }
}

/* ═══════ STATUS ═══════ */

function setStatus(connected) {
  const pill = $('statusPill'), txt = $('statusText'), s = LANG[currentLang];
  if (txt) txt.textContent = connected ? s.connected : s.disconnected;
  if (pill) pill.classList.toggle('connected', connected);
}

/* ═══════ SPLASH ═══════ */

let splashTimer;
function dismissSplash() {
  const s = $('splash');
  if (!s) return;
  s.classList.add('hidden');
  if (splashTimer) clearTimeout(splashTimer);
  setTimeout(() => s.remove(), 600);
  playSound('click');
}
function initSplash() {
  const s = $('splash');
  if (!s) return;
  const sl = $('splashLogo');
  if (sl) sl.innerHTML = LOGO_SVG;
  splashTimer = setTimeout(dismissSplash, 2500);
}

/* ═══════ LOG FILTERS ═══════ */

let activeLogFilter = 'all';

function initLogFilters() {
  document.querySelectorAll('.log-filter').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.log-filter').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeLogFilter = btn.dataset.filter;
      applyLogFilter();
      playSound('click');
    });
  });
}

function applyLogFilter() {
  if (!logContainer) logContainer = $('logContainer');
  if (!logContainer) return;
  Array.from(logContainer.children).forEach(line => {
    if (activeLogFilter === 'all') { line.style.display = ''; return; }
    line.style.display = line.classList.contains(activeLogFilter) ? '' : 'none';
  });
}

/* ═══════ EXPORT LOG ═══════ */

function exportLog() {
  if (!logContainer) logContainer = $('logContainer');
  if (!logContainer) return;
  const text = Array.from(logContainer.children).map(d => d.textContent).join('\n');
  const blob = new Blob([text], { type: 'text/plain' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
  a.download = `fidelity-log-${new Date().toISOString().slice(0,10)}.txt`;
  a.click(); URL.revokeObjectURL(a.href);
  log(LANG[currentLang].copied, 'success');
}

/* ═══════ BISMILLAH HEARTBEAT ═══════ */

function pulseBismillah(type) {
  const bism = document.querySelector('.bismillah');
  if (!bism) return;
  bism.classList.remove('pulse-success', 'pulse-error');
  void bism.offsetWidth;
  bism.classList.add(type === 'error' ? 'pulse-error' : 'pulse-success');
  setTimeout(() => bism.classList.remove('pulse-success', 'pulse-error'), 700);
}

/* ═══════ TYPEWRITER ═══════ */

async function typewriterAppend(element, text) {
  element.classList.add('typing');
  element.textContent = '';
  for (let i = 0; i < text.length; i++) {
    element.textContent += text[i];
    if (element.parentElement) element.parentElement.scrollTop = element.parentElement.scrollHeight;
    await sleep(8 + Math.random() * 12);
  }
  element.classList.remove('typing');
}

/* ═══════ HELPER ═══════ */

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

/* ═══════ LOG HISTORY + TIME TRAVEL ═══════ */

const logHistory = [];
function logWithHistory(msg, type) { logHistory.push({ msg, type, ts: Date.now() }); }

function initTimeTravel() {
  document.addEventListener('keydown', e => {
    if (e.ctrlKey && e.key === 'z') {
      const panel = $('logPanel');
      if (!panel || !panel.classList.contains('open')) return;
      e.preventDefault();
      if (!logContainer) logContainer = $('logContainer');
      if (logContainer && logContainer.lastChild) { logContainer.removeChild(logContainer.lastChild); logHistory.pop(); playSound('click'); }
    }
  });
}

/* ═══════ HIJRI DATE ═══════ */

function initHijriDate() {
  const el = $('hijriDate');
  if (!el) return;
  try {
    const h = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date());
    if (h) el.textContent = h;
  } catch {}
}

/* ═══════ KONAMI ═══════ */

const KONAMI = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
let konamiIdx = 0;
function initKonami() {
  document.addEventListener('keydown', e => {
    if (e.key === KONAMI[konamiIdx]) { konamiIdx++; if (konamiIdx === KONAMI.length) { konamiIdx = 0; setTheme('retro'); log('🕹️ KONAMI CODE — RETRO!', 'success'); } }
    else konamiIdx = 0;
  });
}

/* ═══════ MORSE CODE LOG ═══════ */

const MORSE = {'a':'.-','b':'-...','c':'-.-.','d':'-..','e':'.','f':'..-.','g':'--.','h':'....','i':'..','j':'.---','k':'-.-','l':'.-..','m':'--','n':'-.','o':'---','p':'.--.','q':'--.-','r':'.-.','s':'...','t':'-','u':'..-','v':'...-','w':'.--','x':'-..-','y':'-.--','z':'--..','0':'-----','1':'.----','2':'..---','3':'...--','4':'....-','5':'.....','6':'-....','7':'--...','8':'---..','9':'----.',' ':'/'};
let morseActive = false;
async function blinkMorse(text) {
  if (morseActive) return; morseActive = true;
  const dot = document.querySelector('.status-dot');
  if (!dot) { morseActive = false; return; }
  const morse = text.toLowerCase().split('').map(c => MORSE[c] || '').join(' ');
  for (const ch of morse) {
    if (!morseActive) break;
    if (ch === '.') { dot.style.background = '#33ff33'; dot.style.boxShadow = '0 0 8px #33ff33'; await sleep(100); }
    else if (ch === '-') { dot.style.background = '#33ff33'; dot.style.boxShadow = '0 0 8px #33ff33'; await sleep(300); }
    else if (ch === '/') { await sleep(400); continue; }
    else if (ch === ' ') { await sleep(200); continue; }
    dot.style.background = ''; dot.style.boxShadow = ''; await sleep(100);
  }
  dot.style.background = ''; dot.style.boxShadow = ''; morseActive = false;
}
function initMorseLog() {
  let mt = null;
  document.addEventListener('mousedown', e => { const l = e.target.closest('.log-line'); if (l) mt = setTimeout(() => blinkMorse(l.textContent.replace(/\[.*?\]\s*/g, '')), 600); });
  document.addEventListener('mouseup', () => { if (mt) { clearTimeout(mt); mt = null; } });
}

/* ═══════ MATRIX RAIN ═══════ */

let matrixRunning = false, matrixAnim = null;
const ARABIC_CHARS = 'بسمالرحنيوكلتعدفقثصضطظغشزخجذأؤئإءةىآ٠١٢٣٤٥٦٧٨٩';
function toggleMatrix() {
  const canvas = $('matrixCanvas');
  if (!canvas) return;
  if (matrixRunning) { matrixRunning = false; cancelAnimationFrame(matrixAnim); canvas.classList.remove('active'); return; }
  matrixRunning = true; canvas.classList.add('active');
  const ctx = canvas.getContext('2d');
  canvas.width = innerWidth; canvas.height = innerHeight;
  const cols = Math.floor(canvas.width / 16), drops = Array(cols).fill(1);
  (function draw() {
    if (!matrixRunning) return;
    ctx.fillStyle = 'rgba(0,0,0,0.05)'; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#33ff33';
    ctx.font = '14px Amiri, serif';
    for (let i = 0; i < drops.length; i++) {
      ctx.fillText(ARABIC_CHARS[Math.floor(Math.random() * ARABIC_CHARS.length)], i * 16, drops[i] * 16);
      if (drops[i] * 16 > canvas.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
    matrixAnim = requestAnimationFrame(draw);
  })();
}
function initMatrixTrigger() {
  const logo = $('logoWrap'); if (!logo) return;
  let c = 0, t = null; logo.style.cursor = 'pointer';
  logo.addEventListener('click', () => { c++; if (t) clearTimeout(t); if (c >= 3) { c = 0; toggleMatrix(); } else t = setTimeout(() => c = 0, 500); });
}

/* ═══════ MUSICAL THEMES ═══════ */

const THEME_MELODIES = {
  'mosque-gold':[330,392,523],'zellige':[440,523,659],'andalus':[294,370,440],'space':[523,659,784],
  'jungle':[262,330,392],'robot':[440,554,659],'riad':[349,440,523],'medina':[294,349,440],'retro':[523,262,523]
};
function playThemeMelody(name) {
  if (!soundEnabled) return;
  if (!audioCtx) audioCtx = new AudioCtx();
  const notes = THEME_MELODIES[name]; if (!notes) return;
  const t = audioCtx.currentTime;
  notes.forEach((freq, i) => {
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.connect(g); g.connect(audioCtx.destination); o.type = 'sine'; o.frequency.value = freq;
    g.gain.value = 0.06; g.gain.exponentialRampToValueAtTime(0.001, t + 0.2 + i * 0.15 + 0.15);
    o.start(t + i * 0.15); o.stop(t + i * 0.15 + 0.2);
  });
}

/* ═══════ BREATHING + DHIKR ═══════ */

let breathingActive = false, dhikrCount = 0;
function toggleBreathing() {
  breathingActive = !breathingActive;
  document.querySelectorAll('.deco-band').forEach(b => b.classList.toggle('breathing', breathingActive));
  if (!breathingActive && dhikrCount > 0) log(`📿 Dhikr: ${dhikrCount}`, 'success');
  if (!breathingActive) dhikrCount = 0;
}
function incrementDhikr() { if (!breathingActive) return; dhikrCount++; playSound('click'); const c = $('dhikrCounter'); if (c) c.textContent = dhikrCount; }

/* ═══════ WHISPER ═══════ */

let recognition = null, whisperActive = false;
function toggleWhisper() {
  if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) { log('🎤 Speech not supported', 'error'); return; }
  if (whisperActive) { if (recognition) recognition.stop(); whisperActive = false; log('🎤 Whisper off', 'info'); return; }
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  recognition = new SR(); recognition.continuous = true; recognition.interimResults = false;
  recognition.lang = currentLang === 'ar' ? 'ar-DZ' : currentLang === 'fr' ? 'fr-FR' : 'en-US';
  recognition.onresult = e => { for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) { const t = e.results[i][0].transcript.trim(); if (t) log(`🎤 ${t}`, 'rx'); } };
  recognition.onerror = e => log(`🎤 Error: ${e.error}`, 'error');
  recognition.onend = () => { if (whisperActive) recognition.start(); };
  recognition.start(); whisperActive = true; log('🎤 Whisper on — speak!', 'success');
}

/* ═══════ PIXEL PET ═══════ */

const PET_STATES = { idle:{ class:'pet-idle',dur:0 }, happy:{ class:'pet-happy',dur:3000 }, sad:{ class:'pet-sad',dur:3000 }, sleep:{ class:'pet-sleep',dur:0 } };
let petState = 'idle', petIdleTimer = null, petSleepTimer = null;
function initPixelPet() {
  const pet = document.createElement('div');
  pet.id = 'pixelPet'; pet.className = 'pixel-pet pet-idle'; pet.title = 'Click me!';
  pet.innerHTML = `<img src="${FOOTER_ICON}" alt="Bot" />`; pet.onclick = () => { setPetState('happy'); playSound('success'); };
  const f = document.querySelector('.app-footer'); if (f) f.insertBefore(pet, f.firstChild);
}
function setPetState(state) {
  petState = state; const pet = $('pixelPet'); if (!pet) return;
  pet.classList.remove('pet-idle','pet-happy','pet-sad','pet-sleep');
  pet.classList.add(PET_STATES[state].class);
  if (petIdleTimer) clearTimeout(petIdleTimer);
  if (PET_STATES[state].dur > 0) petIdleTimer = setTimeout(() => setPetState('idle'), PET_STATES[state].dur);
}
function resetPetSleep() {
  if (petSleepTimer) clearTimeout(petSleepTimer);
  if (petState === 'sleep') setPetState('idle');
  petSleepTimer = setTimeout(() => setPetState('sleep'), 60000);
}

/* ═══════ NIGHT MODE ═══════ */

function initNightMode() {
  const hour = new Date().getHours();
  if (hour >= 21 || hour < 6) { try { if (!localStorage.getItem('wdiy-theme')) setTheme('mosque-gold'); } catch {} }
}

/* ═══════ DEBUG ═══════ */

function initDebug() {
  if (!new URLSearchParams(location.search).has('debug')) return;
  const p = $('debugPanel'); if (!p) return; p.classList.add('active');
  const fe = $('debugFps'), me = $('debugMem');
  let frames = 0, last = performance.now();
  (function tick() {
    frames++; const now = performance.now();
    if (now - last >= 1000) { if (fe) fe.textContent = frames + ' FPS'; if (me && performance.memory) me.textContent = (performance.memory.usedJSHeapSize/1048576).toFixed(1)+' MB'; frames = 0; last = now; }
    requestAnimationFrame(tick);
  })();
}

/* ═══════ MUSIC REACTIVE ═══════ */

let musicActive = false, musicAnim2 = null;
function toggleMusicMode() {
  if (musicActive) { musicActive = false; if (musicAnim2) cancelAnimationFrame(musicAnim2); document.querySelectorAll('.deco-band').forEach(b=>{b.style.height='';b.style.opacity=''}); return; }
  navigator.mediaDevices.getUserMedia({audio:true}).then(stream => {
    if (!audioCtx) audioCtx = new AudioCtx();
    const src = audioCtx.createMediaStreamSource(stream), an = audioCtx.createAnalyser(); an.fftSize = 256; src.connect(an);
    musicActive = true; const data = new Uint8Array(an.frequencyBinCount), bands = document.querySelectorAll('.deco-band');
    (function vis() { if (!musicActive) return; an.getByteFrequencyData(data);
      const bass = data.slice(0,10).reduce((a,b)=>a+b,0)/10/255;
      bands.forEach((b,i) => { const v = i===0?bass:data.slice(50,128).reduce((a,b)=>a+b,0)/78/255; b.style.height=(2+v*10)+'px'; b.style.opacity=0.4+v*0.6; });
      musicAnim2 = requestAnimationFrame(vis);
    })();
  }).catch(()=>log('🎵 Mic denied','error'));
}

/* ═══════ GHOST USERS (cross-tab cursors) ═══════ */

const GHOST_KEY = 'wdiy-ghost-cursor';
let ghostCanvas, ghostCtx;
const myGhostId = Math.random().toString(36).slice(2, 8);

function initGhostUsers() {
  ghostCanvas = document.createElement('canvas');
  ghostCanvas.style.cssText = 'position:fixed;inset:0;z-index:9998;pointer-events:none;';
  document.body.appendChild(ghostCanvas);
  ghostCtx = ghostCanvas.getContext('2d');
  ghostCanvas.width = innerWidth; ghostCanvas.height = innerHeight;
  window.addEventListener('resize', () => { ghostCanvas.width = innerWidth; ghostCanvas.height = innerHeight; });
  document.addEventListener('mousemove', e => { try { localStorage.setItem(GHOST_KEY, JSON.stringify({ id: myGhostId, x: e.clientX, y: e.clientY, ts: Date.now() })); } catch {} });
  const ghosts = {};
  window.addEventListener('storage', e => { if (e.key !== GHOST_KEY || !e.newValue) return; try { const d = JSON.parse(e.newValue); if (d.id === myGhostId) return; ghosts[d.id] = { x: d.x, y: d.y, ts: d.ts }; } catch {} });
  (function drawGhosts() {
    ghostCtx.clearRect(0, 0, ghostCanvas.width, ghostCanvas.height);
    const now = Date.now(), accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#d4a03c';
    for (const [id, g] of Object.entries(ghosts)) {
      if (now - g.ts > 3000) { delete ghosts[id]; continue; }
      ghostCtx.globalAlpha = 0.3 * (1 - (now - g.ts) / 3000);
      ghostCtx.beginPath(); ghostCtx.arc(g.x, g.y, 6, 0, Math.PI * 2); ghostCtx.fillStyle = accent; ghostCtx.fill();
      ghostCtx.beginPath(); ghostCtx.arc(g.x, g.y, 3, 0, Math.PI * 2); ghostCtx.fillStyle = '#fff'; ghostCtx.fill();
    }
    ghostCtx.globalAlpha = 1;
    requestAnimationFrame(drawGhosts);
  })();
}

/* ═══════ SHAKE TO REPORT ═══════ */

function initShakeReport() {
  if (!window.DeviceMotionEvent) return;
  let lastShake = 0;
  window.addEventListener('devicemotion', e => {
    const acc = e.accelerationIncludingGravity; if (!acc) return;
    if (Math.abs(acc.x) + Math.abs(acc.y) + Math.abs(acc.z) > 25 && Date.now() - lastShake > 2000) { lastShake = Date.now(); generateBugReport(); }
  });
}

function generateBugReport() {
  if (!logContainer) logContainer = $('logContainer');
  const lines = logContainer ? Array.from(logContainer.children).map(d => d.textContent) : [];
  const report = { app: document.title, version: APP_VERSION, timestamp: new Date().toISOString(), userAgent: navigator.userAgent, screen: `${screen.width}x${screen.height}`, viewport: `${innerWidth}x${innerHeight}`, theme: document.documentElement.dataset.theme, lang: currentLang, pdfLoaded: !!pdfData, log: lines.slice(-50) };
  const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `bug-report-${Date.now()}.json`; a.click(); URL.revokeObjectURL(a.href);
  log('📱 Bug report exported', 'success');
}

/* ═══════ VERSION CHECKER ═══════ */

function checkVersion() {
  try {
    const stored = localStorage.getItem('wdiy-latest-version');
    if (stored && stored !== APP_VERSION) {
      const btn = $('settingsBtn');
      if (btn && !btn.querySelector('.version-update')) {
        const badge = document.createElement('span'); badge.className = 'version-update';
        badge.textContent = LANG[currentLang].newVersion || 'UPDATE';
        btn.style.position = 'relative'; badge.style.cssText = 'position:absolute;top:-6px;inset-inline-end:-6px;';
        btn.appendChild(badge);
      }
    }
  } catch {}
}

/* ═══════ APP-TO-APP MESSAGING ═══════ */

const APP_MSG_KEY = 'wdiy-app-msg';
function sendAppMessage(type, data) { try { const msg = { type, data, from: document.title, ts: Date.now() }; localStorage.setItem(APP_MSG_KEY, JSON.stringify(msg)); localStorage.removeItem(APP_MSG_KEY); } catch {} }
function onAppMessage(callback) { window.addEventListener('storage', e => { if (e.key !== APP_MSG_KEY || !e.newValue) return; try { callback(JSON.parse(e.newValue)); } catch {} }); }

/* ═══════ LOGO TRACKER (magnetic eyes) ═══════ */

function initLogoTracker() {
  const logo = $('logoWrap'); if (!logo) return;
  document.addEventListener('mousemove', e => {
    const rect = logo.getBoundingClientRect(), cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (innerWidth / 2), dy = (e.clientY - cy) / (innerHeight / 2);
    const shift = Math.min(Math.sqrt(dx * dx + dy * dy), 1) * 4;
    logo.style.transform = `perspective(200px) rotateX(${dy*8}deg) rotateY(${-dx*8}deg) translateX(${dx*shift}px) translateY(${dy*shift}px)`;
  });
  document.addEventListener('mouseleave', () => { logo.style.transition = 'transform .5s ease-out'; logo.style.transform = ''; setTimeout(() => logo.style.transition = '', 500); });
}

/* ═══════ AR MODE ═══════ */

function initAR() {
  if (!navigator.xr) return;
  navigator.xr.isSessionSupported('immersive-ar').then(ok => {
    if (!ok) return;
    const btns = document.querySelector('.header-buttons'); if (!btns) return;
    const btn = document.createElement('button'); btn.className = 'btn-icon-only'; btn.setAttribute('aria-label', 'AR'); btn.textContent = '📷';
    btn.onclick = async () => { try { const s = await navigator.xr.requestSession('immersive-ar', { requiredFeatures: ['hit-test'], optionalFeatures: ['dom-overlay'], domOverlay: { root: document.querySelector('.app') } }); log('📷 AR started!', 'success'); s.addEventListener('end', () => log('📷 AR ended', 'info')); } catch (e) { log(`📷 AR failed: ${e.message}`, 'error'); } };
    btns.appendChild(btn);
  }).catch(() => {});
}

/* ═══════ PANELS ═══════ */

const FOCUSABLE = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
function openPanel(pid, oid) { const s=$(pid),o=$(oid); if(s)s.classList.add('open'); if(o)o.classList.add('open'); if(s){const f=s.querySelector(FOCUSABLE);if(f)f.focus();} }
function closePanel(pid, oid, rid) { const s=$(pid),o=$(oid); if(s)s.classList.remove('open'); if(o)o.classList.remove('open'); const b=$(rid); if(b)b.focus(); }
function openHelp(){openPanel('helpPanel','helpOverlay')} function closeHelp(){closePanel('helpPanel','helpOverlay','helpBtn')}
let logWasOpen=false;
function openSettings(){const l=$('logPanel');logWasOpen=l&&l.classList.contains('open');if(logWasOpen)closeLog();openPanel('settingsPanel','settingsOverlay')}
function closeSettings(){closePanel('settingsPanel','settingsOverlay','settingsBtn');if(logWasOpen){openLog();logWasOpen=false;}}
function openLog(){const s=$('logPanel');if(s)s.classList.add('open');document.body.classList.add('log-open')}
function closeLog(){const s=$('logPanel');if(s)s.classList.remove('open');document.body.classList.remove('log-open');const b=$('logBtn');if(b)b.focus();}
function toggleLog(){const s=$('logPanel');if(s&&s.classList.contains('open'))closeLog();else openLog();}
function closeAllPanels(){closeHelp();closeSettings();closeLog();}

function initHelpTabs() {
  const tabs = document.querySelectorAll('.help-tab'), contents = document.querySelectorAll('.help-content');
  tabs.forEach(tab => tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active')); contents.forEach(c => c.classList.remove('active'));
    tab.classList.add('active');
    const id = 'help' + tab.dataset.tab.charAt(0).toUpperCase() + tab.dataset.tab.slice(1);
    const target = $(id); if (target) target.classList.add('active');
  }));
}

/* ═══════ LOG RESIZE ═══════ */

function initLogResize() {
  const handle=$('logResizeHandle'),panel=$('logPanel'); if(!handle||!panel)return;
  let dragging=false,startX,startW;
  const isRtl=()=>document.documentElement.dir==='rtl';
  handle.addEventListener('mousedown',e=>{dragging=true;startX=e.clientX;startW=panel.offsetWidth;handle.classList.add('active');document.body.style.cursor='col-resize';document.body.style.userSelect='none';e.preventDefault()});
  document.addEventListener('mousemove',e=>{if(!dragging)return;const dx=isRtl()?(e.clientX-startX):(startX-e.clientX);document.documentElement.style.setProperty('--log-width',Math.max(200,Math.min(startW+dx,innerWidth*0.6))+'px')});
  document.addEventListener('mouseup',()=>{if(!dragging)return;dragging=false;handle.classList.remove('active');document.body.style.cursor='';document.body.style.userSelect='';try{localStorage.setItem('wdiy-log-width',getComputedStyle(document.documentElement).getPropertyValue('--log-width'))}catch{}});
  handle.addEventListener('touchstart',e=>{dragging=true;startX=e.touches[0].clientX;startW=panel.offsetWidth;handle.classList.add('active');e.preventDefault()},{passive:false});
  document.addEventListener('touchmove',e=>{if(!dragging)return;const dx=isRtl()?(e.touches[0].clientX-startX):(startX-e.touches[0].clientX);document.documentElement.style.setProperty('--log-width',Math.max(200,Math.min(startW+dx,innerWidth*0.6))+'px')},{passive:true});
  document.addEventListener('touchend',()=>{if(!dragging)return;dragging=false;handle.classList.remove('active');try{localStorage.setItem('wdiy-log-width',getComputedStyle(document.documentElement).getPropertyValue('--log-width'))}catch{}});
  try{const saved=localStorage.getItem('wdiy-log-width');if(saved)document.documentElement.style.setProperty('--log-width',saved)}catch{}
}

/* ═══════ AI CHAT ═══════ */

function getApiUrl() {
  const proxy = $('proxyUrl')?.value?.trim();
  return proxy || 'https://api.anthropic.com/v1/messages';
}

let chatHistory = [];
async function aiRespond(userMsg) {
  chatHistory.push({ role: 'user', content: userMsg });
  log(`💬 You: ${userMsg}`, 'tx');
  try {
    const resp = await fetch(getApiUrl(), {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514', max_tokens: 150,
        system: `You are the PDF Fidelity Checker assistant. You help with PDF-to-web conversion questions. Short (1-2 sentences). Current lang: ${currentLang}. Be helpful and encouraging. Add emojis.`,
        messages: chatHistory.slice(-10)
      })
    });
    const data = await resp.json();
    const reply = data.content?.[0]?.text || '🤖 ...';
    chatHistory.push({ role: 'assistant', content: reply });
    log(`🤖 ${reply}`, 'rx'); playSound('success'); setPetState('happy');
  } catch { log('🤖 Brain offline', 'error'); setPetState('sad'); }
}

function initAIChat() {
  const footer = document.querySelector('#logPanel .sidebar-footer'); if (!footer) return;
  const row = document.createElement('div'); row.className = 'chat-input-row';
  row.innerHTML = `<input type="text" id="chatInput" class="chat-input" placeholder="Talk to the robot..." /><button id="chatSendBtn" class="btn-sm primary"><span class="btn-icon">🤖</span></button>`;
  footer.parentElement.insertBefore(row, footer);
  const input = $('chatInput'), btn = $('chatSendBtn');
  const send = () => { const m = input.value.trim(); if (!m) return; input.value = ''; aiRespond(m); };
  if (btn) btn.onclick = send;
  if (input) input.addEventListener('keydown', e => { if (e.key === 'Enter') send(); });
}

/* ═══════════════════════════════════════════════════════════════════
   PDF FIDELITY CHECKER — CORE ENGINE
   ═══════════════════════════════════════════════════════════════════ */

let pdfData = null;  // { text, pages[], headings[], wordCount, imageCount, fileName }
let webData = null;  // { text, headings[], wordCount, imageCount, source }

/* ═══════ PDF EXTRACTION (pdf.js) ═══════ */

async function extractPDF(file) {
  log('📄 Loading PDF...', 'info');
  showToast('Extracting PDF...');

  try {
    const arrayBuf = await file.arrayBuffer();
    const pdfjsLib = window.pdfjsLib;

    let pdf;
    if (pdfjsLib) {
      pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
      pdf = await pdfjsLib.getDocument({ data: arrayBuf }).promise;
    } else {
      // Fallback: basic text extraction via FileReader
      log('⚠️ pdf.js not loaded — using basic extraction', 'info');
      const text = await basicPDFExtract(file);
      pdfData = { text, pages: [text], headings: extractHeadings(text), wordCount: countWords(text), imageCount: 0, fileName: file.name };
      hideToast();
      return pdfData;
    }

    const pages = [];
    let fullText = '';
    let imgCount = 0;

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      const pageText = content.items.map(item => item.str).join(' ');
      pages.push(pageText);
      fullText += pageText + '\n';

      // Count images per page
      const ops = await page.getOperatorList();
      const paintOps = [pdfjsLib.OPS?.paintImageXObject, pdfjsLib.OPS?.paintJpegXObject, 82, 83]; // 82/83 are fallback OPS values
      for (let j = 0; j < ops.fnArray.length; j++) {
        if (paintOps.includes(ops.fnArray[j])) imgCount++;
      }

      if (i % 10 === 0) log(`📄 Extracted page ${i}/${pdf.numPages}`, 'info');
    }

    pdfData = {
      text: fullText.trim(),
      pages,
      headings: extractHeadings(fullText),
      wordCount: countWords(fullText),
      imageCount: imgCount,
      fileName: file.name,
      pageCount: pdf.numPages
    };

    log(`✅ PDF extracted: ${pdf.numPages} pages, ${pdfData.wordCount} words, ${imgCount} images`, 'success');
    hideToast();
    return pdfData;

  } catch (err) {
    log(`❌ PDF extraction failed: ${err.message}`, 'error');
    hideToast();
    return null;
  }
}

async function basicPDFExtract(file) {
  // Fallback when pdf.js doesn't load
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      // Try to get raw text from PDF bytes (very basic)
      const bytes = new Uint8Array(reader.result);
      let text = '';
      for (let i = 0; i < bytes.length; i++) {
        const c = bytes[i];
        if (c >= 32 && c <= 126) text += String.fromCharCode(c);
        else if (c === 10 || c === 13) text += '\n';
      }
      resolve(text);
    };
    reader.readAsArrayBuffer(file);
  });
}

/* ═══════ WEB CONTENT EXTRACTION ═══════ */

function extractWebContent(html) {
  log('🌐 Parsing web content...', 'info');

  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');

  // Remove scripts, styles, nav, footer
  doc.querySelectorAll('script, style, nav, footer, noscript, svg, .sidebar, .header-buttons').forEach(el => el.remove());

  const text = doc.body ? doc.body.textContent.replace(/\s+/g, ' ').trim() : '';
  const headings = [];
  doc.querySelectorAll('h1, h2, h3, h4, h5, h6').forEach(h => {
    headings.push({ level: parseInt(h.tagName[1]), text: h.textContent.trim() });
  });
  const imgCount = doc.querySelectorAll('img').length;

  webData = {
    text,
    headings,
    wordCount: countWords(text),
    imageCount: imgCount,
    source: 'pasted HTML'
  };

  log(`✅ Web content parsed: ${webData.wordCount} words, ${headings.length} headings, ${imgCount} images`, 'success');
  return webData;
}

/* ═══════ UTILITIES ═══════ */

function countWords(text) {
  return text.split(/\s+/).filter(w => w.length > 0).length;
}

function extractHeadings(text) {
  // Heuristic: lines that are ALL CAPS, or short lines followed by a blank line
  const lines = text.split('\n');
  const headings = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line || line.length < 3 || line.length > 120) continue;
    // ALL CAPS line (likely heading)
    if (line === line.toUpperCase() && /[A-Z]/.test(line) && line.length > 3 && line.length < 80) {
      headings.push({ level: 1, text: line });
    }
    // Title case short line before empty line
    else if (line.length < 60 && /^[A-Z]/.test(line) && (!lines[i + 1] || lines[i + 1].trim() === '')) {
      if (!/[.!?,;:]$/.test(line)) { // doesn't end with punctuation
        headings.push({ level: 2, text: line });
      }
    }
  }
  return headings;
}

function normalizeText(text) {
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, ' ').trim();
}

/* ═══════ CLIENT-SIDE FIDELITY CHECKS ═══════ */

function runFidelityCheck() {
  if (!pdfData || !webData) { log('❌ Need both PDF and web content', 'error'); return; }

  log('🔍 Running fidelity checks...', 'info');
  showToast('Analyzing...');

  const results = {};

  // 1. Text coverage — what % of PDF words appear in web
  const pdfWords = normalizeText(pdfData.text).split(' ').filter(w => w.length > 2);
  const webText = normalizeText(webData.text);
  let matchedWords = 0;
  const pdfWordSet = new Set(pdfWords);
  pdfWordSet.forEach(w => { if (webText.includes(w)) matchedWords++; });
  results.textCoverage = pdfWordSet.size > 0 ? Math.round((matchedWords / pdfWordSet.size) * 100) : 0;

  // 2. Heading match
  let headingMatches = 0;
  const webHeadingTexts = webData.headings.map(h => normalizeText(h.text));
  pdfData.headings.forEach(h => {
    const norm = normalizeText(h.text);
    if (webHeadingTexts.some(wh => wh.includes(norm) || norm.includes(wh))) headingMatches++;
  });
  results.headingMatch = pdfData.headings.length > 0 ? Math.round((headingMatches / pdfData.headings.length) * 100) : 100;

  // 3. Image count comparison
  results.pdfImages = pdfData.imageCount;
  results.webImages = webData.imageCount;
  results.imageDiff = Math.abs(pdfData.imageCount - webData.imageCount);

  // 4. Word count comparison
  results.pdfWords = pdfData.wordCount;
  results.webWords = webData.wordCount;
  results.wordRatio = pdfData.wordCount > 0 ? Math.round((webData.wordCount / pdfData.wordCount) * 100) : 0;

  // 5. Content diff
  results.diff = computeDiff(pdfData.text, webData.text);

  // 6. Structure report
  results.structure = [
    { element: 'Total Words', pdf: pdfData.wordCount, web: webData.wordCount, status: results.wordRatio >= 85 ? 'pass' : results.wordRatio >= 60 ? 'warn' : 'fail' },
    { element: 'Headings', pdf: pdfData.headings.length, web: webData.headings.length, status: results.headingMatch >= 80 ? 'pass' : results.headingMatch >= 50 ? 'warn' : 'fail' },
    { element: 'Images', pdf: pdfData.imageCount, web: webData.imageCount, status: results.imageDiff <= 2 ? 'pass' : results.imageDiff <= 5 ? 'warn' : 'fail' },
    { element: 'Pages', pdf: pdfData.pageCount || '?', web: '—', status: 'info' },
  ];

  // 7. Page-by-page coverage
  results.pageCoverage = [];
  if (pdfData.pages) {
    pdfData.pages.forEach((pageText, i) => {
      const pw = normalizeText(pageText).split(' ').filter(w => w.length > 2);
      const pwSet = new Set(pw);
      let m = 0;
      pwSet.forEach(w => { if (webText.includes(w)) m++; });
      const cov = pwSet.size > 0 ? Math.round((m / pwSet.size) * 100) : 100;
      results.pageCoverage.push({ page: i + 1, textCov: cov });
    });
  }

  displayResults(results);
  hideToast();
  log(`✅ Fidelity check complete — Text: ${results.textCoverage}%, Headings: ${results.headingMatch}%`, 'success');
}

/* ═══════ CONTENT DIFF (line-level) ═══════ */

function computeDiff(pdfText, webText) {
  const pdfLines = pdfText.split('\n').map(l => l.trim()).filter(l => l.length > 0).slice(0, 500);
  const webLines = webText.split(/[.\n]/).map(l => l.trim()).filter(l => l.length > 5).slice(0, 500);

  const webNorm = new Set(webLines.map(l => normalizeText(l)));
  const webPrefixes = new Set(webLines.map(l => normalizeText(l).slice(0, 30)));
  const result = { added: 0, removed: 0, same: 0, lines: [] };

  pdfLines.forEach(line => {
    const norm = normalizeText(line);
    if (norm.length < 5) return;
    const found = webNorm.has(norm) || webPrefixes.has(norm.slice(0, 30));
    if (found) { result.same++; result.lines.push({ type: 'same', text: line }); }
    else { result.removed++; result.lines.push({ type: 'removed', text: line }); }
  });

  // Find web lines not in PDF
  const pdfNorm = new Set(pdfLines.map(l => normalizeText(l)));
  const pdfPrefixes = new Set(pdfLines.map(l => normalizeText(l).slice(0, 30)));
  webLines.slice(0, 200).forEach(line => {
    const norm = normalizeText(line);
    if (norm.length < 5) return;
    const found = pdfNorm.has(norm) || pdfPrefixes.has(norm.slice(0, 30));
    if (!found) { result.added++; result.lines.push({ type: 'added', text: line }); }
  });

  return result;
}

/* ═══════ DISPLAY RESULTS ═══════ */

function displayResults(r) {
  // Show sections
  ['dashSection', 'diffSection', 'structSection', 'scriptsSection', 'coverageSection'].forEach(id => {
    const el = $(id); if (el) { el.style.display = ''; el.open = true; }
  });

  updateProgress(3);

  // Dashboard cards
  const grid = $('dashGrid');
  if (grid) {
    const tier = v => v >= 85 ? 'pass' : v >= 60 ? 'warn' : 'fail';
    grid.innerHTML = [
      { value: r.textCoverage + '%', label: 'Text Coverage', status: tier(r.textCoverage) },
      { value: r.headingMatch + '%', label: 'Heading Match', status: tier(r.headingMatch) },
      { value: r.wordRatio + '%', label: 'Word Ratio', status: tier(r.wordRatio) },
      { value: `${r.pdfImages}→${r.webImages}`, label: 'Images', status: r.imageDiff <= 2 ? 'pass' : r.imageDiff <= 5 ? 'warn' : 'fail' },
    ].map(c => `<div class="dash-card ${c.status}"><div class="dc-badge ${c.status}">${c.status}</div><div class="dc-value">${c.value}</div><div class="dc-label">${c.label}</div></div>`).join('');
  }

  // Coverage bars
  setCovBar('textCov', r.textCoverage);
  setCovBar('headingCov', r.headingMatch);
  setCovBar('imgCov', r.imageDiff <= 2 ? 100 : r.imageDiff <= 5 ? 60 : 20);

  // Diff
  const dc = $('diffContainer');
  if (dc && r.diff) {
    $('diffAdded').textContent = `+${r.diff.added} added`;
    $('diffRemoved').textContent = `-${r.diff.removed} removed`;
    $('diffSame').textContent = `${r.diff.same} same`;
    dc.innerHTML = r.diff.lines.slice(0, 300).map(l => {
      const marker = l.type === 'added' ? '+' : l.type === 'removed' ? '−' : ' ';
      return `<div class="diff-line ${l.type}"><span class="diff-marker">${marker}</span>${escHtml(l.text.slice(0, 200))}</div>`;
    }).join('');
  }

  // Structure table
  const sb = $('structBody');
  if (sb && r.structure) {
    const icons = { pass: '✅', fail: '❌', warn: '⚠️', info: 'ℹ️' };
    sb.innerHTML = r.structure.map(s => `<tr><td>${s.element}</td><td>${s.pdf}</td><td>${s.web}</td><td class="status-icon">${icons[s.status]}</td></tr>`).join('');
  }

  // Page coverage table
  const cb = $('coverageBody');
  if (cb && r.pageCoverage) {
    cb.innerHTML = r.pageCoverage.map(p => {
      const tier = p.textCov >= 85 ? '✅' : p.textCov >= 60 ? '⚠️' : '❌';
      return `<tr><td>Page ${p.page}</td><td>${p.textCov}%</td><td>—</td><td>—</td><td>${tier}</td></tr>`;
    }).join('');
  }

  // Enable script gen buttons
  ['genPlaywrightBtn', 'genCypressBtn', 'genNodeBtn', 'exportReportBtn'].forEach(id => { const b = $(id); if (b) b.disabled = false; });

  updateProgress(4);
}

function setCovBar(prefix, pct) {
  const fill = $(prefix + 'Fill'), label = $(prefix + 'Pct');
  if (fill) { fill.style.width = pct + '%'; fill.className = 'cov-bar-fill ' + (pct >= 85 ? 'high' : pct >= 60 ? 'mid' : 'low'); }
  if (label) label.textContent = pct + '%';
}

function escHtml(s) { return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

/* ═══════ PROGRESS STEPS ═══════ */

function updateProgress(step) {
  for (let i = 1; i <= 4; i++) {
    const el = $('step' + i);
    if (!el) continue;
    el.classList.remove('done', 'active');
    if (i < step) el.classList.add('done');
    else if (i === step) el.classList.add('active');
  }
}

/* ═══════ AI DEEP ANALYSIS ═══════ */

async function runDeepAnalysis() {
  if (!pdfData || !webData) { log('❌ Need both PDF and web content', 'error'); return; }

  const overlay = $('aiOverlay'), results = $('aiResults');
  const section = $('aiSection');
  if (section) { section.style.display = ''; section.open = true; }
  if (overlay) overlay.style.display = 'flex';

  log('🧠 Starting AI deep analysis...', 'info');

  try {
    const pdfSample = pdfData.text.slice(0, 6000);
    const webSample = webData.text.slice(0, 6000);

    const resp = await fetch(getApiUrl(), {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514', max_tokens: 2000,
        system: `You are a PDF-to-Web fidelity auditor. Compare the PDF source text with the web app text. Return a JSON object with these fields:
- overallScore (0-100)
- missingContent (array of strings describing content present in PDF but absent from web)
- alteredContent (array of strings describing content that was changed/paraphrased)
- addedContent (array of strings describing content in web but not in PDF)
- structureIssues (array of strings)
- recommendations (array of strings)
Return ONLY valid JSON, no markdown.`,
        messages: [{
          role: 'user',
          content: `PDF SOURCE TEXT (first 6000 chars):\n${pdfSample}\n\nWEB APP TEXT (first 6000 chars):\n${webSample}\n\nCompare these and return your JSON analysis.`
        }]
      })
    });

    const data = await resp.json();
    const text = data.content?.[0]?.text || '{}';
    let analysis;
    try { analysis = JSON.parse(text.replace(/```json|```/g, '').trim()); }
    catch { analysis = { overallScore: '?', error: 'Could not parse AI response', raw: text }; }

    if (overlay) overlay.style.display = 'none';

    // Render AI results
    if (results) {
      let html = `<div class="inner-card"><h3 style="color:var(--accent);font-family:var(--font-h)">AI Score: ${analysis.overallScore}/100</h3></div>`;

      const sections = [
        { key: 'missingContent', title: '❌ Missing Content', color: '#ef4444' },
        { key: 'alteredContent', title: '⚠️ Altered Content', color: '#fbbf24' },
        { key: 'addedContent', title: '➕ Added Content', color: '#4ade80' },
        { key: 'structureIssues', title: '🏗️ Structure Issues', color: '#38bdf8' },
        { key: 'recommendations', title: '💡 Recommendations', color: '#c084fc' },
      ];

      sections.forEach(s => {
        const items = analysis[s.key];
        if (items && items.length > 0) {
          html += `<div class="inner-card"><h3 style="color:${s.color};font-family:var(--font-h)">${s.title}</h3>`;
          items.forEach(item => { html += `<p style="font-size:.82rem;color:var(--text);margin:.3rem 0">• ${escHtml(item)}</p>`; });
          html += `</div>`;
        }
      });

      if (analysis.error) html += `<div class="inner-card"><p style="color:#ef4444">${escHtml(analysis.error)}</p><pre style="font-size:.7rem;color:var(--text-muted)">${escHtml(analysis.raw || '')}</pre></div>`;

      results.innerHTML = html;
    }

    log(`🧠 AI analysis complete — Score: ${analysis.overallScore}/100`, 'success');

  } catch (err) {
    if (overlay) overlay.style.display = 'none';
    if (results) results.innerHTML = `<div class="inner-card"><p style="color:#ef4444">❌ AI analysis failed: ${escHtml(err.message)}</p><p style="font-size:.8rem;color:var(--text-muted)">Make sure the Claude API is accessible.</p></div>`;
    log(`❌ AI analysis failed: ${err.message}`, 'error');
  }
}

/* ═══════ TEST SCRIPT GENERATION ═══════ */

function generateTestScript(framework) {
  if (!pdfData) { log('❌ No PDF data', 'error'); return; }

  const headingChecks = pdfData.headings.slice(0, 15).map(h => {
    const escaped = h.text.replace(/'/g, "\\'");
    if (framework === 'playwright') return `  await expect(page.locator('body')).toContainText('${escaped}');`;
    if (framework === 'cypress') return `    cy.contains('${escaped}').should('exist');`;
    return `  assert(html.includes('${escaped}'), 'Missing heading: ${escaped}');`;
  }).join('\n');

  const wordSample = pdfData.text.split(/\s+/).filter(w => w.length > 5).slice(0, 20);
  const wordChecks = wordSample.map(w => {
    const escaped = w.replace(/'/g, "\\'").replace(/[^a-zA-Z0-9]/g, '');
    if (!escaped) return '';
    if (framework === 'playwright') return `  await expect(page.locator('body')).toContainText('${escaped}');`;
    if (framework === 'cypress') return `    cy.contains('${escaped}').should('exist');`;
    return `  assert(html.includes('${escaped}'), 'Missing word: ${escaped}');`;
  }).filter(Boolean).join('\n');

  let script = '';

  if (framework === 'playwright') {
    script = `// Playwright Fidelity Test — Generated by PDF Fidelity Checker
// Source PDF: ${pdfData.fileName}
// Expected: ${pdfData.wordCount} words, ${pdfData.headings.length} headings, ${pdfData.imageCount} images

const { test, expect } = require('@playwright/test');

test.describe('PDF Fidelity — ${pdfData.fileName}', () => {

  test('page loads', async ({ page }) => {
    await page.goto('YOUR_WEB_APP_URL');
    await expect(page).toHaveTitle(/.+/);
  });

  test('contains key headings from PDF', async ({ page }) => {
    await page.goto('YOUR_WEB_APP_URL');
${headingChecks}
  });

  test('contains key content words from PDF', async ({ page }) => {
    await page.goto('YOUR_WEB_APP_URL');
${wordChecks}
  });

  test('has correct image count', async ({ page }) => {
    await page.goto('YOUR_WEB_APP_URL');
    const imgs = await page.locator('img').count();
    expect(imgs).toBeGreaterThanOrEqual(${Math.max(0, pdfData.imageCount - 3)});
  });

  test('text coverage > 80%', async ({ page }) => {
    await page.goto('YOUR_WEB_APP_URL');
    const body = await page.textContent('body');
    const pdfWords = ${JSON.stringify(wordSample)};
    let found = 0;
    pdfWords.forEach(w => { if (body.includes(w)) found++; });
    const coverage = found / pdfWords.length * 100;
    console.log(\`Text coverage: \${coverage.toFixed(1)}%\`);
    expect(coverage).toBeGreaterThan(80);
  });
});`;
  } else if (framework === 'cypress') {
    script = `// Cypress Fidelity Test — Generated by PDF Fidelity Checker
// Source PDF: ${pdfData.fileName}

describe('PDF Fidelity — ${pdfData.fileName}', () => {

  beforeEach(() => {
    cy.visit('YOUR_WEB_APP_URL');
  });

  it('contains key headings from PDF', () => {
${headingChecks}
  });

  it('contains key content words', () => {
${wordChecks}
  });

  it('has correct image count', () => {
    cy.get('img').should('have.length.at.least', ${Math.max(0, pdfData.imageCount - 3)});
  });

  it('text coverage > 80%', () => {
    cy.get('body').invoke('text').then(text => {
      const words = ${JSON.stringify(wordSample)};
      let found = 0;
      words.forEach(w => { if (text.includes(w)) found++; });
      expect(found / words.length * 100).to.be.greaterThan(80);
    });
  });
});`;
  } else { // node
    script = `// Node.js Fidelity Test — Generated by PDF Fidelity Checker
// Source PDF: ${pdfData.fileName}
// Run: node fidelity-test.js YOUR_WEB_APP_URL

const assert = require('assert');

async function test(url) {
  const resp = await fetch(url);
  const html = await resp.text();

  console.log('=== PDF Fidelity Test ===');
  console.log('Source: ${pdfData.fileName}');
  console.log('Expected: ${pdfData.wordCount} words, ${pdfData.headings.length} headings');
  console.log('');

  // Heading checks
  console.log('--- Heading Checks ---');
${headingChecks}
  console.log('✅ All headings found');

  // Word coverage
  console.log('--- Word Coverage ---');
  const words = ${JSON.stringify(wordSample)};
  let found = 0;
  words.forEach(w => { if (html.includes(w)) found++; });
  const coverage = (found / words.length * 100).toFixed(1);
  console.log(\`Coverage: \${coverage}% (\${found}/\${words.length} words)\`);
  assert(coverage > 80, \`Coverage too low: \${coverage}%\`);
  console.log('✅ Coverage OK');

  // Image count
  const imgMatches = html.match(/<img[^>]*>/gi) || [];
  console.log(\`Images: \${imgMatches.length} (expected ~${pdfData.imageCount})\`);

  console.log('\\n=== ALL TESTS PASSED ===');
}

const url = process.argv[2] || 'http://localhost:3000';
test(url).catch(e => { console.error('❌ FAILED:', e.message); process.exit(1); });`;
  }

  // Display script
  const output = $('scriptOutput');
  if (output) {
    output.innerHTML = `<div class="code-block"><span class="cb-lang">${framework}</span><button class="cb-copy" onclick="copyCode(this)">Copy</button><pre>${escHtml(script)}</pre></div>`;
  }

  log(`⚡ Generated ${framework} test script`, 'success');
}

function copyCode(btn) {
  const pre = btn.parentElement.querySelector('pre');
  if (!pre) return;
  navigator.clipboard.writeText(pre.textContent).then(() => {
    btn.textContent = 'Copied!'; setTimeout(() => btn.textContent = 'Copy', 1500);
    log('📋 Script copied', 'success');
  }).catch(() => log('Copy failed', 'error'));
}

/* ═══════ EXPORT REPORT ═══════ */

function exportReport() {
  if (!pdfData) return;
  const dash = $('dashGrid')?.innerHTML || '';
  const diff = $('diffContainer')?.innerHTML || '';
  const struct = $('structTable')?.outerHTML || '';
  const cov = $('coverageTable')?.outerHTML || '';

  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Fidelity Report — ${pdfData.fileName}</title>
<style>body{font-family:system-ui;max-width:900px;margin:2rem auto;padding:1rem;background:#0a0a0a;color:#e4ddd0}
h1{color:#d4a03c}h2{color:#38bdf8;border-bottom:1px solid #333;padding-bottom:.5rem}
table{width:100%;border-collapse:collapse}th,td{padding:.4rem .6rem;border-bottom:1px solid #222;text-align:left}
th{color:#d4a03c}.pass{color:#4ade80}.fail{color:#ef4444}.warn{color:#fbbf24}
.diff-line{padding:2px 8px;font-family:monospace;font-size:.8rem}.added{background:rgba(74,222,128,.1);color:#86efac}
.removed{background:rgba(239,68,68,.1);color:#fca5a5}.same{color:#666}</style></head>
<body><h1>📄 PDF Fidelity Report</h1><p>Source: ${pdfData.fileName} | Generated: ${new Date().toLocaleString()}</p>
<h2>Dashboard</h2>${dash}<h2>Structure</h2>${struct}<h2>Content Diff</h2><div style="max-height:600px;overflow:auto">${diff}</div>
<h2>Page Coverage</h2>${cov}</body></html>`;

  const blob = new Blob([html], { type: 'text/html' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
  a.download = `fidelity-report-${new Date().toISOString().slice(0, 10)}.html`;
  a.click(); URL.revokeObjectURL(a.href);
  log('💾 Report exported', 'success');
}

/* ═══════ FILE UPLOAD HANDLERS ═══════ */

function initUploads() {
  const pdfZone = $('pdfUploadZone'), pdfInput = $('pdfFileInput');
  const htmlZone = $('htmlUploadZone'), htmlInput = $('htmlFileInput');

  // PDF upload
  if (pdfZone && pdfInput) {
    pdfZone.addEventListener('click', () => pdfInput.click());
    pdfZone.addEventListener('dragover', e => { e.preventDefault(); pdfZone.classList.add('drag-over'); });
    pdfZone.addEventListener('dragleave', () => pdfZone.classList.remove('drag-over'));
    pdfZone.addEventListener('drop', e => { e.preventDefault(); pdfZone.classList.remove('drag-over'); if (e.dataTransfer.files[0]) handlePDFFile(e.dataTransfer.files[0]); });
    pdfInput.addEventListener('change', () => { if (pdfInput.files[0]) handlePDFFile(pdfInput.files[0]); });
  }

  // HTML upload
  if (htmlZone && htmlInput) {
    htmlZone.addEventListener('click', () => htmlInput.click());
    htmlZone.addEventListener('dragover', e => { e.preventDefault(); htmlZone.classList.add('drag-over'); });
    htmlZone.addEventListener('dragleave', () => htmlZone.classList.remove('drag-over'));
    htmlZone.addEventListener('drop', e => { e.preventDefault(); htmlZone.classList.remove('drag-over'); if (e.dataTransfer.files[0]) handleHTMLFile(e.dataTransfer.files[0]); });
    htmlInput.addEventListener('change', () => { if (htmlInput.files[0]) handleHTMLFile(htmlInput.files[0]); });
  }

  // Web input tabs
  document.querySelectorAll('#webInputTabs .tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#webInputTabs .tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('#mainCard .tab-content').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      const t = $('tab-' + btn.dataset.tab);
      if (t) t.classList.add('active');
    });
  });

  // Run analysis button
  const runBtn = $('runAnalysisBtn');
  if (runBtn) runBtn.addEventListener('click', () => {
    // Collect web content from whichever source
    const paste = $('htmlPasteArea');
    if (paste && paste.value.trim()) {
      extractWebContent(paste.value);
    }
    if (webData) runFidelityCheck();
    else log('❌ Please provide web content first', 'error');
  });

  // Deep analysis
  const deepBtn = $('runDeepBtn');
  if (deepBtn) deepBtn.addEventListener('click', runDeepAnalysis);

  // Fetch URL
  const fetchBtn = $('fetchUrlBtn');
  if (fetchBtn) fetchBtn.addEventListener('click', async () => {
    const url = $('urlInput')?.value.trim();
    if (!url) { log('❌ Enter a URL', 'error'); return; }
    log(`🌐 Fetching ${url}...`, 'info');
    showToast('Fetching...');
    try {
      const resp = await fetch(url);
      const html = await resp.text();
      extractWebContent(html);
      enableAnalysis();
      hideToast();
    } catch (err) {
      log(`❌ Fetch failed: ${err.message}. Most sites block cross-origin requests (CORS). Try: 1) Paste HTML directly, 2) Upload the HTML file, or 3) Use view-source:URL in browser then copy.`, 'error');
      hideToast();
    }
  });

  // Script gen buttons
  const pw = $('genPlaywrightBtn'), cy = $('genCypressBtn'), nd = $('genNodeBtn');
  if (pw) pw.addEventListener('click', () => generateTestScript('playwright'));
  if (cy) cy.addEventListener('click', () => generateTestScript('cypress'));
  if (nd) nd.addEventListener('click', () => generateTestScript('node'));

  // Export report
  const exp = $('exportReportBtn');
  if (exp) exp.addEventListener('click', exportReport);

  // HTML paste area change detection
  const paste = $('htmlPasteArea');
  if (paste) paste.addEventListener('input', () => {
    if (paste.value.trim().length > 50 && pdfData) enableAnalysis();
  });
}

async function handlePDFFile(file) {
  if (!file.name.toLowerCase().endsWith('.pdf')) { log('❌ Not a PDF file', 'error'); return; }

  // Show file info
  const info = $('pdfFileInfo');
  if (info) {
    info.style.display = '';
    info.innerHTML = `<div class="file-info"><span class="fi-icon">📄</span><span class="fi-name">${escHtml(file.name)}</span><span class="fi-size">${(file.size/1024).toFixed(0)} KB</span><button class="fi-remove" onclick="removePDF()">✕</button></div>`;
  }

  const zone = $('pdfUploadZone');
  if (zone) zone.style.display = 'none';

  await extractPDF(file);

  if (pdfData) {
    setStatus(true);
    updateProgress(2);
    const webSection = $('webInputSection');
    if (webSection) webSection.style.display = '';
    // Enable generator
    const genBtn = $('generateAppBtn');
    if (genBtn) { genBtn.disabled = false; }
    const genHint = $('genHint');
    if (genHint) genHint.textContent = `Ready — ${pdfData.wordCount} words, ${pdfData.pageCount || '?'} pages`;
  }
}

function removePDF() {
  pdfData = null;
  const info = $('pdfFileInfo'), zone = $('pdfUploadZone'), webSec = $('webInputSection');
  if (info) info.style.display = 'none';
  if (zone) zone.style.display = '';
  if (webSec) webSec.style.display = 'none';
  setStatus(false);
  updateProgress(1);
  const genBtn = $('generateAppBtn');
  if (genBtn) genBtn.disabled = true;
  const genHint = $('genHint');
  if (genHint) genHint.textContent = 'Upload a PDF first to enable generation';
  log('📄 PDF removed', 'info');
}

function handleHTMLFile(file) {
  const reader = new FileReader();
  reader.onload = () => {
    extractWebContent(reader.result);
    const info = $('htmlFileInfo');
    if (info) {
      info.style.display = '';
      info.innerHTML = `<div class="file-info"><span class="fi-icon">🌐</span><span class="fi-name">${escHtml(file.name)}</span><span class="fi-size">${(file.size/1024).toFixed(0)} KB</span></div>`;
    }
    enableAnalysis();
  };
  reader.readAsText(file);
}

function enableAnalysis() {
  const run = $('runAnalysisBtn'), deep = $('runDeepBtn');
  if (run) run.disabled = false;
  if (deep) deep.disabled = false;
}

/* ═══════════════════════════════════════════════════════════════════
   PDF → WEB APP GENERATOR
   ═══════════════════════════════════════════════════════════════════ */

let generatedFiles = { html: '', js: '', css: '' };

function updateGenProgress(step, text) {
  for (let i = 1; i <= 6; i++) {
    const el = $('genStep' + i);
    if (!el) continue;
    el.classList.remove('done', 'active');
    if (i < step) el.classList.add('done');
    else if (i === step) el.classList.add('active');
  }
  const st = $('genStatusText');
  if (st) st.textContent = text;
}

async function generateWebApp() {
  if (!pdfData) { log('❌ No PDF loaded', 'error'); return; }

  const title = $('genAppTitle')?.value.trim() || pdfData.fileName.replace('.pdf', '');
  const strategy = $('genStrategy')?.value || 'faithful';
  const theme = $('genTheme')?.value || 'mosque-gold';
  const includeImages = $('genIncludeImages')?.checked ?? true;
  const includeSearch = $('genIncludeSearch')?.checked ?? true;
  const mode = document.querySelector('input[name="genMode"]:checked')?.value || 'template';

  $('genProgress').style.display = '';
  $('genOutput').style.display = 'none';

  log(`🚀 Generating web app (${mode} mode)...`, 'info');

  const contentMap = buildContentMap();
  updateGenProgress(1, 'Analyzing PDF structure...');
  await sleep(300);
  log(`📊 Found ${contentMap.sections.length} sections, ${contentMap.totalWords} words`, 'info');

  updateGenProgress(2, 'Planning app structure...');
  await sleep(200);

  try {
    if (mode === 'ai') {
      await generateViaAPI(title, theme, strategy, contentMap, includeImages, includeSearch);
    } else {
      await generateViaTemplate(title, theme, strategy, contentMap, includeImages, includeSearch);
    }

    updateGenProgress(6, 'Web app ready!');
    log('🎉 Web app generation complete!', 'success');
    displayGeneratedApp();

  } catch (err) {
    log(`❌ Generation failed: ${err.message}`, 'error');
    $('genProgress').style.display = 'none';
  }
}

/* ── AI mode (via proxy) ── */

async function generateViaAPI(title, theme, strategy, contentMap, includeImages, includeSearch) {
  const proxyUrl = $('proxyUrl')?.value.trim();
  if (!proxyUrl) throw new Error('AI mode requires a proxy URL. Enter one in the settings or switch to Template mode.');

  updateGenProgress(3, 'AI generating HTML...');
  generatedFiles.html = await callClaude(buildHtmlPrompt(title, theme, strategy, contentMap, includeImages, includeSearch), 4000, proxyUrl);
  log(`✅ index.html (${(generatedFiles.html.length/1024).toFixed(1)} KB)`, 'success');

  updateGenProgress(4, 'AI generating JavaScript...');
  generatedFiles.js = await callClaude(buildJsPrompt(title, theme, contentMap, includeSearch), 4000, proxyUrl);
  log(`✅ script.js (${(generatedFiles.js.length/1024).toFixed(1)} KB)`, 'success');

  updateGenProgress(5, 'AI generating CSS...');
  generatedFiles.css = await callClaude(buildCssPrompt(theme), 4000, proxyUrl);
  log(`✅ style.css (${(generatedFiles.css.length/1024).toFixed(1)} KB)`, 'success');
}

/* ── Template mode (pure client-side, no API) ── */

async function generateViaTemplate(title, theme, strategy, contentMap, includeImages, includeSearch) {

  updateGenProgress(3, 'Building HTML...');
  await sleep(100);
  generatedFiles.html = templateHTML(title, theme, contentMap, includeImages, includeSearch, strategy);
  log(`✅ index.html (${(generatedFiles.html.length/1024).toFixed(1)} KB)`, 'success');

  updateGenProgress(4, 'Building JavaScript...');
  await sleep(100);
  generatedFiles.js = templateJS(title, theme, contentMap, includeSearch);
  log(`✅ script.js (${(generatedFiles.js.length/1024).toFixed(1)} KB)`, 'success');

  updateGenProgress(5, 'Building CSS...');
  await sleep(100);
  generatedFiles.css = templateCSS(theme);
  log(`✅ style.css (${(generatedFiles.css.length/1024).toFixed(1)} KB)`, 'success');
}

/* ═══════ CLIENT-SIDE TEMPLATE ENGINE ═══════ */

/* ═══════ BLOCK RENDERERS ═══════ */

function renderBlock(block) {
  if (block.type === 'code') return renderCodeBlock(block.content);
  return renderProseBlock(block.content);
}

function renderCodeBlock(code) {
  // Detect language hint
  let lang = 'code';
  if (/\b(import|from|def |class |self\.|print\()/.test(code)) lang = 'python';
  else if (/\b(function |const |let |var |console\.)/.test(code)) lang = 'javascript';
  else if (/\b(#include|void |int |float |char )/.test(code)) lang = 'c';
  else if (/\b(GPIO|spi\.|LED|pinMode|digitalWrite)/.test(code)) lang = 'arduino';
  else if (/^\s*(SELECT|INSERT|CREATE|ALTER|DROP)\b/im.test(code)) lang = 'sql';
  else if (/\b(<!DOCTYPE|<html|<div|<script)/.test(code)) lang = 'html';

  return `
          <div class="code-block">
            <span class="cb-lang">${lang}</span>
            <pre><code>${escHtml(code)}</code></pre>
          </div>`;
}

function renderProseBlock(text) {
  // Split long prose into readable paragraphs at sentence boundaries
  if (text.length < 300) return `<p>${escHtml(text)}</p>`;

  const sentences = text.match(/[^.!?]+[.!?]+\s*/g) || [text];
  const paragraphs = [];
  let current = '';

  for (const sentence of sentences) {
    current += sentence;
    if (current.length > 250) {
      paragraphs.push(current.trim());
      current = '';
    }
  }
  if (current.trim()) paragraphs.push(current.trim());

  return paragraphs.map(p => `<p>${escHtml(p)}</p>`).join('\n          ');
}

function templateHTML(title, theme, contentMap, includeImages, includeSearch, strategy) {
  const sections = contentMap.sections;

  // Build collapsible sections from PDF content
  const sectionHTML = sections.map((s, i) => {
    const icon = ['📚','📖','📝','📋','📊','🔬','💡','🎯','📌','🗂️','📎','🔑','🏷️','📐','🧩'][i % 15];
    let body = '';

    if (strategy === 'summary') {
      // Condense: first prose block, truncated
      const firstProse = s.blocks.find(b => b.type === 'prose');
      const text = firstProse ? firstProse.content.slice(0, 300) : '';
      body = `<p>${escHtml(text)}${text.length >= 300 ? '...' : ''}</p>`;
      const firstCode = s.blocks.find(b => b.type === 'code');
      if (firstCode) body += renderCodeBlock(firstCode.content);

    } else if (strategy === 'interactive') {
      // Show first 2 blocks, collapse the rest
      const visible = s.blocks.slice(0, 2).map(renderBlock).join('');
      const hidden = s.blocks.slice(2);
      if (hidden.length > 0) {
        body = visible +
          `<details class="help-item"><summary>Show more (${hidden.length} blocks)</summary>` +
          hidden.map(renderBlock).join('') + '</details>';
      } else {
        body = visible;
      }

    } else {
      // Faithful: render all blocks
      body = s.blocks.map(renderBlock).join('');
    }

    if (includeImages && i % 4 === 1) {
      body += `\n          <div style="text-align:center;padding:1rem;border:1px dashed var(--border);border-radius:8px;color:var(--text-muted);font-size:.8rem;margin:.8rem 0">🖼️ Image placeholder — page ${Math.min(i * 3 + 1, contentMap.pageCount)}</div>`;
    }

    return `
      <!-- Section ${i + 1}: ${escHtml(s.title)} -->
      <details class="collapsible"${i === 0 ? ' open' : ''}>
        <summary><span class="icon">${icon}</span> <span data-i18n="sec_${i}">${escHtml(s.title)}</span></summary>
        <div class="card">
          ${body}
        </div>
      </details>`;
  }).join('\n');

  const searchHTML = includeSearch ? `
      <div class="card" id="searchCard">
        <div style="display:flex;gap:.5rem">
          <input type="text" class="url-input" id="searchInput" placeholder="🔍 Search content..." style="flex:1" />
          <button class="btn-action secondary" id="clearSearchBtn" style="display:none">✕</button>
        </div>
        <div id="searchResults" style="margin-top:.5rem;font-size:.8rem;color:var(--text-muted)"></div>
      </div>` : '';

  return `<!doctype html>
<html lang="en" dir="ltr" data-theme="${theme}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escHtml(title)} — Workshop DIY</title>
  <meta name="description" content="${escHtml(title)} — A Workshop-DIY web app generated from PDF." />
  <meta name="author" content="Workshop-DIY — abourdim" />
  <meta name="theme-color" content="#08091a" />
  <link href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Righteous&family=Tajawal:wght@400;500;700&family=Bangers&family=Orbitron:wght@500;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <!-- Splash -->
  <div class="splash" id="splash" onclick="dismissSplash()">
    <div class="splash-inner">
      <div class="splash-logo" id="splashLogo"></div>
      <div class="splash-title">${escHtml(title)}</div>
      <div class="splash-sub" data-i18n="subtitle">📄 Workshop DIY</div>
      <div class="splash-hint" data-i18n="splashHint">tap to skip</div>
    </div>
  </div>

  <div class="app">
    <div class="deco-band top-band" aria-hidden="true"></div>
    <div class="rows-container">

      <!-- Header -->
      <div class="header">
        <div class="bismillah" aria-hidden="true">
          <span class="bism-ornament">&#x2726;</span>
          بِسْمِ ٱللَّٰهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ
          <span class="bism-ornament">&#x2726;</span>
        </div>
        <div class="title-block">
          <div class="logo-wrap" id="logoWrap"></div>
          <div>
            <h1 data-i18n="title">${escHtml(title)}</h1>
            <div class="subtitle" data-i18n="subtitle">${sections.length} sections · ${contentMap.totalWords} words</div>
          </div>
        </div>
        <div class="header-right">
          <div class="header-buttons">
            <button id="helpBtn" class="btn-icon-only" aria-label="Help">❓</button>
            <button id="settingsBtn" class="btn-icon-only" aria-label="Settings">⚙️</button>
            <button id="logBtn" class="btn-icon-only" aria-label="Log">📜</button>
          </div>
          <div class="status-pill" id="statusPill">
            <span class="status-dot" id="statusDot"></span>
            <span id="statusText" data-i18n="ready">Ready</span>
          </div>
        </div>
      </div>

      <!-- Main Card -->
      <div class="card" id="mainCard">
        <div class="card-header">
          <div>
            <div class="card-title"><span class="icon">📄</span> <span data-i18n="mainSection">${escHtml(title)}</span></div>
            <div class="card-subtitle">Generated from ${escHtml(contentMap.fileName)} <span class="version-tag">v1.0</span></div>
          </div>
        </div>
      </div>
${searchHTML}
${sectionHTML}

    </div>

    <!-- Footer -->
    <footer class="app-footer">
      <span class="footer-text">powered by <a href="https://workshop-diy.org" target="_blank" rel="noopener">workshop-diy.org</a></span>
      <span class="hijri-date" id="hijriDate"></span>
    </footer>
    <div class="deco-band bottom-band" aria-hidden="true"></div>
  </div>

  <canvas id="matrixCanvas" class="matrix-canvas"></canvas>
  <div id="debugPanel" class="debug-panel"><span id="debugFps">0 FPS</span> <span id="debugMem">0 MB</span></div>

  <!-- Help Panel -->
  <div class="sidebar-overlay" id="helpOverlay"></div>
  <aside class="sidebar sidebar-left" id="helpPanel" aria-label="Help" role="dialog" aria-modal="true">
    <div class="sidebar-header"><span class="sidebar-title" data-i18n="help">❓ Help</span><button id="helpCloseBtn" class="btn-icon-only" aria-label="Close">✕</button></div>
    <div class="help-tabs">
      <button class="help-tab active" data-tab="faq">FAQ</button>
      <button class="help-tab" data-tab="howto">How-To</button>
      <button class="help-tab" data-tab="wiki">Wiki</button>
    </div>
    <div class="sidebar-body">
      <div class="help-content active" id="helpFaq">
        <details class="help-item"><summary>What is this app?</summary><p>A web app generated from ${escHtml(contentMap.fileName)} using Workshop-DIY.</p></details>
        <details class="help-item"><summary>How do I change the theme?</summary><p>Open Settings (⚙️) and pick a theme.</p></details>
        <details class="help-item"><summary>How do I change the language?</summary><p>Open Settings (⚙️) and select your language. Arabic enables RTL.</p></details>
      </div>
      <div class="help-content" id="helpHowto">
        <div class="help-step"><span class="help-step-num">1</span><p>Browse sections by clicking the collapsible headers.</p></div>
        <div class="help-step"><span class="help-step-num">2</span><p>Use the search bar to find content quickly.</p></div>
        <div class="help-step"><span class="help-step-num">3</span><p>Change themes and language in Settings.</p></div>
      </div>
      <div class="help-content" id="helpWiki">
        <div class="wiki-entry"><h3>🎨 Themes</h3><p>8 built-in themes + hidden Retro (Konami code).</p></div>
        <div class="wiki-entry"><h3>🌐 Languages</h3><p>English, Français, العربية with auto RTL.</p></div>
      </div>
    </div>
    <div class="sidebar-footer"><span>Workshop DIY</span><span class="badge"><strong>v1.0</strong></span></div>
  </aside>

  <!-- Settings Panel -->
  <div class="sidebar-overlay" id="settingsOverlay"></div>
  <aside class="sidebar" id="settingsPanel" aria-label="Settings" role="dialog" aria-modal="true">
    <div class="sidebar-header"><span class="sidebar-title" data-i18n="settings">⚙️ Settings</span><button id="settingsCloseBtn" class="btn-icon-only" aria-label="Close">✕</button></div>
    <div class="sidebar-body">
      <div class="sidebar-group"><label class="sidebar-label">Language</label><select id="langSelect" class="sidebar-select"><option value="en" selected>🇬🇧 EN</option><option value="fr">🇫🇷 FR</option><option value="ar">🇩🇿 عربي</option></select></div>
      <div class="sidebar-group"><label class="sidebar-label">Theme</label><select id="themeSelect" class="sidebar-select"><option value="mosque-gold">Mosque</option><option value="zellige">Zellige</option><option value="andalus">Andalus</option><option value="riad">Riad</option><option value="medina">Medina</option><option value="space">Space</option><option value="jungle">Jungle</option><option value="robot">Robot</option></select></div>
      <div class="sidebar-group"><label class="toggle-ctrl"><input type="checkbox" id="soundToggle" class="checkbox-ctrl" /><span>🔊 Sound effects</span></label></div>
      <div class="sidebar-group"><button id="whisperBtn" class="btn-sm" style="width:100%">🎤 Whisper mode</button></div>
      <div class="sidebar-group"><button id="breathingBtn" class="btn-sm" style="width:100%">🫁 Breathing guide</button><div class="dhikr-display" id="dhikrDisplay" style="display:none"><span class="dhikr-label">سبحان الله</span><span class="dhikr-count" id="dhikrCounter">0</span><button id="dhikrBtn" class="btn-sm primary">Tap</button></div></div>
    </div>
    <div class="sidebar-footer"><span>Workshop DIY</span><span class="badge"><strong>v1.0</strong></span></div>
  </aside>

  <!-- Log Panel -->
  <aside class="sidebar" id="logPanel" aria-label="Log">
    <div class="resize-handle" id="logResizeHandle"></div>
    <div class="sidebar-header"><span class="sidebar-title">📜 Activity Log</span><div class="log-controls"><button id="clearLogBtn" class="btn-sm">🧹 Clear</button><button id="copyLogBtn" class="btn-sm">📋 Copy</button><button id="exportLogBtn" class="btn-sm">💾 Export</button><button id="logCloseBtn" class="btn-icon-only" aria-label="Close">✕</button></div></div>
    <div class="log-filters" id="logFilters"><button class="log-filter active" data-filter="all">All</button><button class="log-filter" data-filter="info">Info</button><button class="log-filter" data-filter="success">✓</button><button class="log-filter" data-filter="error">✗</button></div>
    <div class="sidebar-body log-body"><div class="log" id="logContainer" aria-live="polite"></div></div>
    <div class="sidebar-footer"><span>Events & messages</span><span class="badge"><strong>v1.0</strong></span></div>
  </aside>

  <div id="toastIndicator" class="toast-indicator"><div class="toast-inner"><div class="spinner"></div><div id="toastMessage" class="toast-text">Working…</div></div></div>

  <script src="script.js"></script>
</body>
</html>`;
}

function templateJS(title, theme, contentMap, includeSearch) {
  // Build i18n section titles
  const secKeysEN = contentMap.sections.map((s, i) => `    sec_${i}: '${s.title.replace(/'/g, "\\'").slice(0, 60)}'`).join(',\n');
  const secKeysFR = contentMap.sections.map((s, i) => `    sec_${i}: '${s.title.replace(/'/g, "\\'").slice(0, 60)}'`).join(',\n');
  const secKeysAR = contentMap.sections.map((s, i) => `    sec_${i}: '${s.title.replace(/'/g, "\\'").slice(0, 60)}'`).join(',\n');

  const searchJS = includeSearch ? `
/* ═══════ SEARCH ═══════ */
function initSearch() {
  const input = $('searchInput'), results = $('searchResults'), clearBtn = $('clearSearchBtn');
  if (!input) return;
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    if (clearBtn) clearBtn.style.display = q ? '' : 'none';
    const sections = document.querySelectorAll('details.collapsible');
    let found = 0;
    sections.forEach(s => {
      const text = s.textContent.toLowerCase();
      const match = !q || text.includes(q);
      s.style.display = match ? '' : 'none';
      if (match && q) { s.open = true; found++; }
    });
    if (results) results.textContent = q ? found + ' sections found' : '';
  });
  if (clearBtn) clearBtn.addEventListener('click', () => {
    input.value = ''; input.dispatchEvent(new Event('input'));
  });
}` : 'function initSearch() {}';

  return `/**
 * ${title} — Workshop DIY v1.0
 * Generated from ${contentMap.fileName}
 * Themes · i18n · RTL · Log · Sound · Easter eggs
 */

const $ = id => document.getElementById(id);
const APP_VERSION = '1.0';
const LIGHT_THEMES = ['riad', 'medina'];

const LOGO_SVG = '<svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:44px;height:44px"><rect x="4" y="4" width="52" height="52" rx="12" stroke="currentColor" stroke-width="2.5" fill="none"/><path d="M16 18h28M16 28h20M16 38h24" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const FOOTER_ICON = 'data:image/svg+xml;base64,' + btoa(LOGO_SVG.replace('currentColor', '#888'));

/* ═══════ i18n ═══════ */
const LANG = {
  en: {
    title: '${title.replace(/'/g, "\\'")}', subtitle: '📄 Workshop DIY',
    ready: 'Ready', mainSection: '${title.replace(/'/g, "\\'")}',
    help: '❓ Help', settings: '⚙️ Settings', activityLog: '📜 Log',
    clear: 'Clear', copy: 'Copy', export: 'Export', filterAll: 'All',
    logCleared: 'Log cleared', copied: 'Copied!', copyFail: 'Copy failed',
    langChanged: '🌐 Language → English', themeChanged: '🎨 Theme →',
    splashHint: 'tap to skip', working: 'Working…',
    soundEffects: '🔊 Sound effects',
    t_mosque:'Mosque',t_zellige:'Zellige',t_andalus:'Andalus',t_riad:'Riad',t_medina:'Medina',t_space:'Space',t_jungle:'Jungle',t_robot:'Robot',
${secKeysEN}
  },
  fr: {
    title: '${title.replace(/'/g, "\\'")}', subtitle: '📄 Workshop DIY',
    ready: 'Prêt', mainSection: '${title.replace(/'/g, "\\'")}',
    help: '❓ Aide', settings: '⚙️ Paramètres', activityLog: '📜 Journal',
    clear: 'Effacer', copy: 'Copier', export: 'Exporter', filterAll: 'Tout',
    logCleared: 'Journal effacé', copied: 'Copié !', copyFail: 'Échec',
    langChanged: '🌐 Langue → Français', themeChanged: '🎨 Thème →',
    splashHint: 'appuyez pour passer', working: 'En cours…',
    soundEffects: '🔊 Effets sonores',
    t_mosque:'Mosquée',t_zellige:'Zellige',t_andalus:'Andalous',t_riad:'Riad',t_medina:'Médina',t_space:'Espace',t_jungle:'Jungle',t_robot:'Robot',
${secKeysFR}
  },
  ar: {
    title: '${title.replace(/'/g, "\\'")}', subtitle: '📄 Workshop DIY',
    ready: 'جاهز', mainSection: '${title.replace(/'/g, "\\'")}',
    help: '❓ مساعدة', settings: '⚙️ إعدادات', activityLog: '📜 سجل',
    clear: 'مسح', copy: 'نسخ', export: 'تصدير', filterAll: 'الكل',
    logCleared: 'تم مسح السجل', copied: 'تم النسخ!', copyFail: 'فشل',
    langChanged: '🌐 اللغة ← العربية', themeChanged: '🎨 المظهر ←',
    splashHint: 'انقر للتخطي', working: 'جارٍ…',
    soundEffects: '🔊 مؤثرات صوتية',
    t_mosque:'مسجد',t_zellige:'زليج',t_andalus:'أندلس',t_riad:'رياض',t_medina:'مدينة',t_space:'فضاء',t_jungle:'أدغال',t_robot:'روبوت',
${secKeysAR}
  }
};

let currentLang = 'en';
function setLanguage(lang) {
  currentLang = lang; const s = LANG[lang]; if (!s) return;
  document.querySelectorAll('[data-i18n]').forEach(el => { const k = el.dataset.i18n; if (s[k] != null) el.textContent = s[k]; });
  document.title = s.title + ' — Workshop DIY';
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.lang = lang;
  const sel = $('langSelect'); if (sel) sel.value = lang;
  try { localStorage.setItem('wdiy-lang', lang); } catch {}
  log(s.langChanged, 'info');
}

function setTheme(name) {
  document.documentElement.dataset.theme = name;
  document.documentElement.classList.toggle('light-theme', LIGHT_THEMES.includes(name));
  const sel = $('themeSelect'); if (sel) sel.value = name;
  try { localStorage.setItem('wdiy-theme', name); } catch {}
  playThemeMelody(name);
  log((LANG[currentLang].themeChanged||'Theme →') + ' ' + name, 'info');
}

/* ═══════ SOUND ═══════ */
const AudioCtx = window.AudioContext || window.webkitAudioContext;
let audioCtx = null, soundEnabled = false;
function playSound(type) {
  if (!soundEnabled) return; if (!audioCtx) audioCtx = new AudioCtx();
  const t = audioCtx.currentTime, o = audioCtx.createOscillator(), g = audioCtx.createGain();
  o.connect(g); g.connect(audioCtx.destination);
  if (type==='click'){o.frequency.value=800;g.gain.value=.04;o.start(t);o.stop(t+.05)}
  else if (type==='success'){o.frequency.value=523;g.gain.value=.06;o.start(t);o.stop(t+.15);const o2=audioCtx.createOscillator(),g2=audioCtx.createGain();o2.connect(g2);g2.connect(audioCtx.destination);o2.frequency.value=659;g2.gain.value=.06;o2.start(t+.12);o2.stop(t+.25)}
  else if (type==='error'){o.type='sawtooth';o.frequency.value=150;g.gain.value=.05;o.start(t);o.stop(t+.2)}
}
const THEME_MELODIES={'mosque-gold':[330,392,523],'zellige':[440,523,659],'andalus':[294,370,440],'space':[523,659,784],'jungle':[262,330,392],'robot':[440,554,659],'riad':[349,440,523],'medina':[294,349,440],'retro':[523,262,523]};
function playThemeMelody(name){if(!soundEnabled)return;if(!audioCtx)audioCtx=new AudioCtx();const n=THEME_MELODIES[name];if(!n)return;const t=audioCtx.currentTime;n.forEach((f,i)=>{const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.connect(g);g.connect(audioCtx.destination);o.type='sine';o.frequency.value=f;g.gain.value=.06;g.gain.exponentialRampToValueAtTime(.001,t+.2+i*.15+.15);o.start(t+i*.15);o.stop(t+i*.15+.2)})}

/* ═══════ LOG ═══════ */
let logContainer;
function log(msg, type='info') {
  if (!logContainer) logContainer = $('logContainer'); if (!logContainer) return;
  const d = document.createElement('div'); d.className = 'log-line '+type;
  d.textContent = '['+new Date().toLocaleTimeString()+'] '+msg;
  logContainer.appendChild(d); logContainer.scrollTop = logContainer.scrollHeight;
  if (type==='success') playSound('success');
  else if (type==='error') playSound('error');
}
function clearLog(){if(!logContainer)logContainer=$('logContainer');if(logContainer)logContainer.innerHTML='';log(LANG[currentLang].logCleared)}
async function copyLog(){if(!logContainer)logContainer=$('logContainer');if(!logContainer)return;const t=Array.from(logContainer.children).map(d=>d.textContent).join('\\n');try{await navigator.clipboard.writeText(t);log(LANG[currentLang].copied,'success')}catch{log(LANG[currentLang].copyFail,'error')}}
function exportLog(){if(!logContainer)logContainer=$('logContainer');if(!logContainer)return;const t=Array.from(logContainer.children).map(d=>d.textContent).join('\\n');const b=new Blob([t],{type:'text/plain'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='log-'+new Date().toISOString().slice(0,10)+'.txt';a.click();URL.revokeObjectURL(a.href)}

/* ═══════ LOG FILTERS ═══════ */
let activeFilter='all';
function initLogFilters(){document.querySelectorAll('.log-filter').forEach(b=>{b.addEventListener('click',()=>{document.querySelectorAll('.log-filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');activeFilter=b.dataset.filter;if(!logContainer)logContainer=$('logContainer');if(!logContainer)return;Array.from(logContainer.children).forEach(l=>{l.style.display=activeFilter==='all'||l.classList.contains(activeFilter)?'':'none'})})})}

/* ═══════ SPLASH ═══════ */
let splashTimer;
function dismissSplash(){const s=$('splash');if(!s)return;s.classList.add('hidden');if(splashTimer)clearTimeout(splashTimer);setTimeout(()=>s.remove(),600);playSound('click')}
function initSplash(){const s=$('splash');if(!s)return;const sl=$('splashLogo');if(sl)sl.innerHTML=LOGO_SVG;splashTimer=setTimeout(dismissSplash,2500)}

/* ═══════ PANELS ═══════ */
function openPanel(pid,oid){const s=$(pid),o=$(oid);if(s)s.classList.add('open');if(o)o.classList.add('open')}
function closePanel(pid,oid,rid){const s=$(pid),o=$(oid);if(s)s.classList.remove('open');if(o)o.classList.remove('open');const b=$(rid);if(b)b.focus()}
function openHelp(){openPanel('helpPanel','helpOverlay')}function closeHelp(){closePanel('helpPanel','helpOverlay','helpBtn')}
function openSettings(){openPanel('settingsPanel','settingsOverlay')}function closeSettings(){closePanel('settingsPanel','settingsOverlay','settingsBtn')}
function openLog(){const s=$('logPanel');if(s)s.classList.add('open');document.body.classList.add('log-open')}
function closeLog(){const s=$('logPanel');if(s)s.classList.remove('open');document.body.classList.remove('log-open')}
function toggleLog(){const s=$('logPanel');if(s&&s.classList.contains('open'))closeLog();else openLog()}
function initHelpTabs(){const tabs=document.querySelectorAll('.help-tab'),cs=document.querySelectorAll('.help-content');tabs.forEach(t=>{t.addEventListener('click',()=>{tabs.forEach(x=>x.classList.remove('active'));cs.forEach(x=>x.classList.remove('active'));t.classList.add('active');const id='help'+t.dataset.tab.charAt(0).toUpperCase()+t.dataset.tab.slice(1);const el=$(id);if(el)el.classList.add('active')})})}

/* ═══════ KONAMI ═══════ */
const KONAMI=['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
let konamiIdx=0;
function initKonami(){document.addEventListener('keydown',e=>{if(e.key===KONAMI[konamiIdx]){konamiIdx++;if(konamiIdx===KONAMI.length){konamiIdx=0;setTheme('retro');log('🕹️ KONAMI — RETRO!','success')}}else konamiIdx=0})}

/* ═══════ MATRIX RAIN ═══════ */
let matrixRunning=false,matrixAnim=null;
const ARABIC_CHARS='بسمالرحنيوكلتعدفقثصضطظغشزخجذأؤ٠١٢٣٤٥٦٧٨٩';
function toggleMatrix(){const c=$('matrixCanvas');if(!c)return;if(matrixRunning){matrixRunning=false;cancelAnimationFrame(matrixAnim);c.classList.remove('active');return}matrixRunning=true;c.classList.add('active');const ctx=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;const cols=Math.floor(c.width/16),drops=Array(cols).fill(1);(function draw(){if(!matrixRunning)return;ctx.fillStyle='rgba(0,0,0,0.05)';ctx.fillRect(0,0,c.width,c.height);ctx.fillStyle=getComputedStyle(document.documentElement).getPropertyValue('--accent').trim()||'#33ff33';ctx.font='14px Amiri,serif';for(let i=0;i<drops.length;i++){ctx.fillText(ARABIC_CHARS[Math.floor(Math.random()*ARABIC_CHARS.length)],i*16,drops[i]*16);if(drops[i]*16>c.height&&Math.random()>.975)drops[i]=0;drops[i]++}matrixAnim=requestAnimationFrame(draw)})()}
function initMatrixTrigger(){const l=$('logoWrap');if(!l)return;let c=0,t=null;l.style.cursor='pointer';l.addEventListener('click',()=>{c++;if(t)clearTimeout(t);if(c>=3){c=0;toggleMatrix()}else t=setTimeout(()=>c=0,500)})}

/* ═══════ HIJRI DATE ═══════ */
function initHijriDate(){const el=$('hijriDate');if(!el)return;try{el.textContent=new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura',{day:'numeric',month:'long',year:'numeric'}).format(new Date())}catch{}}

/* ═══════ PIXEL PET ═══════ */
function initPixelPet(){const pet=document.createElement('div');pet.id='pixelPet';pet.className='pixel-pet pet-idle';pet.innerHTML='<img src="'+FOOTER_ICON+'" alt="Bot" />';pet.onclick=()=>playSound('success');const f=document.querySelector('.app-footer');if(f)f.insertBefore(pet,f.firstChild)}

/* ═══════ BREATHING + DHIKR ═══════ */
let breathingActive=false,dhikrCount=0;
function toggleBreathing(){breathingActive=!breathingActive;document.querySelectorAll('.deco-band').forEach(b=>b.classList.toggle('breathing',breathingActive));if(!breathingActive&&dhikrCount>0)log('📿 Dhikr: '+dhikrCount,'success');if(!breathingActive)dhikrCount=0}
function incrementDhikr(){if(!breathingActive)return;dhikrCount++;playSound('click');const c=$('dhikrCounter');if(c)c.textContent=dhikrCount}

/* ═══════ WHISPER ═══════ */
let recognition=null,whisperActive=false;
function toggleWhisper(){if(!('webkitSpeechRecognition' in window||'SpeechRecognition' in window)){log('🎤 Not supported','error');return}if(whisperActive){if(recognition)recognition.stop();whisperActive=false;log('🎤 Off','info');return}const SR=window.SpeechRecognition||window.webkitSpeechRecognition;recognition=new SR();recognition.continuous=true;recognition.interimResults=false;recognition.lang=currentLang==='ar'?'ar-DZ':currentLang==='fr'?'fr-FR':'en-US';recognition.onresult=e=>{for(let i=e.resultIndex;i<e.results.length;i++)if(e.results[i].isFinal){const t=e.results[i][0].transcript.trim();if(t)log('🎤 '+t,'info')}};recognition.onerror=e=>log('🎤 Error: '+e.error,'error');recognition.onend=()=>{if(whisperActive)recognition.start()};recognition.start();whisperActive=true;log('🎤 Whisper on','success')}

function sleep(ms){return new Promise(r=>setTimeout(r,ms))}

${searchJS}

/* ═══════ INIT ═══════ */
function init(){
  initSplash();
  const lw=$('logoWrap');if(lw)lw.innerHTML=LOGO_SVG;
  const cb=$('clearLogBtn'),cpb=$('copyLogBtn'),exb=$('exportLogBtn');
  if(cb)cb.onclick=clearLog;if(cpb)cpb.onclick=copyLog;if(exb)exb.onclick=exportLog;
  initLogFilters();
  const hBtn=$('helpBtn'),hC=$('helpCloseBtn'),hO=$('helpOverlay');
  if(hBtn)hBtn.onclick=openHelp;if(hC)hC.onclick=closeHelp;if(hO)hO.onclick=closeHelp;
  initHelpTabs();
  const sBtn=$('settingsBtn'),sC=$('settingsCloseBtn'),sO=$('settingsOverlay');
  if(sBtn)sBtn.onclick=openSettings;if(sC)sC.onclick=closeSettings;if(sO)sO.onclick=closeSettings;
  const lBtn=$('logBtn'),lC=$('logCloseBtn');
  if(lBtn)lBtn.onclick=toggleLog;if(lC)lC.onclick=closeLog;
  const sTgl=$('soundToggle');if(sTgl){try{soundEnabled=localStorage.getItem('wdiy-sound')==='true'}catch{}sTgl.checked=soundEnabled;sTgl.addEventListener('change',()=>{soundEnabled=sTgl.checked;try{localStorage.setItem('wdiy-sound',soundEnabled)}catch{};if(soundEnabled)playSound('click')})}
  const wBtn=$('whisperBtn');if(wBtn)wBtn.onclick=toggleWhisper;
  const bBtn=$('breathingBtn'),dD=$('dhikrDisplay'),dB=$('dhikrBtn');
  if(bBtn)bBtn.onclick=()=>{toggleBreathing();if(dD)dD.style.display=breathingActive?'flex':'none'};
  if(dB)dB.onclick=incrementDhikr;
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeHelp();closeSettings();closeLog()}});
  const langSel=$('langSelect');if(langSel)langSel.addEventListener('change',()=>setLanguage(langSel.value));
  const themeSel=$('themeSelect');if(themeSel)themeSel.addEventListener('change',()=>setTheme(themeSel.value));
  try{const sl=localStorage.getItem('wdiy-lang'),st=localStorage.getItem('wdiy-theme');if(st)setTheme(st);if(sl)setLanguage(sl)}catch{}
  initKonami();initMatrixTrigger();initHijriDate();initPixelPet();initSearch();
  log('🚀 ${title.replace(/'/g, "\\'")} ready!','success');
}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',init):init();`;
}

function templateCSS(theme) {
  // Use the existing Workshop-DIY CSS — copy from the app's own style.css
  // Read it from the page if available, otherwise use a comprehensive inline version
  return document.querySelector('link[href="style.css"]')
    ? fetchOwnCSS()
    : FALLBACK_CSS;
}

// Attempt to read own stylesheet content
function fetchOwnCSS() {
  try {
    for (const sheet of document.styleSheets) {
      if (sheet.href && sheet.href.includes('style.css')) {
        let css = '';
        for (const rule of sheet.cssRules) css += rule.cssText + '\n';
        return css;
      }
    }
  } catch {}
  return FALLBACK_CSS;
}

const FALLBACK_CSS = `/* Workshop-DIY Template CSS — Generated */
@import url('https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Righteous&family=Tajawal:wght@400;500;700&family=Bangers&family=Orbitron:wght@500;700&display=swap');
[data-theme="mosque-gold"]{--bg:#08091a;--panel:#0b0d24;--accent:#d4a03c;--accent2:#0ea5e9;--glow:rgba(212,160,60,.15);--text:#e4ddd0;--text-muted:#8a7e6e;--border:rgba(212,160,60,.18);--band1:#d4a03c;--band2:#c08c2e;--font-h:'Righteous','Tajawal',sans-serif;--font-b:'Tajawal',system-ui,sans-serif;--bism-color:#d4a03c}
[data-theme="zellige"]{--bg:#041c2c;--panel:#06253a;--accent:#38bdf8;--accent2:#f0abfc;--glow:rgba(56,189,248,.12);--text:#d6eaf8;--text-muted:#6b9cc0;--border:rgba(56,189,248,.18);--band1:#38bdf8;--band2:#0284c7;--font-h:'Righteous','Tajawal',sans-serif;--font-b:'Tajawal',system-ui,sans-serif;--bism-color:#7dd3fc}
[data-theme="andalus"]{--bg:#0a1a0a;--panel:#0d200e;--accent:#4ade80;--accent2:#fbbf24;--glow:rgba(74,222,128,.12);--text:#d5eed5;--text-muted:#6b9e6b;--border:rgba(74,222,128,.18);--band1:#4ade80;--band2:#16a34a;--font-h:'Righteous','Tajawal',sans-serif;--font-b:'Tajawal',system-ui,sans-serif;--bism-color:#86efac}
[data-theme="space"]{--bg:#0c0020;--panel:#110030;--accent:#c084fc;--accent2:#22d3ee;--glow:rgba(192,132,252,.15);--text:#e8dff8;--text-muted:#8b7aad;--border:rgba(192,132,252,.2);--band1:#c084fc;--band2:#7c3aed;--font-h:'Righteous','Tajawal',sans-serif;--font-b:'Tajawal',system-ui,sans-serif;--bism-color:#c084fc}
[data-theme="jungle"]{--bg:#0a1408;--panel:#0f1e0c;--accent:#a3e635;--accent2:#fb923c;--glow:rgba(163,230,53,.12);--text:#dde8d0;--text-muted:#7a9a5e;--border:rgba(163,230,53,.18);--band1:#a3e635;--band2:#65a30d;--font-h:'Bangers','Tajawal',sans-serif;--font-b:'Tajawal',system-ui,sans-serif;--bism-color:#a3e635}
[data-theme="robot"]{--bg:#0a0f1a;--panel:#0e1525;--accent:#3b82f6;--accent2:#f97316;--glow:rgba(59,130,246,.12);--text:#d0ddf0;--text-muted:#6882a8;--border:rgba(59,130,246,.18);--band1:#3b82f6;--band2:#1d4ed8;--font-h:'Orbitron','Tajawal',sans-serif;--font-b:'Tajawal',system-ui,sans-serif;--bism-color:#60a5fa}
[data-theme="riad"]{--bg:#faf5ef;--panel:#fff;--accent:#c2703e;--accent2:#1a7a5a;--glow:rgba(194,112,62,.08);--text:#3a2e22;--text-muted:#8a7560;--border:rgba(194,112,62,.2);--band1:#c2703e;--band2:#a85c2e;--font-h:'Amiri','Tajawal',serif;--font-b:'Tajawal',system-ui,sans-serif;--bism-color:#c2703e}
[data-theme="medina"]{--bg:#f0f7f7;--panel:#fff;--accent:#0d9488;--accent2:#7c3aed;--glow:rgba(13,148,136,.08);--text:#1a2e2e;--text-muted:#5a7a7a;--border:rgba(13,148,136,.2);--band1:#0d9488;--band2:#0f766e;--font-h:'Amiri','Tajawal',serif;--font-b:'Tajawal',system-ui,sans-serif;--bism-color:#0d9488}
[data-theme="retro"]{--bg:#0a0a0a;--panel:#0d0d0d;--accent:#33ff33;--accent2:#33ff33;--glow:rgba(51,255,51,.1);--text:#33ff33;--text-muted:#1a9a1a;--border:rgba(51,255,51,.2);--band1:#33ff33;--band2:#1a9a1a;--font-h:'Orbitron',monospace;--font-b:'Courier New',monospace;--bism-color:#33ff33}
*{margin:0;padding:0;box-sizing:border-box}
body{background:var(--bg);color:var(--text);font-family:var(--font-b);min-height:100vh}
.app{max-width:900px;margin:0 auto;padding:1rem;position:relative}
h1,h2,h3{font-family:var(--font-h);color:var(--accent)}
.header{text-align:center;padding:1rem 0}
.title-block{display:flex;align-items:center;justify-content:center;gap:.8rem}
.header-right{display:flex;align-items:center;justify-content:center;gap:.8rem;margin-top:.5rem}
.header-buttons{display:flex;gap:.3rem}
.btn-icon-only{background:none;border:1px solid var(--border);color:var(--text);width:36px;height:36px;border-radius:8px;cursor:pointer;font-size:1rem;display:flex;align-items:center;justify-content:center}
.btn-icon-only:hover{border-color:var(--accent);background:var(--glow)}
.btn-sm{background:var(--panel);border:1px solid var(--border);color:var(--text);padding:4px 10px;border-radius:6px;cursor:pointer;font-size:.75rem;display:inline-flex;align-items:center;gap:4px}
.btn-sm:hover{border-color:var(--accent)}
.btn-sm.primary{background:var(--accent);color:var(--bg);border-color:var(--accent)}
.status-pill{display:inline-flex;align-items:center;gap:6px;padding:4px 12px;border-radius:99px;background:var(--panel);border:1px solid var(--border);font-size:.75rem}
.status-dot{width:8px;height:8px;border-radius:50%;background:#ef4444}
.status-pill.connected .status-dot{background:#4ade80}
.bismillah{text-align:center;font-family:'Amiri',serif;font-size:.9rem;color:var(--bism-color,var(--accent));opacity:.7;margin-bottom:.5rem;letter-spacing:1px}
.bism-ornament{margin:0 .5rem}
.deco-band{height:3px;background:linear-gradient(90deg,var(--band1,var(--accent)),var(--band2,var(--accent2)));border-radius:2px;margin:.3rem 0;opacity:.5}
.deco-band.breathing{animation:breathe 4s ease-in-out infinite}
@keyframes breathe{0%,100%{opacity:.3;height:3px}50%{opacity:.8;height:6px}}
.card{background:var(--panel);border:1px solid var(--border);border-radius:12px;padding:1.2rem;margin:.8rem 0}
.card-header{margin-bottom:.8rem}
.card-title{font-family:var(--font-h);font-size:1.1rem;color:var(--text)}
.card-subtitle{font-size:.75rem;color:var(--text-muted)}
.version-tag{font-size:.6rem;padding:2px 6px;border-radius:4px;background:var(--glow);color:var(--accent)}
details.collapsible{margin:.5rem 0}
details.collapsible>summary{font-family:var(--font-h);padding:.8rem 1rem;background:var(--panel);border:1px solid var(--border);border-radius:10px;cursor:pointer;list-style:none;color:var(--text);transition:border-color .2s}
details.collapsible>summary::-webkit-details-marker{display:none}
details.collapsible>summary:hover{border-color:var(--accent)}
details.collapsible[open]>summary{border-radius:10px 10px 0 0;border-bottom:none;color:var(--accent)}
details.collapsible>.card{margin-top:0;border-radius:0 0 10px 10px;border-top:none}
.icon{margin-right:.4rem}
p{line-height:1.7;margin:.5rem 0;font-size:.88rem}
.code-block{position:relative;background:rgba(0,0,0,.4);border:1px solid var(--border);border-radius:8px;padding:1rem;margin:.8rem 0;overflow-x:auto}
.code-block pre{margin:0;white-space:pre-wrap;word-break:break-word}
.code-block code{font-family:'Courier New',monospace;font-size:.78rem;line-height:1.5;color:var(--accent)}
.code-block .cb-lang{position:absolute;top:6px;right:8px;font-size:.6rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:.5px}
.light-theme .code-block{background:rgba(0,0,0,.06)}
.url-input{width:100%;padding:.5rem .8rem;background:var(--panel);border:1px solid var(--border);border-radius:8px;color:var(--text);font-size:.85rem;font-family:var(--font-b)}
.url-input:focus{outline:none;border-color:var(--accent)}
.url-input::placeholder{color:var(--text-muted)}
.btn-action{display:inline-flex;align-items:center;gap:.5rem;padding:.55rem 1.2rem;background:var(--accent);color:var(--bg);border:none;border-radius:8px;font-family:var(--font-h);font-size:.85rem;cursor:pointer}
.btn-action:hover{filter:brightness(1.15)}
.btn-action.secondary{background:transparent;color:var(--accent);border:1px solid var(--accent)}
.sidebar-overlay{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:99;display:none}
.sidebar-overlay.open{display:block}
.sidebar{position:fixed;top:0;right:0;bottom:0;width:320px;background:var(--panel);border-left:1px solid var(--border);z-index:100;transform:translateX(100%);transition:transform .3s;display:flex;flex-direction:column;overflow:hidden}
.sidebar.sidebar-left{left:0;right:auto;border-left:none;border-right:1px solid var(--border);transform:translateX(-100%)}
.sidebar.open{transform:translateX(0)}
.sidebar-header{display:flex;align-items:center;justify-content:space-between;padding:.8rem 1rem;border-bottom:1px solid var(--border)}
.sidebar-title{font-family:var(--font-h);font-size:.95rem;color:var(--text)}
.sidebar-body{flex:1;overflow-y:auto;padding:1rem}
.sidebar-footer{padding:.5rem 1rem;border-top:1px solid var(--border);font-size:.7rem;color:var(--text-muted);display:flex;justify-content:space-between;align-items:center}
.sidebar-group{margin:.8rem 0}
.sidebar-label{font-size:.7rem;font-weight:700;color:var(--accent);text-transform:uppercase;letter-spacing:.5px;margin-bottom:.3rem;display:block}
.sidebar-select{width:100%;padding:.4rem .6rem;background:var(--bg);border:1px solid var(--border);border-radius:6px;color:var(--text);font-size:.85rem}
.toggle-ctrl{display:flex;align-items:center;gap:.5rem;cursor:pointer;font-size:.85rem;color:var(--text)}
.help-tabs{display:flex;border-bottom:1px solid var(--border);padding:0 1rem}
.help-tab{flex:1;padding:.5rem;text-align:center;background:none;border:none;color:var(--text-muted);cursor:pointer;font-size:.8rem;border-bottom:2px solid transparent}
.help-tab.active{color:var(--accent);border-bottom-color:var(--accent)}
.help-content{display:none}
.help-content.active{display:block}
.help-item>summary{cursor:pointer;color:var(--accent);font-size:.85rem;padding:.3rem 0}
.help-item>p{font-size:.8rem;color:var(--text-muted);padding:.3rem 0 .5rem .5rem}
.help-step{display:flex;gap:.6rem;align-items:flex-start;margin:.5rem 0}
.help-step-num{width:24px;height:24px;border-radius:50%;background:var(--accent);color:var(--bg);display:flex;align-items:center;justify-content:center;font-size:.7rem;font-weight:700;flex-shrink:0}
.wiki-entry{margin:.8rem 0}
.wiki-entry h3{font-size:.9rem;margin-bottom:.3rem}
.wiki-entry p{font-size:.8rem;color:var(--text-muted)}
.log{font-family:'Courier New',monospace;font-size:.75rem}
.log-line{padding:2px 0;border-bottom:1px solid rgba(255,255,255,.03)}
.log-line.success{color:#4ade80}
.log-line.error{color:#ef4444}
.log-line.tx{color:var(--accent)}
.log-line.rx{color:var(--accent2)}
.log-controls{display:flex;gap:.3rem;align-items:center}
.log-filters{display:flex;gap:2px;padding:.5rem 1rem}
.log-filter{padding:3px 8px;border-radius:4px;background:none;border:1px solid var(--border);color:var(--text-muted);cursor:pointer;font-size:.7rem}
.log-filter.active{background:var(--accent);color:var(--bg);border-color:var(--accent)}
.log-body{flex:1;overflow-y:auto;padding:.5rem 1rem}
.resize-handle{position:absolute;left:0;top:0;bottom:0;width:4px;cursor:col-resize;background:transparent;z-index:1}
.resize-handle:hover,.resize-handle.active{background:var(--accent)}
body.log-open{padding-right:var(--log-width,320px)}
.toast-indicator{display:none;position:fixed;bottom:2rem;left:50%;transform:translateX(-50%);z-index:200}
.toast-inner{display:flex;align-items:center;gap:.6rem;padding:.6rem 1.2rem;background:var(--panel);border:1px solid var(--border);border-radius:99px;box-shadow:0 4px 20px rgba(0,0,0,.3)}
.toast-text{font-size:.8rem;color:var(--text)}
.spinner{width:16px;height:16px;border:2px solid var(--border);border-top-color:var(--accent);border-radius:50%;animation:spin .8s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.splash{position:fixed;inset:0;background:var(--bg);z-index:9999;display:flex;align-items:center;justify-content:center;transition:opacity .5s}
.splash.hidden{opacity:0;pointer-events:none}
.splash-inner{text-align:center}
.splash-title{font-family:var(--font-h);font-size:1.5rem;color:var(--accent);margin:.5rem 0}
.splash-sub{font-size:.85rem;color:var(--text-muted)}
.splash-hint{font-size:.7rem;color:var(--text-muted);margin-top:1rem;opacity:.5}
.app-footer{text-align:center;padding:1rem 0;font-size:.7rem;color:var(--text-muted);display:flex;align-items:center;justify-content:center;gap:.8rem}
.app-footer a{color:var(--accent);text-decoration:none}
.pixel-pet{width:32px;height:32px;cursor:pointer;transition:transform .3s}
.pixel-pet img{width:100%;filter:grayscale(.5);transition:filter .3s}
.pixel-pet:hover img{filter:none}
.pet-idle{animation:wobble 3s ease-in-out infinite}
.pet-happy{animation:bounce .5s ease 3}
.pet-sad{opacity:.5;transform:rotate(-10deg)}
.pet-sleep{opacity:.3}
@keyframes wobble{0%,100%{transform:rotate(0)}25%{transform:rotate(3deg)}75%{transform:rotate(-3deg)}}
@keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
.matrix-canvas{position:fixed;inset:0;z-index:9997;display:none;pointer-events:none}
.matrix-canvas.active{display:block}
.debug-panel{position:fixed;top:8px;right:8px;background:rgba(0,0,0,.8);color:#33ff33;font-family:monospace;font-size:.7rem;padding:4px 8px;border-radius:4px;z-index:9999;display:none}
.debug-panel.active{display:block}
.badge{font-size:.65rem;padding:2px 6px;border-radius:4px;background:var(--glow);color:var(--accent)}
.dhikr-display{display:flex;align-items:center;gap:.5rem;margin-top:.5rem;font-size:.85rem}
.dhikr-count{font-family:var(--font-h);font-size:1.2rem;color:var(--accent)}
.chat-input-row{display:flex;gap:.4rem;padding:.5rem 1rem}
.chat-input{flex:1;padding:.4rem .6rem;background:var(--bg);border:1px solid var(--border);border-radius:6px;color:var(--text);font-size:.8rem}
.chat-input:focus{outline:none;border-color:var(--accent)}
.pulse-success{animation:pulseGlow .7s ease}
.pulse-error{animation:pulseErr .7s ease}
@keyframes pulseGlow{0%,100%{text-shadow:none}50%{text-shadow:0 0 12px var(--accent)}}
@keyframes pulseErr{0%,100%{text-shadow:none}50%{text-shadow:0 0 12px #ef4444}}
@media(max-width:600px){.sidebar{width:100%}body.log-open{padding-right:0}.header-buttons{gap:.2rem}.title-block{flex-direction:column;gap:.3rem}}
[dir=rtl] .sidebar{left:0;right:auto;border-right:1px solid var(--border);border-left:none;transform:translateX(-100%)}
[dir=rtl] .sidebar.sidebar-left{right:0;left:auto;border-left:1px solid var(--border);border-right:none;transform:translateX(100%)}
[dir=rtl] .sidebar.open{transform:translateX(0)}
[dir=rtl] .icon{margin-right:0;margin-left:.4rem}
`;


function buildContentMap() {
  const rawLines = pdfData.text.split('\n');
  const sections = [];
  let currentSection = { title: 'Introduction', blocks: [], level: 1 };

  // ── Boilerplate patterns to skip ──
  const boilerplateRe = /^(©|copyright|isbn|all rights reserved|published by|printed in|library of congress|cataloguing|declaration |no part of this|permission|phone:|fax:|www\.|http)/i;
  const pageNumRe = /^\s*\d{1,4}\s*$/;
  const junkRe = /^[●•■□▪▸▹◆◇✦✧★☆\-–—]{1,3}\s*\d*\s*[●•■□▪▸▹◆◇✦✧★☆\-–—]*$/;

  // ── Code detection ──
  function isCodeLine(line) {
    const t = line.trim();
    if (t.length < 3) return false;
    // Strong signals: assignment, function calls, imports, brackets, semicolons
    if (/^(import |from |def |class |function |const |let |var |if |for |while |return |#include|#define|void |int |float )/.test(t)) return true;
    if (/[=(){}\[\];]/.test(t) && /[a-z_]\w*\s*[=(.]/.test(t)) return true;
    if (/^\s*#\s*\w/.test(t) && !/^#+\s+[A-Z]/.test(t)) return true; // comments but not markdown headings
    if (/^\s*(print|println|console\.|System\.|GPIO|spi\.|self\.)/.test(t)) return true;
    if (/\.(open|close|read|write|send|recv|connect|setup|loop)\s*\(/.test(t)) return true;
    if (/0x[0-9a-fA-F]+|>>|<<|\|=|&=|\+=|-=/.test(t)) return true;
    // High density of special chars
    const specials = (t.match(/[=(){}\[\];:,.<>!&|^~+\-*/\\@#$%]/g) || []).length;
    if (specials / t.length > 0.15 && t.length > 15) return true;
    return false;
  }

  // ── Heading detection ──
  function isHeading(line, nextLine) {
    const t = line.trim();
    if (t.length < 3 || t.length > 100) return false;
    if (boilerplateRe.test(t) || pageNumRe.test(t)) return false;
    if (isCodeLine(t)) return false;
    // Chapter/section markers
    if (/^(chapter|section|part|appendix|module|lesson|unit)\s+\d/i.test(t)) return 1;
    // Numbered headings: "1. Title" or "1.2 Title"
    if (/^\d+(\.\d+)*\.?\s+[A-Z]/.test(t) && t.split(' ').length < 12) return 2;
    // ALL CAPS (but not code, not too long)
    if (t === t.toUpperCase() && /[A-Z]{3,}/.test(t) && t.length < 80 && !/[=(){}\[\];]/.test(t)) return 1;
    // Title case short line not ending in punctuation, followed by empty or different content
    if (t.length < 65 && /^[A-Z]/.test(t) && !/[.!?,;:)]$/.test(t) && t.split(' ').length < 10) {
      if (!nextLine || nextLine.trim() === '' || nextLine.trim().length > t.length * 1.5) return 2;
    }
    return 0;
  }

  // ── Process lines into sections with typed blocks ──
  let i = 0;
  while (i < rawLines.length) {
    const line = rawLines[i];
    const trimmed = line.trim();
    const nextLine = rawLines[i + 1] || '';

    // Skip junk
    if (!trimmed || pageNumRe.test(trimmed) || junkRe.test(trimmed)) { i++; continue; }

    // Skip boilerplate
    if (boilerplateRe.test(trimmed)) {
      // Skip until next non-boilerplate
      while (i < rawLines.length && (boilerplateRe.test(rawLines[i]?.trim()) || rawLines[i]?.trim().length < 3)) i++;
      continue;
    }

    // Check heading
    const headingLevel = isHeading(trimmed, nextLine);
    if (headingLevel && currentSection.blocks.length > 0) {
      sections.push(finalizeSection(currentSection));
      currentSection = { title: trimmed, blocks: [], level: headingLevel };
      i++;
      continue;
    }

    // Code block: collect consecutive code lines
    if (isCodeLine(trimmed)) {
      const codeLines = [];
      while (i < rawLines.length) {
        const cl = rawLines[i]?.trim();
        if (!cl && codeLines.length > 0) { codeLines.push(''); i++; continue; } // allow blank lines in code
        if (!cl || (!isCodeLine(cl) && cl.length > 40 && !/^\s/.test(rawLines[i]))) break;
        codeLines.push(rawLines[i]); // preserve original indentation
        i++;
      }
      // Remove trailing empty lines
      while (codeLines.length && !codeLines[codeLines.length - 1].trim()) codeLines.pop();
      if (codeLines.length > 0) {
        currentSection.blocks.push({ type: 'code', content: codeLines.join('\n') });
      }
      continue;
    }

    // Prose: collect consecutive text lines into a paragraph
    const proseLines = [];
    while (i < rawLines.length) {
      const pl = rawLines[i]?.trim();
      if (!pl) { i++; break; } // blank line = paragraph break
      if (isHeading(pl, rawLines[i + 1] || '')) break;
      if (isCodeLine(pl)) break;
      if (boilerplateRe.test(pl) || pageNumRe.test(pl)) { i++; continue; }
      proseLines.push(pl);
      i++;
    }
    if (proseLines.length > 0) {
      currentSection.blocks.push({ type: 'prose', content: proseLines.join(' ') });
    }
  }

  if (currentSection.blocks.length > 0) {
    sections.push(finalizeSection(currentSection));
  }

  // Filter out near-empty sections
  const filtered = sections.filter(s => s.blocks.length > 0 && s.wordCount > 10);

  return {
    sections: filtered.slice(0, 50),
    totalWords: pdfData.wordCount,
    headings: pdfData.headings.slice(0, 30),
    pageCount: pdfData.pageCount || 1,
    fileName: pdfData.fileName
  };
}

function finalizeSection(section) {
  const wordCount = section.blocks.reduce((sum, b) => sum + countWords(b.content), 0);
  return { ...section, wordCount };
}

function buildHtmlPrompt(title, theme, strategy, contentMap, includeImages, includeSearch) {
  const sectionsSummary = contentMap.sections.slice(0, 20).map((s, i) =>
    `Section ${i + 1}: "${s.title}" (${s.wordCount} words, level ${s.level}, ${s.blocks.filter(b=>b.type==='code').length} code blocks)`
  ).join('\n');

  const contentSample = contentMap.sections.slice(0, 15).map(s => {
    const text = s.blocks.map(b => b.type === 'code' ? '[CODE BLOCK]\n' + b.content.slice(0, 200) : b.content.slice(0, 300)).join('\n');
    return `=== ${s.title} ===\n${text.slice(0, 800)}`;
  }).join('\n\n');

  return `You are a web developer. Generate a complete index.html file for a Workshop-DIY web app.

APP TITLE: ${title}
DEFAULT THEME: ${theme}
STRATEGY: ${strategy} (${strategy === 'faithful' ? 'preserve all PDF content exactly as-is' : strategy === 'interactive' ? 'add collapsibles, tabs, and interactive elements' : 'condense into key sections'})
INCLUDE IMAGE PLACEHOLDERS: ${includeImages}
INCLUDE SEARCH: ${includeSearch}

The HTML must follow Workshop-DIY conventions:
- data-theme="${theme}" on <html>
- Bismillah header (بِسْمِ ٱللَّٰهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ)
- Logo wrap div, title block, header buttons (help ❓, settings ⚙️, log 📜)
- Status pill
- Main card + collapsible <details> sections for each content section
- Footer with Workshop-DIY credit and hijri date
- Sidebar panels: Help (left), Settings (right, with lang/theme selects), Log (right docked)
- Toast indicator
- Link style.css and script.js
- Google Fonts: Amiri, Righteous, Tajawal, Bangers, Orbitron
- All text elements should have data-i18n attributes

PDF STRUCTURE (${contentMap.sections.length} sections):
${sectionsSummary}

PDF CONTENT (first sections):
${contentSample}

Generate ONLY the HTML code. No markdown, no explanation. Start with <!doctype html>.`;
}

function buildJsPrompt(title, theme, contentMap, includeSearch) {
  return `You are a web developer. Generate a complete script.js for a Workshop-DIY web app called "${title}".

The JS must include ALL of these Workshop-DIY template features:
1. LANG object with en, fr, ar translations (translate the content section titles)
2. setLanguage() with data-i18n, RTL for Arabic
3. setTheme() with 8 themes + retro (Konami unlock)
4. Sound effects (Web Audio API: click, success, error)
5. Musical theme melodies (each theme has a 3-note melody)
6. Activity log with typewriter mode, filters (All/Info/✓/✗/TX/RX), export
7. Toast, status pill
8. Splash screen (2.5s auto-dismiss)
9. Panels: Help (left overlay), Settings (right overlay), Log (right docked, resizable)
10. Help tabs (FAQ, How-To, Wiki)
11. Breathing guide with dhikr counter
12. Whisper mode (Web Speech API)
13. Pixel pet in footer (happy/sad/sleep states)
14. Hijri date (Intl.DateTimeFormat)
15. Konami code → retro theme
16. Morse code (long-press log line → blink status dot)
17. Matrix rain (triple-click logo)
18. Ghost users (cross-tab cursors via localStorage)
19. Night mode (auto-detect sunset)
20. Logo tracker (magnetic eyes follow cursor)
21. Debug panel (?debug=1)
22. Version checker
23. App-to-app messaging (localStorage events)
${includeSearch ? '24. Search functionality — filter content sections by keyword' : ''}

CONTENT SECTIONS for the app (use these as data for FAQ, help text, etc.):
${contentMap.sections.slice(0, 10).map(s => `"${s.title}"`).join(', ')}

Generate ONLY the JavaScript code. No markdown, no explanation. Start with a comment header.`;
}

function buildCssPrompt(theme) {
  return `You are a web developer. Generate a complete style.css for a Workshop-DIY web app.

Must include ALL of these:
1. 8 theme definitions via [data-theme="name"] with CSS variables:
   --bg, --panel, --accent, --accent2, --glow, --glow2, --text, --text-muted, --border
   --band1, --band2, --band3, --font-h, --font-b, --card-ornament, --summary-marker, --bism-color
   Themes: mosque-gold, zellige, andalus, riad (light), medina (light), space, jungle, robot
2. Retro theme (CRT scanlines, green phosphor, monospace)
3. .light-theme overrides
4. Base styles: *, body, .app (max-width:900px centered)
5. .deco-band (top/bottom decorative gradient bars, .breathing animation)
6. .header (bismillah, title-block, logo-wrap, header-buttons, status-pill)
7. .card (glass/border style, ornament ::before)
8. details.collapsible with styled summary (marker replaced with --summary-marker)
9. .sidebar (right slide-in, .sidebar-left for left), .sidebar-overlay, .open state
10. .log panel (docked right, resize-handle, .log-line colored by type, .log-filter buttons)
11. .toast-indicator (centered, spinner animation)
12. .splash (fullscreen, fade-out .hidden transition)
13. .pixel-pet states (idle wobble, happy bounce, sad droop, sleep fade)
14. .matrix-canvas (fixed fullscreen, hidden by default, .active to show)
15. .debug-panel (fixed top-right)
16. .btn-icon-only, .btn-sm, .badge, .version-tag, .version-update
17. Responsive: sidebar full-width on mobile, font adjustments
18. RTL: [dir=rtl] overrides for sidebars, margins, text-align
19. Transitions and animations: fadeIn, pulse, spin
20. Google Fonts: Amiri, Righteous, Tajawal, Bangers, Orbitron
21. Chat input row at bottom of log panel
22. Focus trap styles, ARIA-friendly

Generate ONLY the CSS code. No markdown, no explanation. Start with a comment header.`;
}

async function callClaude(prompt, maxTokens, proxyUrl) {
  const url = proxyUrl || 'https://api.anthropic.com/v1/messages';
  const resp = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: maxTokens,
      messages: [{ role: 'user', content: prompt }]
    })
  });

  if (!resp.ok) {
    const errText = await resp.text();
    throw new Error(`API error ${resp.status}: ${errText.slice(0, 200)}`);
  }

  const data = await resp.json();
  let text = data.content?.[0]?.text || '';

  // Strip any markdown fences
  text = text.replace(/^```(?:html|javascript|js|css)?\n?/gm, '').replace(/```$/gm, '').trim();

  return text;
}

function displayGeneratedApp() {
  $('genProgress').style.display = 'none';
  $('genOutput').style.display = '';

  // Show file sizes
  const setSize = (id, content) => { const el = $(id); if (el) el.textContent = `${(content.length / 1024).toFixed(1)} KB`; };
  setSize('genHtmlSize', generatedFiles.html);
  setSize('genJsSize', generatedFiles.js);
  setSize('genCssSize', generatedFiles.css);
  setSize('genZipSize', generatedFiles.html + generatedFiles.js + generatedFiles.css);

  // Show code in tabs
  const setCode = (id, code) => { const el = $(id); if (el) el.textContent = code; };
  setCode('genHtmlCode', generatedFiles.html);
  setCode('genJsCode', generatedFiles.js);
  setCode('genCssCode', generatedFiles.css);

  // Live preview in iframe
  const frame = $('previewFrame');
  if (frame) {
    const previewHtml = generatedFiles.html
      .replace(/<link[^>]*href="style\.css"[^>]*>/, `<style>${generatedFiles.css}</style>`)
      .replace(/<script[^>]*src="script\.js"[^>]*><\/script>/, `<script>${generatedFiles.js}<\/script>`);
    frame.srcdoc = previewHtml;
  }

  // Init code tabs
  document.querySelectorAll('#genCodeTabs .tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#genCodeTabs .tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('#genOutput .tab-content').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      const t = $(btn.dataset.gentab);
      if (t) t.classList.add('active');
    });
  });
}

function downloadGenFile(type) {
  if (type === 'zip') { downloadGenZip(); return; }

  const map = { html: { name: 'index.html', mime: 'text/html' }, js: { name: 'script.js', mime: 'text/javascript' }, css: { name: 'style.css', mime: 'text/css' } };
  const info = map[type]; if (!info) return;
  const content = generatedFiles[type]; if (!content) { log('❌ File not generated yet', 'error'); return; }

  const blob = new Blob([content], { type: info.mime });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
  a.download = info.name; a.click(); URL.revokeObjectURL(a.href);
  log(`💾 Downloaded ${info.name}`, 'success');
}

async function downloadGenZip() {
  if (!generatedFiles.html) { log('❌ No files generated yet', 'error'); return; }

  log('📦 Creating ZIP...', 'info');
  showToast('Creating ZIP...');

  // Minimal ZIP builder (no library needed)
  const files = [
    { name: 'index.html', content: generatedFiles.html },
    { name: 'script.js', content: generatedFiles.js },
    { name: 'style.css', content: generatedFiles.css },
    { name: 'manifest.json', content: JSON.stringify({ name: $('genAppTitle')?.value || 'My App', short_name: 'App', start_url: 'index.html', display: 'standalone', background_color: '#08091a', theme_color: '#d4a03c' }, null, 2) }
  ];

  const zip = buildZip(files);
  const blob = new Blob([zip], { type: 'application/zip' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
  const title = ($('genAppTitle')?.value || 'web-app').replace(/\s+/g, '-').toLowerCase();
  a.download = `${title}-v1.0.zip`; a.click(); URL.revokeObjectURL(a.href);

  hideToast();
  log(`📦 Downloaded ${title}-v1.0.zip`, 'success');
}

// Minimal ZIP file builder — pure JS, no dependencies
function buildZip(files) {
  const enc = new TextEncoder();
  const centralDir = [];
  const localParts = [];
  let offset = 0;

  for (const file of files) {
    const data = enc.encode(file.content);
    const nameBytes = enc.encode(file.name);
    const crc = crc32(data);
    const now = new Date();
    const dosTime = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
    const dosDate = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();

    // Local file header
    const local = new Uint8Array(30 + nameBytes.length + data.length);
    const lv = new DataView(local.buffer);
    lv.setUint32(0, 0x04034b50, true); // signature
    lv.setUint16(4, 20, true); // version
    lv.setUint16(8, 0, true); // compression (store)
    lv.setUint16(12, dosTime, true);
    lv.setUint16(14, dosDate, true);
    lv.setUint32(16, crc, true);
    lv.setUint32(20, data.length, true); // compressed
    lv.setUint32(24, data.length, true); // uncompressed
    lv.setUint16(28, nameBytes.length, true);
    local.set(nameBytes, 30);
    local.set(data, 30 + nameBytes.length);
    localParts.push(local);

    // Central directory entry
    const central = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(central.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(12, dosTime, true);
    cv.setUint16(14, dosDate, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, data.length, true);
    cv.setUint32(24, data.length, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint32(42, offset, true); // local header offset
    central.set(nameBytes, 46);
    centralDir.push(central);

    offset += local.length;
  }

  // End of central directory
  const cdSize = centralDir.reduce((s, c) => s + c.length, 0);
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(8, files.length, true);
  ev.setUint16(10, files.length, true);
  ev.setUint32(12, cdSize, true);
  ev.setUint32(16, offset, true);

  // Combine
  const total = offset + cdSize + 22;
  const result = new Uint8Array(total);
  let pos = 0;
  for (const part of localParts) { result.set(part, pos); pos += part.length; }
  for (const cd of centralDir) { result.set(cd, pos); pos += cd.length; }
  result.set(eocd, pos);
  return result;
}

// CRC-32 for ZIP
function crc32(data) {
  let crc = 0xFFFFFFFF;
  for (let i = 0; i < data.length; i++) {
    crc ^= data[i];
    for (let j = 0; j < 8; j++) crc = (crc >>> 1) ^ (crc & 1 ? 0xEDB88320 : 0);
  }
  return (crc ^ 0xFFFFFFFF) >>> 0;
}

function initGenerator() {
  const genBtn = $('generateAppBtn');
  if (genBtn) genBtn.addEventListener('click', generateWebApp);

  const regenBtn = $('regenerateBtn');
  if (regenBtn) regenBtn.addEventListener('click', generateWebApp);

  // Mode radio toggle — show/hide proxy settings
  document.querySelectorAll('input[name="genMode"]').forEach(radio => {
    radio.addEventListener('change', () => {
      const ps = $('proxySettings');
      if (ps) ps.style.display = radio.value === 'ai' && radio.checked ? '' : 'none';
    });
  });

  const previewBtn = $('previewFullBtn');
  if (previewBtn) previewBtn.addEventListener('click', () => {
    if (!generatedFiles.html) return;
    const previewHtml = generatedFiles.html
      .replace(/<link[^>]*href="style\.css"[^>]*>/, `<style>${generatedFiles.css}</style>`)
      .replace(/<script[^>]*src="script\.js"[^>]*><\/script>/, `<script>${generatedFiles.js}<\/script>`);
    const w = window.open('', '_blank');
    if (w) { w.document.write(previewHtml); w.document.close(); }
  });

  // Run fidelity check on generated output
  const fidelityBtn = $('runFidelityAfterBtn');
  if (fidelityBtn) fidelityBtn.addEventListener('click', () => {
    if (!generatedFiles.html || !pdfData) { log('❌ Need both PDF and generated app', 'error'); return; }
    const fullHtml = generatedFiles.html
      .replace(/<link[^>]*href="style\.css"[^>]*>/, `<style>${generatedFiles.css}</style>`)
      .replace(/<script[^>]*src="script\.js"[^>]*><\/script>/, `<script>${generatedFiles.js}<\/script>`);
    extractWebContent(fullHtml);
    runFidelityCheck();
    log('🔍 Fidelity check ran on generated output', 'success');
  });
}

/* ═══════ INIT ═══════ */

function init() {
  initSplash();

  // Logo
  const lw = $('logoWrap'); if (lw) lw.innerHTML = LOGO_SVG;

  // Log buttons
  const cb=$('clearLogBtn'),cpb=$('copyLogBtn'),exb=$('exportLogBtn');
  if(cb)cb.onclick=clearLog; if(cpb)cpb.onclick=copyLog; if(exb)exb.onclick=exportLog;
  initLogFilters();

  // Panels
  const hBtn=$('helpBtn'),hClose=$('helpCloseBtn'),hOv=$('helpOverlay');
  if(hBtn)hBtn.onclick=openHelp; if(hClose)hClose.onclick=closeHelp; if(hOv)hOv.onclick=closeHelp;
  initHelpTabs();

  const sBtn=$('settingsBtn'),sClose=$('settingsCloseBtn'),sOv=$('settingsOverlay');
  if(sBtn)sBtn.onclick=openSettings; if(sClose)sClose.onclick=closeSettings; if(sOv)sOv.onclick=closeSettings;

  const lBtn=$('logBtn'),lClose=$('logCloseBtn');
  if(lBtn)lBtn.onclick=toggleLog; if(lClose)lClose.onclick=closeLog;
  initLogResize();

  // Sound
  const soundTgl=$('soundToggle');
  if(soundTgl){try{soundEnabled=localStorage.getItem('wdiy-sound')==='true'}catch{}soundTgl.checked=soundEnabled;soundTgl.addEventListener('change',()=>{soundEnabled=soundTgl.checked;try{localStorage.setItem('wdiy-sound',soundEnabled)}catch{}if(soundEnabled)playSound('click')})}

  // Whisper, breathing, music
  const whisperBtn=$('whisperBtn'); if(whisperBtn)whisperBtn.onclick=toggleWhisper;
  const breathBtn=$('breathingBtn'),dhikrDisp=$('dhikrDisplay'),dhikrBtn2=$('dhikrBtn');
  if(breathBtn)breathBtn.onclick=()=>{toggleBreathing();if(dhikrDisp)dhikrDisp.style.display=breathingActive?'flex':'none'};
  if(dhikrBtn2)dhikrBtn2.onclick=incrementDhikr;
  const musicBtn=$('musicBtn'); if(musicBtn)musicBtn.onclick=toggleMusicMode;

  // Keyboard
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeAllPanels();
  });

  // Language & Theme
  const langSel=$('langSelect'); if(langSel)langSel.addEventListener('change',()=>setLanguage(langSel.value));
  const themeSel=$('themeSelect'); if(themeSel)themeSel.addEventListener('change',()=>setTheme(themeSel.value));

  // Restore prefs
  try{const sl=localStorage.getItem('wdiy-lang'),st=localStorage.getItem('wdiy-theme');if(st)setTheme(st);if(sl)setLanguage(sl)}catch{}

  // Features
  initKonami(); initMorseLog(); initMatrixTrigger(); initDebug(); initTimeTravel(); initHijriDate();
  initPixelPet(); initNightMode(); initAIChat();
  initGhostUsers(); initShakeReport(); checkVersion(); initLogoTracker(); initAR();
  onAppMessage(msg => log(`📨 ${msg.from}: ${msg.type}`, 'rx'));

  // PWA manifest (skip on file://)
  if (location.protocol !== 'file:') {
    const link = document.createElement('link'); link.rel = 'manifest'; link.href = 'manifest.json';
    document.head.appendChild(link);
  }

  // PDF Fidelity Checker
  initUploads();
  initGenerator();

  log(LANG[currentLang].ready, 'success');
}

document.readyState === 'loading'
  ? document.addEventListener('DOMContentLoaded', init)
  : init();
