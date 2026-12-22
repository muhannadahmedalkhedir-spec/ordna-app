const REMOTE_CATALOG_URL = 'https://muhannadahmedalkhedir-spec.github.io/ordkort-dicts/catalog.json';
const DICTS_BASE_URL = 'https://muhannadahmedalkhedir-spec.github.io/ordkort-dicts/';
const WORKER_URL = 'https://ordkort-tts.muhannad-ahmed-alkhedir.workers.dev';
const AUDIO_VERSION = 'v1';
const MAX_AUDIO_CACHE_BYTES = 100 * 1024 * 1024;

const COURSES = {
  sv: {
    key: 'svenska-skola-v1',
    packsKey: 'ordna-packs-sv',
    targetKey: 'ordna-target-sv',
    isConcept: false,
    langCode: 'sv-SE',
    sv: 'Svenska · Skola & SFI',
    ar: 'السويدية · للمدارس و SFI',
    en: 'Swedish · Schools & SFI',
    native: 'Svenska',
    gemName: 'Swedish',
    articleRx: /^(en|ett|att) /,
    sampleTest: 'Hej! Välkommen till lektionen i svenska.',
    packsPhSv: 'Sök ordlistor (t.ex. SFI B, Verb, Hälsa...)',
    packsPhAr: 'ابحث عن مجموعات كروت سويدية (مثل: SFI B، الأفعال...)',
    packsPhEn: 'Search Swedish card decks (e.g. SFI B, Verbs...)',
    exPhSv: 'En exempelmening på svenska',
    exPhAr: 'جملة مثال بالسويدية',
    exPhEn: 'An example sentence in Swedish'
  }
};

const DEFAULT_CFG = { evo: true, spd: 0.9 };
const DAY = 864e5, IV = [0, 1, 3, 7, 16, 35, 90];

const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
const esc = s => String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

let openMenu = null;
function toggleMenu(m) { openMenu = (openMenu === m ? null : m); render(); }
document.addEventListener('click', () => { if (openMenu) { openMenu = null; render(); } });

let theme = 'dark';
try { const th = localStorage.getItem('ordna-theme'); if (th === 'light' || th === 'dark') theme = th; } catch (e) {}
function applyTheme() {
  document.documentElement.setAttribute('data-theme', theme);
  const mc = document.getElementById('meta-tc');
  if (mc) mc.setAttribute('content', theme === 'light' ? '#F4F7FB' : '#0E1117');
}
function setTheme(v) {
  theme = (v === 'light' ? 'light' : 'dark');
  try { localStorage.setItem('ordna-theme', theme); } catch (e) {}
  applyTheme();
  render();
}
function toggleTheme() { setTheme(theme === 'dark' ? 'light' : 'dark'); }
applyTheme();

let userAuth = null;
try { userAuth = JSON.parse(localStorage.getItem('ordna-auth')); } catch (e) {}

let activeClass = null;
try { activeClass = JSON.parse(localStorage.getItem('ordna-active-class')); } catch (e) {}

let course = 'sv';
const curC = () => COURSES.sv;
const isConcept = () => false;

let cfg = { ...DEFAULT_CFG };
try {
  const savedCfg = JSON.parse(localStorage.getItem('ordna-cfg')) || {};
  if (typeof savedCfg.evo === 'boolean') cfg.evo = savedCfg.evo;
  if (typeof savedCfg.spd === 'number') cfg.spd = savedCfg.spd;
} catch (e) {}

const MK = () => studyLang || 'ar';
const XK = () => `ex_${studyLang}`;
const IK = () => `info_${studyLang}`;
const PH = () => 'Svenska';
const exPhTxt = () => lang === 'sv' ? curC().exPhSv : (lang === 'ar' ? curC().exPhAr : curC().exPhEn);
const packsPhTxt = () => lang === 'sv' ? curC().packsPhSv : (lang === 'ar' ? curC().packsPhAr : curC().packsPhEn);

function getWordMeaning(w, targetSl = studyLang) {
  if (w.translations && w.translations[targetSl]) return w.translations[targetSl];
  if (w[targetSl]) return w[targetSl];
  const fallbackKey = ['ar', 'en', 'sv', 'ti', 'so', 'fa', 'uk'].find(k => (w.translations && w.translations[k]) || w[k]);
  return fallbackKey ? ((w.translations && w.translations[fallbackKey]) || w[fallbackKey]) : '';
}

const trOf = w => w[XK()] || w.exTr || w.exAr || w.exEn || '';
const infoOf = w => w[IK()] || w.infoTr || w.infoAr || w.infoEn || '';
const hasAllInfo = w => Boolean(infoOf(w));

const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

const mk = (sv, m, ex, trObj) => {
  const sl = studyLang || 'ar';
  const w = {
    sv: sv.trim(),
    translations: {},
    ar: '', en: '', sv_def: '',
    ex: (ex || '').trim(),
    packId: 'custom',
    packSv: '', packAr: '', packEn: '',
    id: uid(), lg: 'sv', ts: Date.now(), box: 0, due: 0, seen: false
  };
  if (m) {
    w.translations[sl] = m.trim();
    if (sl === 'ar' || sl === 'en') w[sl] = m.trim();
  }
  if (trObj) {
    if (typeof trObj === 'string') w[XK()] = trObj.trim();
    else {
      if (trObj.tr) w[XK()] = trObj.tr.trim();
      if (trObj.ar) w.ex_ar = trObj.ar.trim();
      if (trObj.en) w.ex_en = trObj.en.trim();
      if (trObj.sv) w.ex_sv = trObj.sv.trim();
    }
  }
  return w;
};

let words = [];
function loadWords() {
  words = [];
  try { words = JSON.parse(localStorage.getItem(curC().key)); } catch (e) {}
  if (!Array.isArray(words)) words = [];
  words.forEach(w => {
    if (!w.id) w.id = uid();
    if (!w.lg) w.lg = 'sv';
    if (!w.ts) w.ts = Date.now();
    if (!w.packId) w.packId = 'custom';
    if (!w.translations) w.translations = {};
    if (w.ar && !w.translations.ar) w.translations.ar = w.ar;
    if (w.en && !w.translations.en) w.translations.en = w.en;
  });
}
loadWords();
const save = () => { try { localStorage.setItem(curC().key, JSON.stringify(words)); } catch (e) {} };

const mean = w => {
  const txt = getWordMeaning(w, studyLang);
  return txt ? [studyLang] : [];
};
const M = (w, k) => {
  const txt = getWordMeaning(w, k || studyLang);
  const dir = (STUDY_LANGS[k || studyLang]?.dir) || 'ltr';
  return txt ? `<span dir="${dir}">${esc(txt)}</span>` : '';
};
const MS = w => M(w, studyLang);
const rowH = w => `<div class="row"><div class="w"><b dir="ltr" lang="sv">${esc(w.sv)}</b><br>${MS(w)}</div></div>`;

function toast(m, ms) {
  const e = document.getElementById('toast');
  if (!e) return;
  e.textContent = m;
  e.classList.add('show');
  clearTimeout(toast.t);
  toast.t = setTimeout(() => e.classList.remove('show'), ms || 2600);
}

async function fetchWithTimeout(resource, options = {}, timeoutMs = 12000) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(resource, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(id);
  }
}

function resolveDictUrl(rawUrl) {
  if (!rawUrl) return '';
  if (rawUrl.startsWith('http://') || rawUrl.startsWith('https://')) return rawUrl;
  return DICTS_BASE_URL + rawUrl.replace(/^\.?\//, '');
}

function safeUrl(rawUrl) {
  const u = String(rawUrl || '').trim();
  if (!u) return '';
  try {
    const parsed = new URL(u, DICTS_BASE_URL);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') return parsed.href;
  } catch (e) {}
  return '';
}

async function joinClassByCode(rawCode, silent = false) {
  const code = String(rawCode || '').trim().toUpperCase();
  if (!code) return false;
  try {
    const res = await fetchWithTimeout(`${WORKER_URL}/api/class/${encodeURIComponent(code)}`);
    const data = await res.json();
    if (!res.ok || !data.ok) {
      if (!silent) toast(t('classNotFound'));
      return false;
    }

    activeClass = {
      code: data.code,
      title: data.title,
      school: data.school,
      updatedAt: data.updatedAt
    };
    try { localStorage.setItem('ordna-active-class', JSON.stringify(activeClass)); } catch (e) {}

    const packId = `class_${data.code}`;
    const existingMap = new Map(words.filter(w => w.packId === packId).map(w => [w.sv.toLowerCase(), w]));

    const otherWords = words.filter(w => w.packId !== packId);
    const syncedCards = (data.cards || []).map(c => {
      const prev = existingMap.get((c.sv || '').toLowerCase());
      return {
        id: prev ? prev.id : (c.id || uid()),
        sv: c.sv,
        translations: c.translations || {},
        ar: (c.translations && c.translations.ar) || '',
        en: (c.translations && c.translations.en) || '',
        ex: c.ex || '',
        info_sv: c.info || '',
        packId,
        packSv: `${data.title} (${data.code})`,
        packAr: `${data.title} (${data.code})`,
        packEn: `${data.title} (${data.code})`,
        lg: 'sv',
        ts: prev ? prev.ts : Date.now(),
        box: prev ? prev.box : 0,
        due: prev ? prev.due : 0,
        seen: prev ? prev.seen : false
      };
    });

    words = [...syncedCards, ...otherWords];
    save();
    if (!silent) toast(t('classJoined', { title: data.title, n: syncedCards.length }));
    return true;
  } catch (e) {
    if (!silent) toast(t('packErr'));
    return false;
  }
}

const IDBI = () => new Promise((ok, no) => { const r = indexedDB.open('ordna-img', 1); r.onupgradeneeded = () => r.result.createObjectStore('i'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
async function iget(k) { try { const d = await IDBI(); return await new Promise(ok => { const q = d.transaction('i').objectStore('i').get(k); q.onsuccess = () => ok(q.result || null); q.onerror = () => ok(null); }); } catch (e) { return null; } }
async function iput(k, v) { try { const d = await IDBI(); await new Promise(ok => { const x = d.transaction('i', 'readwrite'); x.objectStore('i').put(v, k); x.oncomplete = ok; x.onerror = ok; }); } catch (e) {} }
async function idel(k) { try { const d = await IDBI(); await new Promise(ok => { const x = d.transaction('i', 'readwrite'); x.objectStore('i').delete(k); x.oncomplete = ok; x.onerror = ok; }); } catch (e) {} }
function shrink(f, max = 640) { return new Promise((ok, no) => { const u = URL.createObjectURL(f), im = new Image(); im.onload = () => { const r = Math.min(1, max / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * r); c.height = Math.round(im.height * r); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); c.toBlob(b => b ? ok(b) : no(new Error('img')), 'image/jpeg', .75); }; im.onerror = () => no(new Error('img')); im.src = u; }); }
async function showImg(el, id) { const b = await iget(id); if (b && el) { el.src = URL.createObjectURL(b); el.style.display = ''; } }

let CATALOG = { sv: [] };
if (REMOTE_CATALOG_URL) {
  fetchWithTimeout(REMOTE_CATALOG_URL + '?v=' + Date.now(), { cache: 'no-store' }, 12000)
    .then(r => r.json())
    .then(data => {
      if (data && Array.isArray(data.sv)) {
        CATALOG.sv = data.sv.map(cat => {
          const mapTopic = tp => ({ ...tp, url: resolveDictUrl(tp.url) });
          return {
            ...cat,
            topics: Array.isArray(cat.topics) ? cat.topics.map(mapTopic) : undefined,
            books: Array.isArray(cat.books)
              ? cat.books.map(b => ({ ...b, topics: Array.isArray(b.topics) ? b.topics.map(mapTopic) : [] }))
              : undefined
          };
        });
      }
      if (typeof render === 'function') render();
    })
    .catch(() => {});
}