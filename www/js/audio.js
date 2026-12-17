const cleanSpeak = s => String(s || '').replace(/\s*\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();

async function makeAudioHash(targetLang, text) {
  const normTxt = cleanSpeak(text).toLowerCase();
  const raw = `${AUDIO_VERSION}|${targetLang}|${normTxt}`;
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(raw));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 20);
}

const DB = () => new Promise((ok, no) => {
  const r = indexedDB.open('ordna-audio-v2', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('a');
  r.onsuccess = () => ok(r.result);
  r.onerror = () => no(r.error);
});

async function aget(k) {
  try {
    const d = await DB();
    return await new Promise(ok => {
      const tx = d.transaction('a', 'readwrite');
      const st = tx.objectStore('a');
      const q = st.get(k);
      q.onsuccess = () => {
        const rec = q.result;
        if (!rec) return ok(null);
        const blob = rec instanceof Blob ? rec : rec.blob;
        if (!(rec instanceof Blob)) {
          st.put({ blob, size: blob.size, lastUsed: Date.now() }, k);
        }
        ok(blob);
      };
      q.onerror = () => ok(null);
    });
  } catch (e) { return null; }
}

async function enforceAudioLRU(d) {
  try {
    const tx = d.transaction('a', 'readwrite');
    const st = tx.objectStore('a');
    const keysReq = st.getAllKeys();
    const valsReq = st.getAll();
    await new Promise(ok => {
      tx.oncomplete = ok; tx.onerror = ok;
      keysReq.onsuccess = () => {
        valsReq.onsuccess = () => {
          const keys = keysReq.result || [];
          const vals = valsReq.result || [];
          let total = 0;
          const entries = [];
          for (let i = 0; i < keys.length; i++) {
            const v = vals[i];
            const sz = v instanceof Blob ? v.size : (v?.size || 0);
            const lu = v instanceof Blob ? 0 : (v?.lastUsed || 0);
            total += sz;
            entries.push({ key: keys[i], size: sz, lastUsed: lu });
          }
          if (total > MAX_AUDIO_CACHE_BYTES) {
            entries.sort((a, b) => a.lastUsed - b.lastUsed);
            for (const ent of entries) {
              if (total <= MAX_AUDIO_CACHE_BYTES * 0.85) break;
              st.delete(ent.key);
              total -= ent.size;
            }
          }
        };
      };
    });
  } catch (e) {}
}

async function aput(k, blob) {
  try {
    const d = await DB();
    await new Promise(ok => {
      const x = d.transaction('a', 'readwrite');
      x.objectStore('a').put({ blob, size: blob.size, lastUsed: Date.now() }, k);
      x.oncomplete = ok; x.onerror = ok;
    });
    enforceAudioLRU(d);
  } catch (e) {}
}

async function adel(k) {
  try {
    const d = await DB();
    await new Promise(ok => {
      const x = d.transaction('a', 'readwrite');
      x.objectStore('a').delete(k);
      x.oncomplete = ok; x.onerror = ok;
    });
  } catch (e) {}
}

async function clearAllAudioCache() {
  try {
    const d = await DB();
    let total = 0;
    await new Promise(ok => {
      const x = d.transaction('a', 'readwrite');
      const st = x.objectStore('a');
      const vq = st.getAll();
      vq.onsuccess = () => {
        (vq.result || []).forEach(v => { total += (v instanceof Blob ? v.size : (v?.size || 0)); });
        st.clear();
      };
      x.oncomplete = ok; x.onerror = ok;
    });
    toast(t('cacheCleared', { mb: (total / (1024 * 1024)).toFixed(1) }));
  } catch (e) {}
}

let au = null;
function playBlobWithSpeed(b) {
  try { if (au) au.pause(); } catch (e) {}
  const u = URL.createObjectURL(b);
  au = new Audio(u);
  au.playbackRate = Math.min(1.2, Math.max(.7, cfg.spd || .9));
  au.onended = () => URL.revokeObjectURL(u);
  return au.play();
}

const inflightAudio = new Map();
async function fetchAndCacheAudio(text, staticUrl = '', targetLang = course) {
  if (isConcept()) return null;
  const speakText = cleanSpeak(text);
  if (!speakText) return null;

  const hash = await makeAudioHash(targetLang, speakText);
  const cacheKey = `${AUDIO_VERSION}|${targetLang}|${hash}`;

  let blob = await aget(cacheKey);
  if (blob) return blob;

  if (inflightAudio.has(cacheKey)) return inflightAudio.get(cacheKey);

  const task = (async () => {
    try {
      const cleanStatic = safeUrl(staticUrl);
      if (cleanStatic) {
        try {
          const sr = await fetch(cleanStatic);
          if (sr.ok) {
            const sb = await sr.blob();
            if (sb && sb.size > 200) {
              await aput(cacheKey, sb);
              return sb;
            }
          }
        } catch (e) {}
      }

      if (cfg.evo) {
        const qs = new URLSearchParams({ lang: targetLang, text: speakText });
        const wr = await fetch(`${WORKER_URL.replace(/\/+$/, '')}/a/${hash}.mp3?${qs}`);
        if (wr.ok) {
          const wb = await wr.blob();
          if (wb && wb.size > 200) {
            await aput(cacheKey, wb);
            return wb;
          }
        }
      }
      return null;
    } finally {
      inflightAudio.delete(cacheKey);
    }
  })();

  inflightAudio.set(cacheKey, task);
  return task;
}

async function say(x, staticUrl = '') {
  if (isConcept()) return;
  const speakText = cleanSpeak(x);
  if (!speakText) return;
  const b = await fetchAndCacheAudio(speakText, staticUrl, course);
  if (b) {
    try { await playBlobWithSpeed(b); return; } catch (e) {}
  }
  return sayNative(speakText);
}

function prefetchUpcoming() {
  if (isConcept()) return;
  if (!cfg.evo && !S.queue.length) return;
  const upcoming = [S.cur, ...S.queue.slice(0, 5)].filter(Boolean);
  upcoming.forEach((w, idx) => {
    setTimeout(() => {
      fetchAndCacheAudio(w.sv, w.audioUrl || '', course).catch(() => {});
      if (w.ex) fetchAndCacheAudio(w.ex, w.exAudioUrl || '', course).catch(() => {});
    }, idx * 250);
  });
}

async function reportBadAudio(w) {
  if (!w || isConcept()) return;
  const speakText = cleanSpeak(w.sv);
  const hash = await makeAudioHash(course, speakText);
  const cacheKey = `${AUDIO_VERSION}|${course}|${hash}`;
  await adel(cacheKey);
  if (w.audioUrl) delete w.audioUrl;
  save();
  try {
    await fetch(`${WORKER_URL.replace(/\/+$/, '')}/a/${hash}/report`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lang: course, text: speakText })
    });
  } catch (e) {}
  toast(t('reportedOk'));
}

async function sayNative(x) {
  const lc = curC().langCode, tts = window.Capacitor && Capacitor.Plugins && Capacitor.Plugins.TextToSpeech;
  if (tts) {
    try { await tts.stop(); await tts.speak({ text: x, lang: lc, rate: cfg.spd || .9, pitch: 1, volume: 1 }); } catch (e) { toast(t('noVoice')); }
    return;
  }
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(x);
    u.lang = lc; u.rate = cfg.spd || .9;
    const v = speechSynthesis.getVoices().find(v => v.lang && v.lang.toLowerCase().startsWith(course));
    if (v) u.voice = v;
    speechSynthesis.speak(u);
  } catch (e) {}
}