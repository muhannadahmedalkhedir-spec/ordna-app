async function genSentence(w) {
  const mn = getWordMeaning(w, studyLang) || w.ar || w.en || '';
  const qs = new URLSearchParams({
    lang: 'sv',
    targetLang: studyLang || 'ar',
    word: cleanSpeak(w.sv),
    meaning: mn
  });
  const r = await fetch(`${WORKER_URL.replace(/\/+$/, '')}/ai/sentence?${qs}`);
  if (!r.ok) throw new Error('HTTP ' + r.status);
  const o = await r.json();
  if (!o.s) throw new Error('empty');
  const c = v => String(v || '').trim();
  return {
    s: c(o.s),
    tr: c(o.tr),
    ar: c(o.ar || (studyLang === 'ar' ? o.tr : '')),
    en: c(o.en),
    sv: c(o.sv)
  };
}

async function genInfo(w) {
  const mn = getWordMeaning(w, studyLang) || w.ar || w.en || '';
  const qs = new URLSearchParams({
    lang: 'sv',
    targetLang: studyLang || 'ar',
    word: w.sv.trim(),
    meaning: mn
  });
  const r = await fetch(`${WORKER_URL.replace(/\/+$/, '')}/ai/info?${qs}`);
  if (!r.ok) throw new Error('HTTP ' + r.status);
  const o = await r.json();
  const c = v => String(v || '').trim();
  if (!o.tr && !o.ar && !o.en && !o.sv) throw new Error('empty');
  return {
    tr: c(o.tr),
    ar: c(o.ar || (studyLang === 'ar' ? o.tr : '')),
    en: c(o.en),
    sv: c(o.sv)
  };
}

const _translatingIds = new Set();
async function autoTranslateCardForStudent(w) {
  if (!w || !w.sv || _translatingIds.has(w.id + '_' + studyLang)) return;
  const hasMeaning = Boolean(getWordMeaning(w, studyLang));
  const hasExTr = !w.ex || Boolean(trOf(w));
  if (hasMeaning && hasExTr) return;

  _translatingIds.add(w.id + '_' + studyLang);
  try {
    const qs = new URLSearchParams({
      word: cleanSpeak(w.sv),
      ex: w.ex || '',
      targetLang: studyLang || 'ar'
    });
    const r = await fetch(`${WORKER_URL.replace(/\/+$/, '')}/ai/translate-card?${qs}`);
    if (r.ok) {
      const o = await r.json();
      if (!w.translations) w.translations = {};
      if (o.meaning && !w.translations[studyLang]) {
        w.translations[studyLang] = o.meaning.trim();
        if (studyLang === 'ar' || studyLang === 'en') w[studyLang] = o.meaning.trim();
      }
      if (o.exTr && w.ex && !trOf(w)) {
        w[XK()] = o.exTr.trim();
      }
      save();
      if (S.cur && S.cur.id === w.id) render();
    }
  } catch (e) {}
  _translatingIds.delete(w.id + '_' + studyLang);
}