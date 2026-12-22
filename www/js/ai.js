async function genSentence(w, fresh = false) {
  const mn = getWordMeaning(w, studyLang) || w.ar || w.en || '';
  const target = studyLang || lang || 'ar';
  const qs = new URLSearchParams({
    lang: 'sv',
    targetLang: target,
    word: cleanSpeak(w.sv),
    meaning: mn
  });
  if (fresh) qs.set('fresh', '1');
  const r = await fetch(`${WORKER_URL.replace(/\/+$/, '')}/ai/sentence?${qs}`);
  if (!r.ok) throw new Error('HTTP ' + r.status);
  const o = await r.json();
  if (o.error) throw new Error(o.error);
  if (!o.s) throw new Error('empty');

  const c = v => String(v || '').trim();
  const trVal = c(o.tr || (o.exTrAll && o.exTrAll[target]) || (target === 'ar' ? o.ar : '') || o.en);

  if (w && typeof w === 'object') {
    if (o.wordTr && typeof o.wordTr === 'object') {
      w.translations = { ...(o.wordTr || {}), ...(w.translations || {}) };
      if (!w.ar && o.wordTr.ar) w.ar = c(o.wordTr.ar);
      if (!w.en && o.wordTr.en) w.en = c(o.wordTr.en);
    }
    if (o.exTrAll && typeof o.exTrAll === 'object') {
      w.exTranslations = { ...(o.exTrAll || {}), ...(w.exTranslations || {}) };
      if (!w.ex_ar && o.exTrAll.ar) w.ex_ar = c(o.exTrAll.ar);
      if (!w.ex_en && o.exTrAll.en) w.ex_en = c(o.exTrAll.en);
    }
  }

  return {
    s: c(o.s),
    tr: trVal,
    ar: c(o.ar || (target === 'ar' ? trVal : '')),
    en: c(o.en),
    sv: c(o.sv),
    wordTr: o.wordTr || {}
  };
}

async function genInfo(w, fresh = true) {
  const mn = getWordMeaning(w, studyLang) || w.ar || w.en || '';
  const target = studyLang || lang || 'ar';
  const hintPrompt = target === 'ar'
    ? 'اذكر باختصار: نوع الكلمة، وتصريفات الفعل كاملة (infinitiv, presens, preteritum, supinum) إذا كانت فعلاً أو صيغ المفرد والجمع إذا كانت اسماً، مع شرح بسيط لكيفية استخدامها في الجملة.'
    : target === 'sv'
    ? 'Ange kortfattat: ordklass, alla böjningsformer (t.ex. infinitiv, presens, preteritum, supinum för verb eller singular/plural för substantiv) samt en kort förklaring av användningen.'
    : 'Briefly provide: part of speech, full conjugations (infinitiv, presens, preteritum, supinum) if it is a verb or noun forms, plus a short usage explanation.';

  const qs = new URLSearchParams({
    lang: 'sv',
    targetLang: target,
    word: cleanSpeak(w.sv),
    meaning: mn,
    focus: 'conjugation_and_usage',
    prompt: hintPrompt
  });
  if (fresh) qs.set('fresh', '1');
  const r = await fetch(`${WORKER_URL.replace(/\/+$/, '')}/ai/info?${qs}`);
  if (!r.ok) throw new Error('HTTP ' + r.status);
  const o = await r.json();
  if (o.error) throw new Error(o.error);

  const c = v => String(v || '').trim();
  const trVal = c(o.tr || (target === 'ar' ? o.ar : '') || o.sv || o.en);
  if (!trVal && !o.en && !o.sv) throw new Error('empty');

  return {
    tr: trVal,
    ar: c(o.ar || (target === 'ar' ? trVal : '')),
    en: c(o.en),
    sv: c(o.sv)
  };
}

async function genMeaningOnly(svWord) {
  const target = studyLang || lang || 'ar';
  const cleanW = cleanSpeak(svWord);
  if (!cleanW) throw new Error('empty');

  try {
    const qs = new URLSearchParams({
      word: cleanW,
      ex: '',
      targetLang: target
    });
    const r = await fetch(`${WORKER_URL.replace(/\/+$/, '')}/ai/translate-card?${qs}`);
    if (r.ok) {
      const o = await r.json();
      const m = (o.meaning || (o.wordTr && o.wordTr[target]) || '').trim();
      if (m) return m;
    }
  } catch (e) {}

  const res = await genSentence({ sv: cleanW });
  return (res.wordTr && res.wordTr[target]) || '';
}

async function enrichWordAllLangs(w) {
  if (!w || !w.sv) return;
  try {
    const qs = new URLSearchParams({
      word: cleanSpeak(w.sv),
      ex: w.ex || ''
    });
    const r = await fetch(`${WORKER_URL.replace(/\/+$/, '')}/ai/enrich-all?${qs}`);
    if (!r.ok) return;
    const o = await r.json();
    if (o.error) return;

    if (!w.ex && o.ex) w.ex = o.ex.trim();
    if (o.wordTr && typeof o.wordTr === 'object') {
      w.translations = { ...(o.wordTr || {}), ...(w.translations || {}) };
      if (!w.ar && o.wordTr.ar) w.ar = o.wordTr.ar.trim();
      if (!w.en && o.wordTr.en) w.en = o.wordTr.en.trim();
    }
    if (o.exTr && typeof o.exTr === 'object') {
      w.exTranslations = { ...(o.exTr || {}), ...(w.exTranslations || {}) };
      if (!w.ex_ar && o.exTr.ar) w.ex_ar = o.exTr.ar.trim();
      if (!w.ex_en && o.exTr.en) w.ex_en = o.exTr.en.trim();
    }
    save();
    if (S.cur && S.cur.id === w.id) render();
  } catch (e) {}
}

const _translatingIds = new Set();
const _failedTranslateIds = new Set();

async function autoTranslateCardForStudent(w, manual = false) {
  if (!w || !w.sv) return;
  const target = studyLang || lang || 'ar';
  const key = w.id + '_' + target;
  if (_translatingIds.has(key)) return;
  if (!manual && _failedTranslateIds.has(key)) return;

  const hasMeaning = Boolean(getWordMeaning(w, target));
  const hasExTr = !w.ex || Boolean((w.exTranslations && w.exTranslations[target]) || trOf(w));
  if (!manual && hasMeaning && hasExTr) return;

  if (manual) toast(t('genning'));
  _translatingIds.add(key);
  try {
    const qs = new URLSearchParams({
      word: cleanSpeak(w.sv),
      ex: w.ex || '',
      targetLang: target
    });
    const r = await fetch(`${WORKER_URL.replace(/\/+$/, '')}/ai/translate-card?${qs}`);
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const o = await r.json();

    if (!w.translations) w.translations = {};
    if (o.wordTr && typeof o.wordTr === 'object') {
      w.translations = { ...o.wordTr, ...w.translations };
    }
    if (o.meaning) {
      w.translations[target] = o.meaning.trim();
      if (target === 'ar' || target === 'en') w[target] = o.meaning.trim();
    }

    if (!w.exTranslations) w.exTranslations = {};
    if (o.exTrAll && typeof o.exTrAll === 'object') {
      w.exTranslations = { ...o.exTrAll, ...w.exTranslations };
    }
    if (o.exTr && w.ex) {
      w.exTranslations[target] = o.exTr.trim();
      w[XK()] = o.exTr.trim();
      if (target === 'ar') w.ex_ar = o.exTr.trim();
      if (target === 'en') w.ex_en = o.exTr.trim();
    }

    _failedTranslateIds.delete(key);
    save();
    if (S.cur && S.cur.id === w.id) render();
  } catch (e) {
    _failedTranslateIds.add(key);
    if (manual) toast(t('apiErr'));
  } finally {
    _translatingIds.delete(key);
  }
}