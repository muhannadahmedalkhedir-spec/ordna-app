let tab = 'study', wSub = 'my', showAddForm = false, filter = '', packFilter = '';
let pdel = -1, pdelFolder = null, preset = false, qmode = 'choice', exOn = false, statTab = null, loadingPackId = null;
let studyScope = 'all', openLibCourse = null, openMyFolders = {};
let targetPackId = 'custom';
let roundSize = 25;
try { targetPackId = localStorage.getItem(curC().targetKey) || 'custom'; } catch (e) {}
try {
  const savedRound = localStorage.getItem('ordna-round-size');
  if (savedRound !== null) roundSize = Number(savedRound);
} catch (e) {}

function setTargetFolder(v) { targetPackId = v; try { localStorage.setItem(curC().targetKey, v); } catch (e) {} }
function setRoundSize(n) {
  roundSize = Number(n);
  try { localStorage.setItem('ordna-round-size', String(roundSize)); } catch (e) {}
  startStudy();
  render();
}

let S = { queue: [], cur: null, flipped: false, done: 0 };
let Q = { list: [], i: 0, score: 0, picked: null, wrong: [], opts: [] };
let T = { list: [], i: 0, tries: 0, score: 0, state: 'ask', accent: false, wrong: [] };

const norm = s => s.toLowerCase().replace(/[?!.,…;:]/g, ' ').replace(/\s+/g, ' ').trim();
const strip = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const base = s => strip(norm(s));
const isL = c => /[\p{L}\p{N}]/u.test(c);
const coreWord = s => String(s || '').replace(/\s*\([^)]*\)/g, '').trim();
const nL = s => [...coreWord(s)].filter(isL).length;

function getCleanTopicName(tp) {
  if (lang === 'sv') return (tp.sv || tp.en || tp.ar || tp.id || '').trim();
  if (lang === 'en') return (tp.en || tp.sv || tp.ar || tp.id || '').trim();
  const raw = (tp.ar || tp.sw || tp.sv || tp.en || tp.id || '').trim();
  if (/[\u2014\u2013-]/.test(raw)) {
    const parts = raw.split(/\s*[\u2014\u2013-]\s*/).map(s => s.trim()).filter(Boolean);
    const arPart = parts.find(p => /[\u0600-\u06FF]/.test(p));
    if (arPart) return arPart;
  }
  return raw;
}

function scopedWords() {
  if (!studyScope || studyScope === 'all') return words;
  if (Array.isArray(studyScope)) {
    const valid = studyScope.filter(id => words.some(w => (w.packId || 'custom') === id));
    if (!valid.length) { studyScope = 'all'; return words; }
    if (valid.length !== studyScope.length) studyScope = valid;
    return words.filter(w => valid.includes(w.packId || 'custom'));
  }
  if (!words.some(w => (w.packId || 'custom') === studyScope)) {
    studyScope = 'all';
    return words;
  }
  return words.filter(w => (w.packId || 'custom') === studyScope);
}

function getUserGroups() {
  const map = new Map();
  words.forEach(w => {
    const pid = w.packId || 'custom';
    if (!map.has(pid)) {
      let title = t('customFolder');
      if (pid !== 'custom') {
        const raw = lang === 'ar' ? (w.packAr || w.packSv || w.packSw || w.packEn || pid)
                  : lang === 'en' ? (w.packEn || w.packSv || w.packSw || w.packAr || pid)
                  : (w.packSv || w.packSw || w.packEn || w.packAr || pid);
        title = getCleanTopicName({ ar: raw, en: raw, sv: raw, sw: raw, id: pid });
      }
      map.set(pid, { id: pid, title, count: 0 });
    }
    map.get(pid).count++;
  });
  return Array.from(map.values());
}

function setScope(id) {
  studyScope = id; statTab = null;
  if (tab === 'study') startStudy();
  if (tab === 'quiz') startQuiz();
  render();
}

function flag(w) { w.seen = true; w.box = 0; w.due = Date.now(); save(); }
function stats() {
  const list = scopedWords(), n = Date.now();
  return {
    total: list.length,
    learned: list.filter(w => w.box >= 3).length,
    due: list.filter(w => w.seen && w.due <= n).length,
    fresh: list.filter(w => !w.seen).length
  };
}

function dueText(w) {
  if (!w.seen) return t('tNew');
  const d = w.due - Date.now();
  if (d <= 0) return t('tNow');
  if (d < 36e5) return t('tMin', { n: Math.max(1, Math.ceil(d / 6e4)) });
  if (d < DAY) return t('tHr', { n: Math.max(1, Math.round(d / 36e5)) });
  return t('tDay', { n: Math.max(1, Math.round(d / DAY)) });
}

function toggleStat(k) { statTab = statTab === k ? null : k; render(); }

function moveToReview(id) {
  const w = words.find(x => x.id === id); if (!w) return;
  w.seen = true; w.box = 0; w.due = Date.now(); save();
  S.queue = S.queue.filter(x => x.id !== id);
  if (S.cur && S.cur.id !== id) S.queue.unshift(S.cur);
  S.cur = w; S.flipped = false; statTab = null;
  if (typeof prefetchUpcoming === 'function') prefetchUpcoming();
  render(); toast(t('movedRev'));
}

function startStudy() {
  const list = scopedWords(), n = Date.now();
  const due = shuffle(list.filter(w => w.seen && w.due <= n));
  const allFresh = shuffle(list.filter(w => !w.seen));

  if (roundSize === 0) {
    S.queue = shuffle(due.concat(allFresh));
  } else {
    const freshCap = Math.max(6, Math.round(roundSize * 0.4));
    const fresh = allFresh.slice(0, freshCap);
    S.queue = shuffle(due.concat(fresh).slice(0, roundSize));
  }

  S.cur = S.queue.shift() || null;
  S.flipped = false; S.done = 0;
  if (typeof prefetchUpcoming === 'function') prefetchUpcoming();
}

function rate(q) {
  const w = S.cur, n = Date.now(); w.seen = true;
  if (q === 0) { w.box = 0; w.due = n + 6e5; S.queue.splice(Math.min(3, S.queue.length), 0, w); }
  else { w.box = q === 1 ? Math.max(1, w.box) : Math.min(6, w.box + (q === 3 ? 2 : 1)); w.due = n + IV[w.box] * DAY * (q === 1 ? .5 : 1); S.done++; }
  save(); S.cur = S.queue.shift() || null; S.flipped = false;
  if (typeof prefetchUpcoming === 'function') prefetchUpcoming();
  render();
}

function startChoice() { const pool = scopedWords(); Q = { list: shuffle(pool).slice(0, 10), i: 0, score: 0, picked: null, wrong: [], opts: [] }; if (Q.list.length >= 4) nextQ(); }
function nextQ() { const pool = scopedWords(), w = Q.list[Q.i]; Q.opts = shuffle([w].concat(shuffle(pool.filter(x => x !== w)).slice(0, 3))); Q.picked = null; }
function pick(k) { if (Q.picked !== null) return; Q.picked = k; const w = Q.list[Q.i]; if (Q.opts[k] === w) Q.score++; else { Q.wrong.push(w); flag(w); } render(); }
function next() { Q.i++; if (Q.i < Q.list.length) nextQ(); render(); }

function startType() { const pool = scopedWords(); T = { list: shuffle(pool).slice(0, 10).map(w => ({ w, side: studyLang || 'ar' })), i: 0, tries: 0, score: 0, state: 'ask', accent: false, wrong: [] }; }
function submitT() {
  if (T.state !== 'ask') return;
  const it = T.list[T.i], sv = coreWord(it.w.sv), a = document.getElementById('ti').value;
  if (!a.trim()) return;
  const rx = curC().articleRx;
  const ex = [norm(sv), norm(sv).replace(rx, '')], bs = ex.map(strip);
  if (bs.includes(base(a))) {
    T.state = 'right';
    T.accent = !ex.includes(norm(a));
    if (T.tries === 0) T.score++; else { T.wrong.push(it.w); flag(it.w); }
  } else {
    T.tries++;
    if (T.tries >= nL(sv)) { T.state = 'shown'; T.wrong.push(it.w); flag(it.w); }
  }
  render();
}
function skipT() { if (T.state !== 'ask') return; const w = T.list[T.i].w; T.state = 'shown'; T.wrong.push(w); flag(w); render(); }
function nextT() { T.i++; T.tries = 0; T.state = 'ask'; T.accent = false; render(); }
function maskHtml(sv, n, full) {
  const target = coreWord(sv);
  let k = 0;
  return [...target].map(c => {
    if (!isL(c)) return c === ' ' ? '<span class="sp"></span>' : esc(c);
    k++;
    return `<span class="ch">${(full || k <= n) ? esc(c) : '&nbsp;'}</span>`;
  }).join('');
}

function startQuiz() {
  qmode === 'type' ? startType() : startChoice();
}
function setMode(m) { qmode = m; startQuiz(); render(); }
function setTab(x) { tab = x; edit = -1; pdel = -1; pdelFolder = null; preset = false; statTab = null; if (x === 'study') startStudy(); if (x === 'quiz') startQuiz(); render(); scrollTo(0, 0); }
function setWSub(s) { wSub = s; edit = -1; pdel = -1; pdelFolder = null; render(); }

let pend = { s: '', tr: '', ar: '', en: '', sv: '' }, edit = -1, pendImg = null;
function addWord() {
  const a = document.getElementById('a-sv').value, m = document.getElementById('a-m').value;
  const e = exOn ? document.getElementById('a-ex').value : '';
  const x = e.trim() === pend.s ? pend : '';
  if (!a.trim() || !m.trim()) return toast(t('need'));
  const w = mk(a, m, e, x);
  const selEl = document.getElementById('a-folder');
  const chosenPid = selEl ? selEl.value : targetPackId;
  setTargetFolder(chosenPid);
  if (chosenPid && chosenPid !== 'custom') {
    const ref = words.find(item => (item.packId || 'custom') === chosenPid);
    w.packId = chosenPid;
    if (ref) { w.packAr = ref.packAr || ''; w.packEn = ref.packEn || ''; w.packSv = ref.packSv || ref.packSw || ''; }
  }
  words.push(w);
  if (pendImg) { iput(w.id, pendImg); w.img = 1; pendImg = null; }
  pend = { s: '', tr: '', ar: '', en: '', sv: '' };
  openMyFolders[w.packId] = true;
  save(); render(); document.getElementById('a-sv').focus();
}

function toggleEx() { exOn = !exOn; const a = document.getElementById('a-sv').value, m = document.getElementById('a-m').value; render(); document.getElementById('a-sv').value = a; document.getElementById('a-m').value = m; }
function delWord(i) { if (pdel !== i) { pdel = i; render(); return; } if (words[i].img) idel(words[i].id); words.splice(i, 1); pdel = -1; edit = -1; save(); render(); }
function delFolder(pid) {
  if (pdelFolder !== pid) { pdelFolder = pid; render(); return; }
  words.filter(w => (w.packId || 'custom') === pid).forEach(w => { if (w.img) idel(w.id); });
  words = words.filter(w => (w.packId || 'custom') !== pid);
  const d = packsDone().filter(id => id !== pid);
  try { localStorage.setItem(curC().packsKey, JSON.stringify(d)); } catch (e) {}
  if (Array.isArray(studyScope)) {
    studyScope = studyScope.filter(id => id !== pid);
    if (!studyScope.length) studyScope = 'all';
  } else if (studyScope === pid) {
    studyScope = 'all';
  }
  if (targetPackId === pid) setTargetFolder('custom');
  pdelFolder = null; edit = -1; save(); render(); toast(t('folderDeleted'));
}
function resetProg() { if (!preset) { preset = true; render(); return; } preset = false; words.forEach(w => { w.box = 0; w.due = 0; w.seen = false; }); save(); startStudy(); render(); toast(t('resetOk')); }

function editW(i) { edit = i; pdel = -1; render(); scrollTo(0, 0); }
function editCard() { const i = words.indexOf(S.cur); if (i < 0) return; edit = i; wSub = 'my'; tab = 'words'; pdel = -1; render(); scrollTo(0, 0); }
async function pickAdd(inp) { const f = inp.files && inp.files[0]; if (!f) return; try { pendImg = await shrink(f); const pv = document.getElementById('a-pv'); pv.src = URL.createObjectURL(pendImg); pv.style.display = ''; } catch (e) { toast(t('imgErr')); } inp.value = ''; }
async function pickEdit(inp) { const f = inp.files && inp.files[0], w = words[edit]; if (!f || !w) return; try { const b = await shrink(f); await iput(w.id, b); w.img = 1; save(); const pv = document.getElementById('x-pv'); pv.src = URL.createObjectURL(b); pv.style.display = ''; document.getElementById('x-rm').style.display = ''; } catch (e) { toast(t('imgErr')); } inp.value = ''; }
async function delEditImg() { const w = words[edit]; if (!w) return; await idel(w.id); w.img = 0; save(); document.getElementById('x-pv').style.display = 'none'; document.getElementById('x-rm').style.display = 'none'; }
const gv = id => { const e = document.getElementById(id); return e ? e.value.trim() : ''; };

function saveEdit() {
  const w = words[edit], sv = gv('x-sv'), m = gv('x-m');
  if (!w) return;
  if (!sv || !m) return toast(t('need'));
  if (w.sv !== sv) delete w.audioUrl;
  if (w.ex !== gv('x-ex')) delete w.exAudioUrl;
  w.sv = sv;
  w.ex = gv('x-ex');
  w[XK()] = gv('x-exT');
  w[IK()] = gv('x-info');
  if (!w.translations) w.translations = {};
  w.translations[studyLang] = m;
  if (studyLang === 'ar' || studyLang === 'en') w[studyLang] = m;
  save(); edit = -1; render(); toast(t('saved'));
}

async function genEdit() {
  const sv = gv('x-sv'), m = gv('x-m');
  if (!sv || !m) return toast(t('needW'));
  toast(t('genning'));
  try {
    const w = words[edit], r = await genSentence(mk(sv, m));
    document.getElementById('x-ex').value = r.s;
    const translated = r.tr || r[studyLang] || r.ar || r.en || '';
    if (w) {
      w[XK()] = translated;
      w.ex_ar = r.ar; w.ex_en = r.en; w.ex_sv = r.sv;
    }
    document.getElementById('x-exT').value = translated;
  } catch (e) { toast(t('apiErr')); }
}

async function genEditInfo() {
  const sv = gv('x-sv'), m = gv('x-m');
  if (!sv || !m) return toast(t('needW'));
  toast(t('genning'));
  try {
    const w = words[edit], r = await genInfo(mk(sv, m));
    const tip = r.tr || r[studyLang] || r.ar || r.en || r.sv || '';
    if (w) {
      w[IK()] = tip;
      w.info_ar = r.ar; w.info_en = r.en; w.info_sv = r.sv;
    }
    document.getElementById('x-info').value = tip;
  } catch (e) { toast(t('apiErr')); }
}

async function genAdd() {
  const a = document.getElementById('a-sv').value.trim(), m = document.getElementById('a-m').value.trim();
  if (!a || !m) return toast(t('needW'));
  toast(t('genning'));
  try {
    const r = await genSentence(mk(a, m));
    pend = { s: r.s, tr: r.tr, ar: r.ar, en: r.en, sv: r.sv };
    document.getElementById('a-ex').value = r.s;
  } catch (e) { toast(t('apiErr')); }
}

async function genCard() {
  const w = S.cur;
  toast(t('genning'));
  try {
    const r = await genSentence(w);
    w.ex = r.s;
    w[XK()] = r.tr || r[studyLang] || r.ar || r.en || '';
    w.ex_ar = r.ar; w.ex_en = r.en; w.ex_sv = r.sv;
    save(); render();
  } catch (e) { toast(t('apiErr')); }
}

async function genCardInfo() {
  const w = S.cur;
  toast(t('genning'));
  try {
    const r = await genInfo(w);
    w[IK()] = r.tr || r[studyLang] || r.ar || r.en || r.sv || '';
    w.info_ar = r.ar; w.info_en = r.en; w.info_sv = r.sv;
    save(); render();
  } catch (e) { toast(t('apiErr')); }
}

const packsDone = () => { try { return JSON.parse(localStorage.getItem(curC().packsKey)) || []; } catch (e) { return []; } };
function getCourseTopics(crs) { if (!crs) return []; if (Array.isArray(crs.topics)) return crs.topics; if (Array.isArray(crs.books)) return crs.books.flatMap(b => b.topics || []); return []; }
function cleanCourseName(crs) {
  const raw = (lang === 'ar' ? crs.ar : (lang === 'en' ? crs.en : (crs.sv || crs.sw))) || crs.sw || crs.en || '';
  return raw.replace(/^كروت كلمات\s*/i, '').trim() || curC()[lang] || curC().sv;
}

async function addTopic(courseId, topicId) {
  const listCrs = CATALOG.sv || Object.values(CATALOG).flat();
  const crs = listCrs.find(c => c.id === courseId);
  const tp = getCourseTopics(crs).find(q => q.id === topicId);
  if (!tp || loadingPackId) return;

  loadingPackId = topicId;
  render();
  toast(t('packLoading'));

  try {
    let items = tp.items;
    if (!items && tp.url) {
      const fullUrl = resolveDictUrl(tp.url);
      const res = await fetchWithTimeout(
        fullUrl + (fullUrl.includes('?') ? '&' : '?') + 'v=' + Date.now(),
        { cache: 'no-store' },
        12000
      );
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      items = Array.isArray(data) ? data : (data.items || data.words || []);
    }

    if (!items || !items.length) {
      throw new Error('Empty items');
    }

    const have = new Set(words.map(w => w.sv.toLowerCase()));
    let n = 0, m = 0;
    const nameAr = getCleanTopicName({ ar: tp.ar, sw: tp.sw, sv: tp.sv, en: tp.en, id: tp.id });
    const nameEn = (tp.en || tp.sw || tp.sv || tp.ar || tp.id).trim();
    const nameSw = (tp.sv || tp.sw || tp.en || tp.ar || tp.id).trim();

    items.forEach(it => {
      const term = (it.sv || it.term || it.word || '').trim();
      if (!term) return;
      const k = term.toLowerCase();
      const wAudio = safeUrl(resolveDictUrl(it.audioUrl));
      const eAudio = safeUrl(resolveDictUrl(it.exAudioUrl));
      const trans = { ...(it.translations || {}) };
      if (it.ar) trans.ar = it.ar;
      if (it.en) trans.en = it.en;
      if (it.ti) trans.ti = it.ti;
      if (it.so) trans.so = it.so;
      if (it.fa) trans.fa = it.fa;
      if (it.uk) trans.uk = it.uk;

      if (have.has(k)) {
        const exW = words.find(w => w.sv.toLowerCase() === k);
        if (exW) {
          exW.translations = { ...(exW.translations || {}), ...trans };
          if (!exW.ar) exW.ar = it.ar || '';
          if (!exW.en) exW.en = it.en || '';
          if (!exW.ex && it.ex) exW.ex = it.ex;
          if (!exW.ex_ar && it.exAr) exW.ex_ar = it.exAr;
          if (!exW.ex_en && it.exEn) exW.ex_en = it.exEn;
          if (!exW.info_ar && it.infoAr) exW.info_ar = it.infoAr;
          if (!exW.info_en && it.infoEn) exW.info_en = it.infoEn;
          if (!exW.audioUrl && wAudio) exW.audioUrl = wAudio;
          if (!exW.exAudioUrl && eAudio) exW.exAudioUrl = eAudio;
        }
        m++;
        return;
      }
      have.add(k);
      const w = {
        sv: term,
        translations: trans,
        ar: it.ar || '',
        en: it.en || '',
        ex: it.ex || '',
        ex_ar: it.exAr || '',
        ex_en: it.exEn || '',
        ex_sv: it.exSw || it.exSv || '',
        info_ar: it.infoAr || '',
        info_en: it.infoEn || '',
        info_sv: it.infoSw || it.infoSv || '',
        packId: tp.id,
        packAr: nameAr,
        packEn: nameEn,
        packSv: nameSw,
        id: uid(),
        lg: 'sv',
        ts: Date.now(),
        box: 0,
        due: 0,
        seen: false
      };
      if (wAudio) w.audioUrl = wAudio;
      if (eAudio) w.exAudioUrl = eAudio;
      const imgU = safeUrl(resolveDictUrl(it.imgUrl));
      if (imgU) w.imgUrl = imgU;
      words.push(w);
      n++;
    });

    const d = packsDone();
    if (!d.includes(topicId)) {
      d.push(topicId);
      try { localStorage.setItem(curC().packsKey, JSON.stringify(d)); } catch (e) {}
    }
    openMyFolders[tp.id] = true;
    save();
    toast(t('packRes', { n, m }));
  } catch (e) {
    console.error('addTopic failed:', e);
    toast(t('packErr'));
  } finally {
    loadingPackId = null;
    render();
  }
}