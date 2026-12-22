export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const clientIp = request.headers.get('CF-Connecting-IP') || 'unknown';

    const cors = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Access-Control-Expose-Headers': 'X-TTS-Source, X-AI-Source'
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: cors });
    }

    const json = (data, status = 200, extraHeaders = {}) =>
      new Response(JSON.stringify(data), {
        status,
        headers: { ...cors, 'Content-Type': 'application/json; charset=utf-8', ...extraHeaders }
      });

    const getElevenKey = () =>
      (env.ELEVEN_API_KEY || env.ELEVENLABS_API_KEY || env.XI_API_KEY || '').trim();

    const getElevenVoiceId = () =>
      (env.ELEVEN_VOICE_ID || env.ELEVENLABS_VOICE_ID || '').trim();

    const getGeminiKey = () =>
      (env.GEMINI_API_KEY || env.GOOGLE_API_KEY || '').trim();

    // مسار فحص الصحة بدون كشف تفاصيل المفاتيح والخدمات
    if (url.pathname === '/health' || url.pathname === '/') {
      return json({ ok: true });
    }

    const ALLOWED_TARGET_LANGS = new Set(['ar', 'ti', 'so', 'fa', 'uk', 'en', 'sv']);
    const sanitizeTargetLang = (l) => {
      const clean = String(l || 'ar').trim().toLowerCase();
      return ALLOWED_TARGET_LANGS.has(clean) ? clean : 'ar';
    };

    // تنظيف المدخلات ومنع حقن التعليمات
    const cleanPromptText = (v, maxLen = 80) =>
      String(v || '')
        .replace(/[\r\n\t]+/g, ' ')
        .replace(/["'`\\{}<>]/g, '')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, maxLen);

    const safeId = (v) => String(v || '').replace(/[^a-zA-Z0-9_.:-]/g, '').slice(0, 80);

    const sha256 = async (str) => {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
      return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
    };

    // سقف استهلاك يومي عالمي + سقف يومي لكل IP (بكتابة KV واحدة لكل منهما فقط عند الطلبات غير المخزنة في الكاش)
    const checkQuota = async (bucket, dailyGlobalLimit, ipDailyLimit) => {
      if (!env.ORDKORT_KV) return true;

      const today = new Date().toISOString().slice(0, 10);
      const dayKey = `quota:${bucket}:${today}`;
      const ipKey = `ipq:${bucket}:${today}:${clientIp}`;

      const [dayRaw, ipRaw] = await Promise.all([
        env.ORDKORT_KV.get(dayKey),
        env.ORDKORT_KV.get(ipKey)
      ]);

      const dayHits = Number(dayRaw || '0');
      const ipHits = Number(ipRaw || '0');

      if (dayHits >= dailyGlobalLimit || ipHits >= ipDailyLimit) {
        return false;
      }

      await Promise.all([
        env.ORDKORT_KV.put(dayKey, String(dayHits + 1), { expirationTtl: 90000 }),
        env.ORDKORT_KV.put(ipKey, String(ipHits + 1), { expirationTtl: 90000 })
      ]);
      return true;
    };

    const dailyAiLimit = Number(env.DAILY_AI_LIMIT || 250);
    const ipDailyAiLimit = Number(env.IP_DAILY_AI_LIMIT || 40);
    const dailyTtsLimit = Number(env.DAILY_TTS_LIMIT || 300);
    const ipDailyTtsLimit = Number(env.IP_DAILY_TTS_LIMIT || 80);
    const dailyReportLimit = Number(env.DAILY_REPORT_LIMIT || 25);

    const extractJson = (txt) => {
      const cleanStr = String(txt || '').replace(/```json|```/gi, '').trim();
      try {
        const m = cleanStr.match(/\{[\s\S]*\}/);
        if (m) return JSON.parse(m[0]);
      } catch (e) {}

      const getField = (k) => {
        const rx = new RegExp(`["']?${k}["']?\\s*:\\s*["']([^"'\\n\\r]+)["']`, 'i');
        const mm = cleanStr.match(rx);
        return mm ? mm[1].trim() : '';
      };
      const s = getField('s');
      const tr = getField('tr');
      const meaning = getField('meaning');
      const exTr = getField('exTr');
      const ar = getField('ar');
      const en = getField('en');
      const sv = getField('sv');
      if (s || tr || meaning || exTr || ar) return { s, tr, meaning, exTr, ar, en, sv };
      return null;
    };

    const clipObjStrings = (obj, maxLen = 220) => {
      if (!obj || typeof obj !== 'object') return {};
      const out = {};
      for (const [k, v] of Object.entries(obj)) {
        if (typeof v === 'string') out[k] = v.trim().slice(0, maxLen);
      }
      return out;
    };

    const getActiveGeminiModels = async (gKey) => {
      const defaults = ['gemini-2.5-flash-lite', 'gemini-2.5-flash', 'gemini-flash-latest'];
      try {
        if (env.ORDKORT_KV) {
          const cachedList = await env.ORDKORT_KV.get('sys:gemini_models_v2');
          if (cachedList) {
            const arr = JSON.parse(cachedList);
            if (Array.isArray(arr) && arr.length) return arr;
          }
        }
        const res = await fetch('https://generativelanguage.googleapis.com/v1beta/models', {
          headers: { 'x-goog-api-key': gKey }
        });
        if (res.ok) {
          const data = await res.json();
          const available = (data.models || [])
            .filter(m => Array.isArray(m.supportedGenerationMethods) && m.supportedGenerationMethods.includes('generateContent'))
            .map(m => m.name.replace(/^models\//, ''))
            .filter(n => n.includes('flash') && !n.includes('image') && !n.includes('audio') && !n.includes('tts'));
          if (available.length) {
            if (env.ORDKORT_KV) {
              await env.ORDKORT_KV.put('sys:gemini_models_v2', JSON.stringify(available), { expirationTtl: 86400 });
            }
            return available;
          }
        }
      } catch (e) {}
      return defaults;
    };

    const runSmartAI = async (prompt, maxTokens = 850) => {
      const gKey = getGeminiKey();

      if (gKey) {
        const models = await getActiveGeminiModels(gKey);
        for (const model of models.slice(0, 3)) {
          try {
            let gRes = await fetch(
              `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
              {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  'x-goog-api-key': gKey
                },
                body: JSON.stringify({
                  contents: [{ parts: [{ text: prompt }] }],
                  generationConfig: {
                    temperature: 0.3,
                    maxOutputTokens: maxTokens,
                    responseMimeType: 'application/json',
                    thinkingConfig: { thinkingBudget: 0 }
                  }
                })
              }
            );
            if (gRes.status === 400) {
              gRes = await fetch(
                `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
                {
                  method: 'POST',
                  headers: {
                    'Content-Type': 'application/json',
                    'x-goog-api-key': gKey
                  },
                  body: JSON.stringify({
                    contents: [{ parts: [{ text: prompt }] }],
                    generationConfig: {
                      temperature: 0.3,
                      maxOutputTokens: maxTokens
                    }
                  })
                }
              );
            }
            if (gRes.ok) {
              const gData = await gRes.json();
              const outTxt = gData?.candidates?.[0]?.content?.parts?.[0]?.text || '';
              if (outTxt) return { text: outTxt, source: model };
            }
          } catch (e) {}
        }
      }

      if (env.AI) {
        const cfModels = [
          '@cf/meta/llama-3.3-70b-instruct-fp8-fast',
          '@cf/google/gemma-3-12b-it'
        ];
        for (const cfModel of cfModels) {
          try {
            const aiRes = await env.AI.run(cfModel, {
              messages: [
                { role: 'system', content: 'You are an expert Swedish SFI teacher. Respond ONLY with valid JSON, no markdown or extra text.' },
                { role: 'user', content: prompt }
              ],
              max_tokens: maxTokens,
              temperature: 0.3
            });
            const respTxt = typeof aiRes === 'string' ? aiRes : (aiRes?.response || '');
            if (respTxt) return { text: respTxt, source: cfModel };
          } catch (e) {}
        }
      }
      return { text: '', source: 'fallback' };
    };

    const fallbackTranslate = async (text, targetLang) => {
      if (!text) return '';
      const tl = sanitizeTargetLang(targetLang);
      try {
        const mmUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=sv|${encodeURIComponent(tl)}`;
        const mr = await fetch(mmUrl);
        if (mr.ok) {
          const md = await mr.json();
          const out = md?.responseData?.translatedText || '';
          if (out && out.toLowerCase() !== text.toLowerCase()) return out.slice(0, 220);
        }
      } catch (e) {}
      return '';
    };

    const enrichCardAllLangs = async (svWord, existingEx = '') => {
      const sv = cleanPromptText(svWord, 80);
      const safeEx = cleanPromptText(existingEx, 180);
      if (!sv) return null;

      const kvKey = `ai:enrich_all:v2:${await sha256(`${sv.toLowerCase()}|${safeEx.toLowerCase()}`)}`;
      if (env.ORDKORT_KV) {
        const cached = await env.ORDKORT_KV.get(kvKey);
        if (cached) {
          try { return JSON.parse(cached); } catch (e) {}
        }
      }

      if (!(await checkQuota('ai', dailyAiLimit, ipDailyAiLimit))) {
        return { rateLimited: true };
      }

      const prompt = `For the Swedish word/phrase "${sv}"${safeEx ? ` (with example sentence: "${safeEx}")` : ''}:
1. ${safeEx ? `Keep the example sentence "${safeEx}".` : `Write ONE natural everyday Swedish sentence using "${sv}" according to its real Swedish meaning (never treat it as a person's name unless it is one).`}
2. Translate the word "${sv}" into: Arabic (ar), Tigrinya (ti), Somali (so), Persian/Farsi (fa), Ukrainian (uk), English (en), and Simple Swedish definition (sv).
3. Translate the example sentence into: Arabic (ar), Tigrinya (ti), Somali (so), Persian/Farsi (fa), Ukrainian (uk), English (en), and Simple Swedish explanation (sv).

Return ONLY valid JSON:
{
  "ex": "Swedish sentence",
  "wordTr": {"ar":"...","ti":"...","so":"...","fa":"...","uk":"...","en":"...","sv":"..."},
  "exTr": {"ar":"...","ti":"...","so":"...","fa":"...","uk":"...","en":"...","sv":"..."}
}`;

      const { text: raw, source } = await runSmartAI(prompt, 950);
      const parsed = extractJson(raw);

      const ex = (safeEx || parsed?.ex || '').trim().slice(0, 220);
      const wordTr = clipObjStrings(parsed?.wordTr, 140);
      const exTr = clipObjStrings(parsed?.exTr, 240);

      if (!wordTr.ar) wordTr.ar = await fallbackTranslate(sv, 'ar');
      if (!wordTr.en) wordTr.en = await fallbackTranslate(sv, 'en');
      if (ex && !exTr.ar) exTr.ar = await fallbackTranslate(ex, 'ar');
      if (ex && !exTr.en) exTr.en = await fallbackTranslate(ex, 'en');

      const result = { ex, wordTr, exTr };
      if (env.ORDKORT_KV && source !== 'fallback' && ex && wordTr.ar) {
        await env.ORDKORT_KV.put(kvKey, JSON.stringify(result));
      }
      return result;
    };

    try {
      // إغلاق مسارات الحسابات والمعلمين والصفوف بالكامل خلف العلم ENABLE_ACCOUNTS
      if (
        url.pathname.startsWith('/api/auth/') ||
        url.pathname.startsWith('/api/teacher/') ||
        url.pathname.startsWith('/api/class/')
      ) {
        if (String(env.ENABLE_ACCOUNTS || '').toLowerCase() !== 'true') {
          return json({ error: 'Accounts feature is disabled', errorCode: 'FEATURE_DISABLED' }, 404);
        }
        return json({ error: 'Endpoint unavailable', errorCode: 'AUTH_DISABLED' }, 410);
      }

      // توليد جملة سويدية طبيعية مع ترجمتها
      if (url.pathname === '/ai/sentence') {
        const word = cleanPromptText(url.searchParams.get('word'), 80);
        const targetLang = sanitizeTargetLang(url.searchParams.get('targetLang'));
        if (!word) return json({ error: 'word required' }, 400);

        const info = await enrichCardAllLangs(word);
        if (!info || info.rateLimited) {
          return json({ error: 'Daily limit reached', errorCode: 'TOO_MANY_REQUESTS' }, 429);
        }

        const s = info.ex || `Vi övar på ordet "${word}" på lektionen.`;
        const tr = info.exTr?.[targetLang] || info.exTr?.ar || '';
        return json({
          s,
          tr,
          ar: info.exTr?.ar || '',
          en: info.exTr?.en || '',
          sv: info.exTr?.sv || '',
          wordTr: info.wordTr || {},
          exTrAll: info.exTr || {}
        });
      }

      // توليد شرح نحوي وتصريفات (بدون معامل fresh أو نص حر من العميل لمنع تسميم الكاش)
      if (url.pathname === '/ai/info') {
        const word = cleanPromptText(url.searchParams.get('word'), 80);
        const targetLang = sanitizeTargetLang(url.searchParams.get('targetLang'));
        const rawFocus = String(url.searchParams.get('focus') || 'conjugation').trim().toLowerCase();
        const focus = rawFocus === 'tip' ? 'tip' : 'conjugation';
        if (!word) return json({ error: 'word required' }, 400);

        const kvKey = `ai:info:v8:${await sha256(`sv|${targetLang}|${focus}|${word.toLowerCase()}`)}`;
        if (env.ORDKORT_KV) {
          const cached = await env.ORDKORT_KV.get(kvKey);
          if (cached) {
            try {
              const p = JSON.parse(cached);
              if (p.tr && p.tr.toLowerCase() !== word.toLowerCase()) return json(p);
            } catch (e) {}
          }
        }

        if (!(await checkQuota('ai', dailyAiLimit, ipDailyAiLimit))) {
          return json({ error: 'Daily limit reached', errorCode: 'TOO_MANY_REQUESTS' }, 429);
        }

        const langNames = {
          ar: 'Arabic', ti: 'Tigrinya', so: 'Somali',
          fa: 'Persian (Dari/Farsi)', uk: 'Ukrainian', en: 'English', sv: 'Simple Swedish'
        };
        const targetName = langNames[targetLang] || 'Arabic';

        const prompt = focus === 'conjugation'
          ? `Provide a concise grammar & conjugation card for the Swedish word "${word}" in ${targetName}.
Strict rules:
- Maximum 3 short lines (under 45 words total).
- Line 1: Part of speech + full Swedish forms (if verb: infinitiv, presens, preteritum, supinum; if noun: en/ett, singular, plural; if adjective: en/ett/plural).
- Line 2-3: Brief explanation of everyday usage.
- No extra intro or markdown.
Return ONLY valid JSON:
{"tr":"Concise grammar & conjugation in ${targetName}","en":"Concise grammar & conjugation in English","sv":"Kort grammatik och böjningsformer på lätt svenska"}`
          : `Give a VERY SHORT, clean grammar & usage tip for the Swedish word "${word}" in ${targetName}.
Strict rules:
- Maximum 2 short lines (under 30 words total).
- Line 1: Word type + main Swedish forms.
- Line 2: One tiny usage tip.
Return ONLY valid JSON:
{"tr":"Short 2-line tip in ${targetName}","en":"Short English tip","sv":"Kort tips på lätt svenska"}`;

        const { text: raw, source } = await runSmartAI(prompt, 360);
        const parsed = extractJson(raw);
        let tr = String(parsed?.tr || (targetLang === 'ar' ? parsed?.ar : '') || '').trim().slice(0, 320);
        if (!tr && raw) tr = raw.replace(/```json|```|\{|\}/gi, '').trim().slice(0, 320);

        if (!tr) {
          const svTip = `Ett vanligt svenskt ord som används i vardagen.`;
          tr = targetLang === 'sv' ? svTip : await fallbackTranslate(svTip, targetLang);
        }

        const out = {
          tr: tr || `كلمة سويدية: ${word}`,
          ar: targetLang === 'ar' ? (tr || word) : String(parsed?.ar || '').trim().slice(0, 320),
          en: String(parsed?.en || '').trim().slice(0, 320),
          sv: String(parsed?.sv || '').trim().slice(0, 320)
        };

        if (env.ORDKORT_KV && source !== 'fallback' && out.tr) {
          await env.ORDKORT_KV.put(kvKey, JSON.stringify(out));
        }
        return json(out);
      }

      // ترجمة الكلمة والجملة
      if (url.pathname === '/ai/translate-card') {
        const word = cleanPromptText(url.searchParams.get('word'), 80);
        const ex = cleanPromptText(url.searchParams.get('ex'), 180);
        const targetLang = sanitizeTargetLang(url.searchParams.get('targetLang'));
        if (!word) return json({ error: 'word required' }, 400);

        const info = await enrichCardAllLangs(word, ex);
        if (!info || info.rateLimited) {
          return json({ error: 'Daily limit reached', errorCode: 'TOO_MANY_REQUESTS' }, 429);
        }

        return json({
          meaning: info.wordTr?.[targetLang] || info.wordTr?.ar || '',
          exTr: info.exTr?.[targetLang] || info.exTr?.ar || '',
          wordTr: info.wordTr || {},
          exTrAll: info.exTr || {}
        });
      }

      // الإبلاغ عن نطق خاطئ (يحذف مسار الإصدار الحالي فقط مع حد صارم)
      const reportMatch = url.pathname.match(/^\/a\/([a-f0-9]{16,32})\/report$/i);
      if (reportMatch && request.method === 'POST') {
        if (!(await checkQuota('tts_report', dailyReportLimit, 3))) {
          return json({ error: 'Too many reports', errorCode: 'TOO_MANY_REQUESTS' }, 429);
        }
        const body = await request.json().catch(() => ({}));
        const text = cleanPromptText(body.text, 140);
        if (text && env.AUDIO_BUCKET) {
          const enc = encodeURIComponent(text.toLowerCase());
          await env.AUDIO_BUCKET.delete(`sv_el_v2/${enc}.mp3`);
        }
        return json({ ok: true });
      }

      // النطق الصوتي السويدي الموحّد (مع التحقق من الكاش القديم v1 لتوفير التكلفة)
      const audioPathMatch = url.pathname.match(/^\/a\/([a-z0-9]+)\.mp3$/i);
      if (audioPathMatch || url.pathname === '/tts') {
        const text = cleanPromptText(url.searchParams.get('text'), 140);
        if (!text) return json({ error: 'text required' }, 400);

        const encText = encodeURIComponent(text.toLowerCase());
        const primaryKey = `sv_el_v2/${encText}.mp3`;
        const legacyKey = `sv_el_v1/${encText}.mp3`;

        if (env.AUDIO_BUCKET) {
          const cachedV2 = await env.AUDIO_BUCKET.get(primaryKey);
          if (cachedV2) {
            return new Response(cachedV2.body, {
              headers: {
                ...cors,
                'Content-Type': 'audio/mpeg',
                'Cache-Control': 'public, max-age=31536000',
                'X-TTS-Source': 'R2-Cache-v2'
              }
            });
          }

          // قراءة النسخة القديمة v1 إن وجدت لتفادي إعادة الدفع لـ ElevenLabs
          const cachedV1 = await env.AUDIO_BUCKET.get(legacyKey);
          if (cachedV1) {
            return new Response(cachedV1.body, {
              headers: {
                ...cors,
                'Content-Type': 'audio/mpeg',
                'Cache-Control': 'public, max-age=31536000',
                'X-TTS-Source': 'R2-Cache-v1'
              }
            });
          }
        }

        const elKey = getElevenKey();
        const voiceId = getElevenVoiceId();
        if (!elKey || !voiceId) {
          return json({ error: 'Voice service unavailable', errorCode: 'TTS_UNAVAILABLE' }, 503);
        }

        if (!(await checkQuota('tts_gen', dailyTtsLimit, ipDailyTtsLimit))) {
          return json({ error: 'Daily TTS limit reached', errorCode: 'TOO_MANY_REQUESTS' }, 429);
        }

        const ttsRes = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}`, {
          method: 'POST',
          headers: {
            'xi-api-key': elKey,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            text,
            model_id: 'eleven_flash_v2_5',
            language_code: 'sv',
            voice_settings: {
              stability: 0.70,
              similarity_boost: 0.80,
              style: 0.0,
              use_speaker_boost: true
            }
          })
        });

        if (ttsRes.ok) {
          const audioBuf = await ttsRes.arrayBuffer();
          if (audioBuf && audioBuf.byteLength > 200) {
            if (env.AUDIO_BUCKET) {
              await env.AUDIO_BUCKET.put(primaryKey, audioBuf, {
                httpMetadata: { contentType: 'audio/mpeg' }
              });
            }
            return new Response(audioBuf, {
              headers: {
                ...cors,
                'Content-Type': 'audio/mpeg',
                'Cache-Control': 'public, max-age=31536000',
                'X-TTS-Source': 'ElevenLabs-Flash-v2.5'
              }
            });
          }
        }

        return json({ error: 'TTS generation failed', errorCode: 'TTS_UPSTREAM_ERR' }, 502);
      }

      return json({ error: 'Not found' }, 404);
    } catch (err) {
      return json({ error: 'Internal server error', errorCode: 'SERVER_ERR' }, 500);
    }
  }
};