const IC = {
  vol:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/>',
  edit:'<path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>',
  book:'<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  check:'<path d="M22 11.1V12a10 10 0 1 1-5.9-9.1"/><polyline points="22 4 12 14 9 11"/>',
  layers:'<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
  sliders:'<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
  spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
  bulb:'<path d="M9 18h6"/><path d="M10 22h4"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/>',
  dl:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
  chev:'<polyline points="6 9 12 15 18 9"/>',
  folder:'<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
  trash:'<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  x:'<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',
  sun:'<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>',
  moon:'<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
  flag:'<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>'
};
const ic = (n, z = 20) => `<svg class="ic" width="${z}" height="${z}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;

let scopeModalOpen = false;
let scopeSearch = '';
let roundModalOpen = false;
let welcomeRoleTab = 'student';
let selectedTeacherClass = '';
let selectedTeacherFolder = 'all';
let teacherClassCards = [];
let loadingTeacherClass = false;

function getSelectedScopes() {
  if (Array.isArray(studyScope)) return studyScope;
  if (!studyScope || studyScope === 'all') return [];
  return [studyScope];
}

function toggleScopeItem(id) {
  const groups = getUserGroups();
  let sel = getSelectedScopes();
  if (sel.length === 0) {
    sel = [id];
  } else if (sel.includes(id)) {
    sel = sel.filter(x => x !== id);
  } else {
    sel = [...sel, id];
  }
  if (sel.length === 0 || sel.length === groups.length) {
    applyMultiScope('all');
  } else {
    applyMultiScope(sel);
  }
}

function applyMultiScope(nextScope) {
  studyScope = nextScope;
  if (typeof startStudy === 'function') startStudy();
  if (typeof startChoice === 'function') startChoice();
  if (typeof startType === 'function') startType();
  render();
}

function selectRoundOption(val) {
  roundModalOpen = false;
  if (typeof setRoundSize === 'function') {
    setRoundSize(val);
  } else {
    roundSize = Number(val);
    if (typeof startStudy === 'function') startStudy();
    render();
  }
}

function scopeBarHtml(withRoundSelector = false) {
  const groups = getUserGroups();
  const hasMultipleGroups = groups.length > 1;
  if (!hasMultipleGroups && !withRoundSelector) return '';

  const sel = getSelectedScopes();
  const isAll = sel.length === 0;
  const activeGroups = isAll ? groups : groups.filter(g => sel.includes(g.id));
  const totalCount = activeGroups.reduce((acc, g) => acc + g.count, 0);

  let labelText = '';
  if (isAll) {
    labelText = `${t('allFilter')} (${words.length})`;
  } else if (activeGroups.length === 1) {
    labelText = `${esc(activeGroups[0].title)} (${totalCount})`;
  } else if (activeGroups.length === 2) {
    labelText = `${esc(activeGroups[0].title)} + ${esc(activeGroups[1].title)} (${totalCount})`;
  } else {
    labelText = `${activeGroups.length} ${lang === 'ar' ? 'مجموعات' : (lang === 'sv' ? 'grupper' : 'groups')} (${totalCount})`;
  }

  const q = scopeSearch.toLowerCase().trim();
  const filteredGroups = q ? groups.filter(g => g.title.toLowerCase().includes(q)) : groups;

  const modalHtml = (hasMultipleGroups && scopeModalOpen) ? `
    <div onclick="scopeModalOpen=false;scopeSearch='';render()" style="position:fixed;inset:0;background:rgba(0,0,0,0.55);z-index:999;display:flex;align-items:flex-end;justify-content:center;backdrop-filter:blur(2px);">
      <div onclick="event.stopPropagation()" style="background:var(--card, #1e293b);color:var(--ink, #fff);width:100%;max-width:520px;border-radius:22px 22px 0 0;padding:16px 18px calc(58px + env(safe-area-inset-bottom, 16px));max-height:72vh;display:flex;flex-direction:column;box-shadow:0 -10px 30px rgba(0,0,0,0.35);border-top:1px solid var(--line, rgba(255,255,255,0.1));">
        <div style="width:40px;height:4px;background:var(--mut, #64748b);opacity:0.4;border-radius:4px;margin:0 auto 12px;flex-shrink:0;"></div>
        
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-shrink:0;">
          <h3 style="margin:0;font-size:17px;color:var(--brand-ink, var(--ink));">${lang === 'ar' ? 'اختر المجموعات' : (lang === 'sv' ? 'Välj ordlistor' : 'Select groups')}</h3>
          <button class="x" style="color:var(--mut)" onclick="scopeModalOpen=false;scopeSearch='';render()">${ic('x', 20)}</button>
        </div>

        ${groups.length > 4 ? `
          <input id="scope-sq" placeholder="${lang === 'ar' ? 'ابحث عن مجموعة...' : (lang === 'sv' ? 'Sök ordlista...' : 'Search groups...')}" value="${esc(scopeSearch)}"
            oninput="scopeSearch=this.value;render();const el=document.getElementById('scope-sq');if(el){el.focus();el.setSelectionRange(el.value.length,el.value.length);}"
            style="margin-bottom:8px;padding:9px 12px;font-size:14px;flex-shrink:0;">
        ` : ''}

        <div style="display:flex;gap:8px;margin-bottom:8px;flex-shrink:0;">
          <button class="btn ${isAll ? '' : 'alt'} sm" style="flex:1;padding:8px;" onclick="applyMultiScope('all')">
            ${t('allFilter')} (${words.length})
          </button>
        </div>

        <div style="overflow-y:auto;flex:1;display:flex;flex-direction:column;gap:7px;padding-bottom:6px;">
          ${filteredGroups.map(g => {
            const checked = !isAll && sel.includes(g.id);
            return `
              <div onclick="toggleScopeItem('${esc(g.id)}')" style="display:flex;align-items:center;justify-content:space-between;padding:11px 14px;border-radius:14px;cursor:pointer;border:1.5px solid ${checked ? 'var(--pri, #3B82F6)' : 'var(--line, rgba(148,163,184,0.2))'};background:${checked ? 'rgba(59,130,246,0.12)' : 'transparent'};transition:all .15s;">
                <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;">
                  <div style="width:20px;height:20px;border-radius:6px;border:2px solid ${checked ? 'var(--pri, #3B82F6)' : 'var(--mut, #94a3b8)'};background:${checked ? 'var(--pri, #3B82F6)' : 'transparent'};display:flex;align-items:center;justify-content:center;flex-shrink:0;color:#fff;">
                    ${checked ? '✓' : ''}
                  </div>
                  <span dir="auto" style="font-weight:700;font-size:14.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(g.title)}</span>
                </div>
                <span class="badge" style="margin-inline-start:8px;flex-shrink:0;">${g.count}</span>
              </div>
            `;
          }).join('')}
        </div>

        <button class="btn" style="width:100%;margin-top:10px;padding:13px;flex-shrink:0;" onclick="scopeModalOpen=false;scopeSearch='';render()">
          ${lang === 'ar' ? `تطبيق (${totalCount})` : (lang === 'sv' ? `Tillämpa (${totalCount})` : `Apply (${totalCount})`)}
        </button>
      </div>
    </div>
  ` : '';

  const curSize = typeof roundSize !== 'undefined' ? roundSize : 25;
  const roundOptions = [
    { val: 15, label: lang === 'ar' ? '15 كرت' : (lang === 'sv' ? '15 kort' : '15 cards'), sub: lang === 'ar' ? 'جولة سريعة ومكثفة' : (lang === 'sv' ? 'Snabb och intensiv omgång' : 'Quick focused round') },
    { val: 25, label: lang === 'ar' ? '25 كرت' : (lang === 'sv' ? '25 kort' : '25 cards'), sub: lang === 'ar' ? 'العدد الافتراضي المتوازن' : (lang === 'sv' ? 'Balanserad standardomgång' : 'Balanced default round') },
    { val: 40, label: lang === 'ar' ? '40 كرت' : (lang === 'sv' ? '40 kort' : '40 cards'), sub: lang === 'ar' ? 'جولة طويلة للمراجعة الشاملة' : (lang === 'sv' ? 'Längre repetitionspass' : 'Extended study session') },
    { val: 0,  label: lang === 'ar' ? 'الكل' : (lang === 'sv' ? 'Alla kort' : 'All cards'), sub: lang === 'ar' ? 'جميع الكروت المتاحة دفعة واحدة' : (lang === 'sv' ? 'Alla tillgängliga kort på en gång' : 'All available cards at once') }
  ];

  const currentRoundLabel = curSize === 0
    ? (lang === 'ar' ? 'الكل' : (lang === 'sv' ? 'Alla' : 'All'))
    : `${curSize} ${lang === 'ar' ? 'كرت' : (lang === 'sv' ? 'kort' : 'cards')}`;

  const roundModalHtml = (withRoundSelector && roundModalOpen) ? `
    <div onclick="roundModalOpen=false;render()" style="position:fixed;inset:0;background:rgba(0,0,0,0.55);z-index:999;display:flex;align-items:flex-end;justify-content:center;backdrop-filter:blur(2px);">
      <div onclick="event.stopPropagation()" style="background:var(--card, #1e293b);color:var(--ink, #fff);width:100%;max-width:520px;border-radius:22px 22px 0 0;padding:16px 18px calc(58px + env(safe-area-inset-bottom, 16px));display:flex;flex-direction:column;box-shadow:0 -10px 30px rgba(0,0,0,0.35);border-top:1px solid var(--line, rgba(255,255,255,0.1));">
        <div style="width:40px;height:4px;background:var(--mut, #64748b);opacity:0.4;border-radius:4px;margin:0 auto 12px;"></div>
        
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <h3 style="margin:0;font-size:17px;color:var(--brand-ink, var(--ink));">${lang === 'ar' ? 'عدد كروت الجولة' : (lang === 'sv' ? 'Antal kort per omgång' : 'Cards per round')}</h3>
          <button class="x" style="color:var(--mut)" onclick="roundModalOpen=false;render()">${ic('x', 20)}</button>
        </div>

        <div style="display:flex;flex-direction:column;gap:8px;">
          ${roundOptions.map(opt => {
            const active = curSize === opt.val;
            return `
              <div onclick="selectRoundOption(${opt.val})" style="display:flex;align-items:center;justify-content:space-between;padding:12px 15px;border-radius:14px;cursor:pointer;border:1.5px solid ${active ? 'var(--pri, #3B82F6)' : 'var(--line, rgba(148,163,184,0.2))'};background:${active ? 'rgba(59,130,246,0.12)' : 'transparent'};transition:all .15s;">
                <div>
                  <div style="font-weight:800;font-size:15px;color:${active ? 'var(--pri, #3B82F6)' : 'var(--ink)'};">${opt.label}</div>
                  <div class="mut" style="font-size:12px;margin-top:2px;">${opt.sub}</div>
                </div>
                <div style="width:22px;height:22px;border-radius:50%;border:2px solid ${active ? 'var(--pri, #3B82F6)' : 'var(--mut, #94a3b8)'};display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                  ${active ? '<div style="width:11px;height:11px;border-radius:50%;background:var(--pri, #3B82F6);"></div>' : ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </div>
  ` : '';

  const roundBtnHtml = withRoundSelector ? `
    <button type="button" onclick="roundModalOpen=true;render()" style="flex-shrink:0;height:38px;display:flex;align-items:center;gap:6px;padding:0 11px;border-radius:12px;background:var(--card);border:1.5px solid var(--line, rgba(148,163,184,0.25));color:var(--ink);font-family:inherit;font-size:13px;font-weight:800;cursor:pointer;">
      <span style="color:var(--pri);display:flex;">${ic('layers', 15)}</span>
      <span>${currentRoundLabel}</span>
      <span style="color:var(--pri);display:flex;">${ic('chev', 15)}</span>
    </button>
  ` : '';

  const groupBtnHtml = hasMultipleGroups ? `
    <button type="button" onclick="scopeModalOpen=true;render()" style="flex:1;min-width:0;height:38px;display:flex;align-items:center;justify-content:space-between;padding:0 11px;border-radius:12px;background:var(--card);border:1.5px solid ${isAll ? 'var(--line, rgba(148,163,184,0.25))' : 'var(--pri, #3B82F6)'};color:var(--ink);font-family:inherit;font-size:13px;font-weight:700;cursor:pointer;">
      <div style="display:flex;align-items:center;gap:6px;min-width:0;flex:1;">
        <span style="color:var(--pri);display:flex;flex-shrink:0;">${ic('folder', 16)}</span>
        <span dir="auto" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${labelText}</span>
      </div>
      <span style="color:var(--pri);display:flex;flex-shrink:0;margin-inline-start:6px;">${ic('chev', 16)}</span>
    </button>
  ` : '';

  return `
    <div style="display:flex;align-items:center;gap:7px;margin-bottom:7px;">
      ${groupBtnHtml}
      ${roundBtnHtml}
    </div>
    ${modalHtml}
    ${roundModalHtml}
  `;
}

function statsHtml() {
  const listPool = scopedWords(), s = stats(), n = Date.now();
  const items = [
    { k: 'due', val: s.due, lbl: t('due') },
    { k: 'fresh', val: s.fresh, lbl: t('fresh') },
    { k: 'learned', val: s.learned, lbl: t('learned') },
    { k: 'all', val: s.total, lbl: t('all') }
  ];
  let h = `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-bottom:8px;padding:6px 6px;border-radius:12px;background:var(--card);border:1px solid var(--line, rgba(148,163,184,0.2));">
    ${items.map((it, idx) => {
      const act = statTab === it.k;
      return `<div onclick="toggleStat('${it.k}')" style="text-align:center;cursor:pointer;padding:2px 2px;border-radius:8px;background:${act ? 'rgba(59,130,246,0.14)' : 'transparent'};border-inline-end:${idx < 3 ? '1px solid var(--line, rgba(148,163,184,0.15))' : 'none'};">
        <span style="font-size:11px;color:${act ? 'var(--pri)' : 'var(--mut)'};font-weight:700;">${it.lbl}: </span><b style="font-size:12.5px;color:${act ? 'var(--pri)' : 'var(--ink)'};">${it.val}</b>
      </div>`;
    }).join('')}
  </div>`;

  if (statTab) {
    const list = statTab === 'due' ? listPool.filter(w => w.seen && w.due <= n) : statTab === 'fresh' ? listPool.filter(w => !w.seen) : statTab === 'learned' ? listPool.filter(w => w.box >= 3) : listPool;
    h += `<div class="card" style="border-color:var(--pri)">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
        <h3 style="margin:0;color:var(--brand-ink)">${t('st_' + statTab)} (${list.length})</h3>
        <button class="x" style="color:var(--mut)" onclick="statTab=null;render()">${ic('x', 18)}</button>
      </div>
      <p class="mut" style="font-size:12px;margin-top:0">${t('stHint')}</p>
      <div class="scroll-list">
        ${list.length ? list.map(w => `<div class="stat-row" onclick="moveToReview('${esc(w.id)}')">
          <div style="flex:1;min-width:0"><b dir="ltr" lang="sv" style="color:var(--ink)">${esc(w.sv)}</b><br><small class="mut" style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${MS(w)}</small></div>
          <span class="badge">${dueText(w)}</span>
        </div>`).join('') : `<p class="mut" style="margin:0">${t('none')}</p>`}
      </div>
    </div>`;
  }
  return h;
}

function vStudy() {
  const pool = scopedWords();
  let h = scopeBarHtml(pool.length > 0);
  if (!pool.length) return h + `<div class="card center"><h2>${t('noW')}</h2><p class="mut">${t('noWd')}</p><button class="btn" onclick="wSub='lib';setTab('words')">${t('addW')}</button></div>`;
  h += statsHtml();
  if (statTab) return h;
  if (!S.cur) return h + `<div class="card center"><h2>${t('done')}</h2><p class="mut">${t('doneD')}</p><button class="btn" onclick="startStudy();render()">${t('round')}</button></div>`;
  const w = S.cur;
  const meaningTxt = getWordMeaning(w, studyLang);
  const exTrTxt = trOf(w);
  const studyDir = (STUDY_LANGS[studyLang]?.dir) || 'ltr';

  if (S.flipped && (!meaningTxt || (w.ex && !exTrTxt))) {
    if (typeof autoTranslateCardForStudent === 'function') autoTranslateCardForStudent(w);
  }

  let mediaHtml = '';
  const cleanImgUrl = safeUrl(w.imgUrl);
  if (cleanImgUrl) mediaHtml = `<img class="cimg" src="${esc(cleanImgUrl)}" alt="${esc(w.sv)}" onerror="this.style.display='none'">`;
  else if (w.img) mediaHtml = `<img id="cimg" class="cimg" alt="" style="display:none">`;

  const showGenEx = !w.ex;
  const showGenInfo = !hasAllInfo(w);
  const curInfo = infoOf(w);

  h += `<div class="card flash" style="padding:14px 14px 12px;margin-bottom:6px" onclick="S.flipped=true;render()">
    <div class="sv-row" style="margin-bottom:4px">
      <div class="sv" dir="ltr" lang="sv">${esc(w.sv)}</div>
      <button class="spk" aria-label="${t('pron')}" onclick="event.stopPropagation();say(S.cur.sv,S.cur.audioUrl)">${ic('vol', 19)}</button>
    </div>
    ${S.flipped ? `
      ${mediaHtml}
      ${meaningTxt
        ? `<div class="m1" style="margin-top:4px" dir="${studyDir}">${esc(meaningTxt)}</div>`
        : `<div class="mut" style="margin-top:6px;font-size:13px">${ic('spark', 13)} ${t('genning')}</div>`
      }
      ${w.ex ? `<div class="exs" style="margin-top:8px;padding:8px 10px"><div dir="ltr" lang="sv" style="display:flex;align-items:center;justify-content:space-between;gap:8px"><b>${esc(w.ex)}</b><button class="spk sm" aria-label="${t('pron')}" onclick="event.stopPropagation();say(S.cur.ex,S.cur.exAudioUrl)">${ic('vol', 15)}</button></div>${exTrTxt ? `<div class="m2" dir="${studyDir}">${esc(exTrTxt)}</div>` : ''}</div>` : ''}
      ${curInfo ? `<div class="info-box" style="margin-top:8px;padding:8px 10px" dir="${studyDir}"><span class="info-lbl">${ic('bulb', 13)} ${t('infoTitle')}</span>${esc(curInfo)}</div>` : ''}
      <div class="acts" style="display:flex;flex-wrap:nowrap;justify-content:center;gap:5px;margin-top:10px">
        ${showGenEx ? `<button class="btn alt sm" style="padding:6px 8px;font-size:11.5px;white-space:nowrap" onclick="event.stopPropagation();genCard()">${ic('spark', 13)} ${t('gen')}</button>` : ''}
        ${showGenInfo ? `<button class="btn alt sm" style="padding:6px 8px;font-size:11.5px;white-space:nowrap" onclick="event.stopPropagation();genCardInfo()">${ic('bulb', 13)} ${t('genInfo')}</button>` : ''}
        <button class="btn alt sm" style="padding:6px 8px;font-size:11.5px;white-space:nowrap" aria-label="${t('editB')}" onclick="event.stopPropagation();editCard()">${ic('edit', 13)} ${t('editB')}</button>
        <button class="btn alt sm" style="padding:6px 8px;font-size:11.5px;white-space:nowrap;color:var(--mut)" onclick="event.stopPropagation();reportBadAudio(S.cur)">${ic('flag', 12)} ${lang === 'ar' ? 'بلّغ' : (lang === 'sv' ? 'Rapportera' : 'Report')}</button>
      </div>
    ` : `<p class="mut" style="margin-top:14px;font-size:13px">${t('tap')}</p>`}
  </div><p class="mut center" style="font-size:11.5px;margin:2px 0 6px">${t('left', { n: S.queue.length + 1 })}</p>`;
  if (S.flipped) h += `<div class="rate" style="margin-bottom:16px">${[0, 1, 2, 3].map(i => `<button class="r${i}" onclick="rate(${i})">${t('r' + i)}</button>`).join('')}</div>`;
  return h;
}

function vChoice() {
  const pool = scopedWords();
  if (pool.length < 4) return `<div class="card">${t('need4')}</div>`;
  if (Q.i >= Q.list.length) return `<div class="card center"><h2>${t('score', { a: Q.score, b: Q.list.length })}</h2>${Q.wrong.length ? `<p class="mut">${t('review')}</p><div style="text-align:start">${Q.wrong.map(rowH).join('')}</div>` : `<p>${t('perfect')}</p>`}<button class="btn" style="margin-top:14px;width:100%" onclick="startChoice();render()">${t('newQ')}</button></div>`;
  const w = Q.list[Q.i];
  let h = `<div class="bar"><i style="width:${Q.i / Q.list.length * 100}%"></i></div>
  <div class="card flash" style="min-height:150px;cursor:default">
    <p class="mut" style="font-size:13px;margin-top:0">${t('qn', { a: Q.i + 1, b: Q.list.length })}</p>
    <div class="sv-row"><div class="sv" dir="ltr" lang="sv">${esc(w.sv)}</div><button class="spk" aria-label="${t('pron')}" onclick="say(Q.list[Q.i].sv,Q.list[Q.i].audioUrl)">${ic('vol', 19)}</button></div>
  </div>`;
  Q.opts.forEach((o, k) => {
    let c = 'opt';
    if (Q.picked !== null) { if (o === w) c += ' ok'; else if (k === Q.picked) c += ' bad'; }
    h += `<button class="${c}" onclick="pick(${k})">${MS(o)}</button>`;
  });
  if (Q.picked !== null) h += `<button class="btn" style="width:100%;margin-top:6px" onclick="next()">${Q.i + 1 < Q.list.length ? t('nextQ') : t('result')}</button>`;
  return h;
}

function vType() {
  const pool = scopedWords(); if (!pool.length) return `<div class="card">${t('addFirst')}</div>`;
  if (T.i >= T.list.length) return `<div class="card center"><h2>${t('score1', { a: T.score, b: T.list.length })}</h2>${T.wrong.length ? `<p class="mut">${t('review')}</p><div style="text-align:start">${T.wrong.map(rowH).join('')}</div>` : `<p>${t('perfect1')}</p>`}<button class="btn" style="margin-top:14px;width:100%" onclick="startType();render()">${t('newQ')}</button></div>`;
  const it = T.list[T.i], w = it.w, len = nL(w.sv), full = T.state !== 'ask';
  const promptTxt = getWordMeaning(w, studyLang) || w[it.side] || '';
  const studyDir = (STUDY_LANGS[studyLang]?.dir) || 'ltr';
  const q = `<div style="font-size:17px;font-weight:800;line-height:1.35" dir="${studyDir}">${esc(promptTxt)}</div>`;
  let h = `<div class="bar" style="margin-bottom:10px"><i style="width:${T.i / T.list.length * 100}%"></i></div><div class="card center" style="padding:14px;margin-bottom:10px"><p class="mut" style="font-size:12px;margin:0 0 6px">${t('wn', { a: T.i + 1, b: T.list.length, lg: 'Svenska' })}</p>${q}<div class="mask" dir="ltr" lang="sv">${maskHtml(w.sv, T.tries, full)}</div>`;
  if (T.state === 'ask') h += `<p class="mut" style="margin:0;font-size:12px">${t('errs', { a: T.tries, b: len })}${T.tries ? ' · ' + t('tryAgain') : ''}</p></div>
  <input id="ti" dir="ltr" lang="sv" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="..." onkeydown="if(event.key==='Enter')submitT()">
  <div style="display:flex;gap:8px"><button class="btn" style="flex:2" onclick="submitT()">${t('check')}</button><button class="btn alt" style="flex:1" onclick="skipT()">${t('show')}</button></div>`;
  else {
    h += T.state === 'right' ? `<p style="color:var(--ok-c);font-weight:900;margin:0">${ic('check', 18)} ${t('right')}${T.tries ? t('after', { n: T.tries }) : ''}</p>${T.accent ? `<p class="mut" style="margin:6px 0 0">${t('spell')} <b dir="ltr">${esc(w.sv)}</b></p>` : ''}` : `<p style="color:var(--red);font-weight:900;margin:0">${t('shown')}</p>`;
    h += `<p class="mut" style="margin:6px 0 8px">${MS(w)}</p><button class="btn alt sm" aria-label="${t('pron')}" onclick="say(T.list[T.i].w.sv,T.list[T.i].w.audioUrl)">${ic('vol', 18)} ${t('pron')}</button></div><button class="btn" style="width:100%" onclick="nextT()">${T.i + 1 < T.list.length ? t('next') : t('result')}</button>`;
  }
  return h;
}

function vQuiz() {
  const b = scopeBarHtml(false) + `<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px"><button class="btn ${qmode === 'choice' ? '' : 'alt'}" onclick="setMode('choice')">${t('mChoice')}</button><button class="btn ${qmode === 'type' ? '' : 'alt'}" onclick="setMode('type')">${t('mType')}</button></div>`;
  return b + (qmode === 'type' ? vType() : vChoice());
}

function vEdit() {
  const w = words[edit]; if (!w) return '';
  const studyDir = (STUDY_LANGS[studyLang]?.dir) || 'ltr';
  const curMeaning = getWordMeaning(w, studyLang);
  return `<div class="card" style="border-color:var(--pri)"><h3>${t('editT')}</h3>
    <input id="x-sv" dir="ltr" lang="sv" value="${esc(w.sv)}" placeholder="Svenska">
    <input id="x-m" dir="${studyDir}" value="${esc(curMeaning)}" placeholder="${t('ph')} (${STUDY_LANGS[studyLang]?.label || studyLang})">
    <div style="display:flex;gap:8px"><input id="x-ex" dir="ltr" lang="sv" value="${esc(w.ex || '')}" placeholder="${exPhTxt()}" style="margin:0 0 10px"><button class="btn alt" style="margin-bottom:10px;padding:8px 14px" onclick="genEdit()" aria-label="${t('gen')}">${ic('spark', 18)}</button></div>
    <input id="x-exT" dir="${studyDir}" value="${esc(trOf(w))}" placeholder="${t('exTPh')}">
    <div style="display:flex;gap:8px"><input id="x-info" dir="${studyDir}" value="${esc(infoOf(w))}" placeholder="${t('infoPh')}" style="margin:0 0 10px"><button class="btn alt" style="margin-bottom:10px;padding:8px 14px" onclick="genEditInfo()" aria-label="${t('genInfo')}">${ic('bulb', 18)}</button></div>
    <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px"><label class="btn alt sm" style="cursor:pointer">${ic('image', 16)} ${t('addImg')}<input type="file" accept="image/*" hidden onchange="pickEdit(this)"></label><button id="x-rm" class="btn alt sm" style="${w.img ? '' : 'display:none'}" onclick="delEditImg()">${t('rmImg')}</button><img id="x-pv" class="cimg" alt="" style="margin:0;max-height:56px;display:none"></div>
    <div style="display:flex;gap:8px"><button class="btn" style="flex:1" onclick="saveEdit()">${t('save')}</button><button class="btn alt" onclick="edit=-1;render()">${t('cancel')}</button></div>
  </div>`;
}

function renderTopicTitle(q) {
  const title = getCleanTopicName(q);
  const hasAr = /[\u0600-\u06FF]/.test(title);
  return `<span class="tp-title" dir="${hasAr ? 'rtl' : 'ltr'}">${esc(title)}</span>`;
}

const vPacks = () => {
  const qf = packFilter.toLowerCase().trim();
  const listCrs = CATALOG.sv || Object.values(CATALOG).flat();
  const courses = listCrs.map(crs => {
    const allTopics = getCourseTopics(crs);
    const crsMatch = !qf || ((crs.ar || '') + (crs.en || '') + (crs.sw || '') + (crs.sv || '')).toLowerCase().includes(qf);
    const matchedTopics = allTopics.filter(tp => crsMatch || ((tp.sw || '') + (tp.sv || '') + (tp.en || '') + (tp.ar || '')).toLowerCase().includes(qf));
    return { ...crs, matchedTopics };
  }).filter(c => c.matchedTopics.length > 0);

  return `<div class="card">
    <input id="psq" placeholder="${packsPhTxt()}" value="${esc(packFilter)}" oninput="packFilter=this.value;render();const e=document.getElementById('psq');e.focus();e.setSelectionRange(e.value.length,e.value.length)">
    ${courses.length ? courses.map((crs) => {
      const isCrsOpen = qf.length > 0 || openLibCourse === crs.id;
      const crsTitle = cleanCourseName(crs);
      return `<div class="cat-box">
        <div class="cat-head" onclick="openLibCourse=(openLibCourse==='${esc(crs.id)}'?null:'${esc(crs.id)}');render()">
          <div style="display:flex;align-items:center;gap:10px">
            <span style="color:var(--pri);display:flex">${ic('layers', 20)}</span>
            <div><b>${esc(crsTitle)}</b><br><span class="mut" style="font-size:12px">${t('topicsCount', { n: crs.matchedTopics.length })}</span></div>
          </div>
          <span style="color:var(--pri);transform:rotate(${isCrsOpen ? 180 : 0}deg);transition:transform .2s">${ic('chev', 20)}</span>
        </div>
        ${isCrsOpen ? `<div class="cat-body">
          ${crs.matchedTopics.map(q => {
            const d = packsDone().includes(q.id);
            const isLoading = loadingPackId === q.id;
            const cnt = q.count || (q.items ? q.items.length : 0);
            return `<div class="dict-row">
              <div class="w">
                ${renderTopicTitle(q)}
                <span class="tp-cnt">${t('wc', { n: cnt })}</span>
              </div>
              <button class="btn ${d ? 'alt' : ''} ico" aria-label="Download" onclick="addTopic('${esc(crs.id)}','${esc(q.id)}')" ${isLoading ? 'disabled' : ''}>
                ${isLoading ? '...' : d ? ic('check', 18) : ic('dl', 18)}
              </button>
            </div>`;
          }).join('')}
        </div>` : ''}
      </div>`;
    }).join('') : `<p class="mut" style="margin:0">${t('noPacks')}</p>`}
  </div>`;
};

function renderWordRow(w, i) {
  return `<div class="row"><div class="w"><b dir="ltr" lang="sv">${esc(w.sv)}</b> <span style="color:var(--pri)">${'●'.repeat(Math.min(w.box, 5))}</span><br><span class="mut" style="display:block">${MS(w)}</span>${w.ex ? `<i class="mut" style="font-size:13px" dir="ltr">${esc(w.ex)}</i>` : ''}</div><button class="x" style="color:var(--blue)" aria-label="${t('editB')}" onclick="editW(${i})">${ic('edit', 18)}</button><button class="x" aria-label="${t('delete')}" onclick="delWord(${i})">${pdel === i ? t('del') : ic('x', 18)}</button></div>`;
}

function vWords() {
  const studyDir = (STUDY_LANGS[studyLang]?.dir) || 'ltr';
  const topSwitch = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px">
    <button class="btn ${wSub === 'my' ? '' : 'alt'}" onclick="setWSub('my')">${t('subMy', { n: words.length })}</button>
    <button class="btn ${wSub === 'lib' ? '' : 'alt'}" onclick="setWSub('lib')">${t('subLib')}</button>
  </div>`;

  if (wSub === 'lib') return topSwitch + vPacks();

  const f = filter.toLowerCase().trim();
  const indexed = words.map((w, i) => ({ w, i }));
  const groups = getUserGroups();
  if (targetPackId !== 'custom' && !groups.some(g => g.id === targetPackId)) setTargetFolder('custom');

  const folderOptions = [
    `<option value="custom" ${targetPackId === 'custom' ? 'selected' : ''}>${esc(t('customFolder'))}</option>`,
    ...groups.filter(g => g.id !== 'custom').map(g => `<option value="${esc(g.id)}" ${targetPackId === g.id ? 'selected' : ''}>${esc(g.title)}</option>`)
  ].join('');

  let myWordsHtml = '';
  if (f) {
    const matched = indexed.filter(({ w }) => (w.sv + getWordMeaning(w, studyLang) + (w.ar || '') + (w.en || '')).toLowerCase().includes(f)).slice(0, 200);
    myWordsHtml = matched.length ? `<div class="scroll-list">${matched.map(({ w, i }) => renderWordRow(w, i)).join('')}</div>` : `<p class="mut" style="margin:0">${t('none')}</p>`;
  } else {
    if (!groups.length) myWordsHtml = `<p class="mut" style="margin:0">${t('none')}</p>`;
    else {
      myWordsHtml = groups.map(g => {
        const isOpen = Boolean(openMyFolders[g.id]);
        const gWords = indexed.filter(({ w }) => (w.packId || 'custom') === g.id);
        return `<div class="cat-box">
          <div class="cat-head" onclick="openMyFolders['${esc(g.id)}']=!openMyFolders['${esc(g.id)}'];render()">
            <div style="display:flex;align-items:center;gap:8px;flex:1;min-width:0">
              <span style="color:var(--pri)">${ic('folder', 19)}</span>
              <div><b dir="auto">${esc(g.title)}</b><br><span class="mut" style="font-size:12px">${t('wc', { n: g.count })}</span></div>
            </div>
            <div style="display:flex;align-items:center;gap:6px">
              <button class="x" style="font-size:12px" aria-label="${t('delete')}" onclick="event.stopPropagation();delFolder('${esc(g.id)}')">${pdelFolder === g.id ? t('delFolder') : ic('trash', 17)}</button>
              <span style="color:var(--mut);transform:rotate(${isOpen ? 180 : 0}deg);transition:transform .2s">${ic('chev', 20)}</span>
            </div>
          </div>
          ${isOpen ? `<div class="cat-body">${gWords.map(({ w, i }) => renderWordRow(w, i)).join('')}</div>` : ''}
        </div>`;
      }).join('');
    }
  }

  const addSection = showAddForm ? `<div class="card" style="border-color:var(--pri)">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
      <h3 style="margin:0">${t('add')}</h3>
      <button class="x" style="color:var(--mut)" onclick="showAddForm=false;render()">${ic('x', 18)}</button>
    </div>
    ${groups.length > 1 ? `<select id="a-folder" class="fld-sel" aria-label="${t('targetFolder')}" onchange="setTargetFolder(this.value)">${folderOptions}</select>` : ''}
    <input id="a-sv" dir="ltr" lang="sv" placeholder="Svenska" autocomplete="off">
    <input id="a-m" dir="${studyDir}" placeholder="${t('ph')} (${STUDY_LANGS[studyLang]?.label || studyLang})" autocomplete="off" onkeydown="if(event.key==='Enter')addWord()">
    ${exOn ? `<div style="display:flex;gap:8px"><input id="a-ex" dir="ltr" lang="sv" placeholder="${exPhTxt()}" autocomplete="off" style="margin:0 0 10px"><button class="btn alt" style="margin-bottom:10px;padding:8px 14px" onclick="genAdd()" aria-label="${t('gen')}">${ic('spark', 18)}</button></div>` : ''}
    <div style="display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap">
      <label class="btn alt sm" style="cursor:pointer">${ic('image', 16)} ${t('addImg')}<input type="file" accept="image/*" hidden onchange="pickAdd(this)"></label>
      <button class="btn alt sm" onclick="toggleEx()">${exOn ? t('hideEx') : t('addEx')}</button>
      <button class="btn sm" style="padding:8px 20px" onclick="addWord()">${t('addBtn')}</button>
      <img id="a-pv" class="cimg" alt="" style="display:none;max-height:44px;margin:0">
    </div>
  </div>` : `<button class="btn alt" style="width:100%;margin-bottom:12px;border-color:var(--pri);color:var(--brand-ink)" onclick="showAddForm=true;render();setTimeout(()=>document.getElementById('a-sv').focus(),50)">${t('newWordBtn')}</button>`;

  return topSwitch + (edit >= 0 ? vEdit() : '') + addSection + `<div class="card"><input id="sq" placeholder="${t('srch', { n: words.length })}" value="${esc(filter)}" oninput="filter=this.value;render();const e=document.getElementById('sq');e.focus();e.setSelectionRange(e.value.length,e.value.length)">${myWordsHtml}</div>`;
}

function saveCfg(test) {
  cfg.spd = parseFloat(document.getElementById('e-s').value) || 0.9;
  const eOnEl = document.getElementById('e-on');
  if (eOnEl) cfg.evo = eOnEl.checked;
  try { localStorage.setItem('ordna-cfg', JSON.stringify(cfg)); } catch (e) {}
  toast(t('saved'));
  if (test) say(curC().sampleTest);
}

function vSet() {
  const langPickerHtml = `<div class="card"><h3>${t('studyLangTitle')}</h3>
    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:${activeClass ? '12px' : '0'}">
      ${Object.values(STUDY_LANGS).map(l => `
        <button class="btn ${studyLang === l.code ? '' : 'alt'} sm" onclick="setStudyLang('${l.code}')">${esc(l.label)}</button>
      `).join('')}
    </div>
    ${activeClass ? `
      <div style="padding-top:10px;border-top:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;gap:8px">
        <span style="font-size:13px"><b>${esc(activeClass.title)}</b> (${esc(activeClass.code)})</span>
        <button class="btn alt sm" onclick="joinClassByCode('${esc(activeClass.code)}')">${t('syncClassBtn')}</button>
      </div>
    ` : ''}
  </div>`;

  const accInfo = userAuth && userAuth.mode === 'teacher'
    ? `${esc(userAuth.email)} (${esc(userAuth.school || 'Skola')})`
    : activeClass
      ? `${esc(activeClass.title)} · ${esc(activeClass.code)}`
      : t('guestMode');

  return `${langPickerHtml}
  <div class="card"><h3>${t('themeTitle')}</h3>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
      <button class="btn ${theme === 'light' ? '' : 'alt'}" onclick="setTheme('light')">${ic('sun', 17)} ${t('themeLight')}</button>
      <button class="btn ${theme === 'dark' ? '' : 'alt'}" onclick="setTheme('dark')">${ic('moon', 17)} ${t('themeDark')}</button>
    </div>
  </div>
  <div class="card"><h3>${t('accTitle')}</h3><p class="mut" style="margin-top:0">${accInfo}</p><button class="btn alt sm" onclick="logoutAuth()">${t('signOut')}</button></div>
  <div class="card"><h3>${t('elT')}</h3><label style="display:flex;gap:8px;align-items:center;margin-bottom:14px"><input id="e-on" type="checkbox" style="width:auto;margin:0" ${cfg.evo ? 'checked' : ''}> ${t('eOn')}</label><label class="mut" style="display:block;margin-bottom:6px;font-size:14px">${t('spd')}: <b id="e-sl">${cfg.spd}</b></label><input id="e-s" type="range" min="0.7" max="1.2" step="0.05" value="${cfg.spd}" oninput="document.getElementById('e-sl').textContent=this.value" style="padding:0;margin-bottom:14px"><div style="display:flex;gap:8px"><button class="btn" style="flex:1" onclick="saveCfg()">${t('save')}</button><button class="btn alt" onclick="saveCfg(1)">${t('testV')}</button></div></div>
  <div style="display:flex;flex-direction:column;gap:8px">
    <button class="btn alt" style="width:100%" onclick="clearAllAudioCache()">${ic('trash', 16)} ${t('clearCache')}</button>
    <button class="btn alt" style="width:100%;color:var(--red)" onclick="resetProg()">${preset ? t('reset2') : t('reset')}</button>
  </div>`;
}

// =========================================================================
// لوحة تحكم المعلم (B2B): إنشاء الفصول والملفات وإضافة الكلمات ورفع الملفات
// =========================================================================
async function createTeacherClass() {
  const title = (document.getElementById('new-cls-title')?.value || '').trim();
  if (!title) return;
  try {
    const r = await fetch(`${WORKER_URL}/api/teacher/classes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${userAuth.token}`
      },
      body: JSON.stringify({ title })
    });
    const d = await r.json();
    if (!r.ok || !d.ok) return toast(d.error || t('apiErr'));
    userAuth.classes = d.classes;
    try { localStorage.setItem('ordna-auth', JSON.stringify(userAuth)); } catch (e) {}
    selectedTeacherClass = d.class.code;
    selectedTeacherFolder = 'all';
    teacherClassCards = [];
    render();
  } catch (e) {
    toast(t('apiErr'));
  }
}

async function loadTeacherClassCards(code) {
  selectedTeacherClass = code;
  selectedTeacherFolder = 'all';
  loadingTeacherClass = true;
  render();
  try {
    const r = await fetch(`${WORKER_URL}/api/class/${encodeURIComponent(code)}`);
    const d = await r.json();
    teacherClassCards = (d && d.cards) ? d.cards : [];
  } catch (e) {}
  loadingTeacherClass = false;
  render();
}

async function genTeacherSentence() {
  const svEl = document.getElementById('tc-sv');
  const exEl = document.getElementById('tc-ex');
  const sv = (svEl?.value || '').trim();
  if (!sv) return toast(t('needW'));
  toast(t('genning'));
  try {
    const r = await genSentence({ sv });
    if (exEl) exEl.value = r.s;
  } catch (e) {
    toast(t('apiErr'));
  }
}

function createTeacherFolder() {
  const name = (document.getElementById('new-fld-name')?.value || '').trim();
  if (!name) return;
  selectedTeacherFolder = name;
  document.getElementById('new-fld-name').value = '';
  toast(lang === 'ar' ? `تم اختيار الملف: ${name}` : `Mapp vald: ${name}`);
  render();
}

function addTeacherDraftCard() {
  const sv = (document.getElementById('tc-sv')?.value || '').trim();
  const ex = (document.getElementById('tc-ex')?.value || '').trim();
  if (!sv) return toast(t('need'));
  const fld = (selectedTeacherFolder && selectedTeacherFolder !== 'all') ? selectedTeacherFolder : 'Allmänt';
  teacherClassCards.push({
    id: uid(),
    sv,
    ex,
    folder: fld,
    packId: `cls_${selectedTeacherClass}_${fld}`,
    packSv: fld,
    packAr: fld,
    packEn: fld
  });
  document.getElementById('tc-sv').value = '';
  document.getElementById('tc-ex').value = '';
  document.getElementById('tc-sv').focus();
  render();
}

function handleTeacherFileUpload(inp) {
  const file = inp.files && inp.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const text = String(reader.result || '').trim();
    const defaultFld = file.name.replace(/\.[^.]+$/, '') || 'Uppladdad fil';
    const fld = (selectedTeacherFolder && selectedTeacherFolder !== 'all') ? selectedTeacherFolder : defaultFld;
    let added = 0;

    try {
      if (file.name.endsWith('.json')) {
        const arr = JSON.parse(text);
        const items = Array.isArray(arr) ? arr : (arr.items || arr.words || []);
        items.forEach(it => {
          const sv = (it.sv || it.word || it.term || '').trim();
          if (!sv) return;
          teacherClassCards.push({
            id: uid(), sv, ex: (it.ex || '').trim(), folder: fld,
            packId: `cls_${selectedTeacherClass}_${fld}`, packSv: fld, packAr: fld, packEn: fld
          });
          added++;
        });
      } else {
        text.split(/\r?\n/).forEach(line => {
          const clean = line.trim();
          if (!clean) return;
          const parts = clean.split(/[;\t|]/);
          const sv = (parts[0] || '').trim();
          const ex = (parts[1] || '').trim();
          if (!sv) return;
          teacherClassCards.push({
            id: uid(), sv, ex, folder: fld,
            packId: `cls_${selectedTeacherClass}_${fld}`, packSv: fld, packAr: fld, packEn: fld
          });
          added++;
        });
      }
      selectedTeacherFolder = fld;
      toast(lang === 'ar' ? `تمت إضافة ${added} كلمة من الملف` : `${added} ord uppladdade från filen`);
      render();
    } catch (e) {
      toast(t('packErr'));
    }
  };
  reader.readAsText(file);
  inp.value = '';
}

async function saveTeacherClassCards() {
  if (!selectedTeacherClass) return;
  try {
    const r = await fetch(`${WORKER_URL}/api/teacher/classes/${encodeURIComponent(selectedTeacherClass)}/cards`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${userAuth.token}`
      },
      body: JSON.stringify({ cards: teacherClassCards })
    });
    const d = await r.json();
    if (!r.ok || !d.ok) return toast(d.error || t('apiErr'));
    toast(t('cardsSavedShared', { c: selectedTeacherClass }));
  } catch (e) {
    toast(t('apiErr'));
  }
}

function vTeacherDash() {
  const classes = (userAuth && userAuth.classes) || [];
  if (!selectedTeacherClass && classes.length) {
    selectedTeacherClass = classes[0].code;
    loadTeacherClassCards(selectedTeacherClass);
  }

  const folders = Array.from(new Set(teacherClassCards.map(c => c.folder || c.packSv || 'Allmänt')));
  if (selectedTeacherFolder && selectedTeacherFolder !== 'all' && !folders.includes(selectedTeacherFolder)) {
    folders.push(selectedTeacherFolder);
  }
  const visibleCards = selectedTeacherFolder === 'all'
    ? teacherClassCards
    : teacherClassCards.filter(c => (c.folder || c.packSv || 'Allmänt') === selectedTeacherFolder);

  return `<div class="card">
    <h3 style="margin-top:0">${t('teacherDashTitle')}</h3>
    <div style="display:flex;gap:8px;margin-bottom:12px">
      <input id="new-cls-title" placeholder="${t('newClassPh')}" style="margin:0">
      <button class="btn" style="white-space:nowrap" onclick="createTeacherClass()">${t('createClassBtn')}</button>
    </div>

    ${classes.length ? `
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px">
        ${classes.map(c => `
          <button class="btn ${selectedTeacherClass === c.code ? '' : 'alt'} sm" onclick="loadTeacherClassCards('${esc(c.code)}')">
            ${esc(c.title)} · <b>${esc(c.code)}</b>
          </button>
        `).join('')}
      </div>
    ` : ''}

    ${selectedTeacherClass ? `
      <div style="padding:12px;border-radius:14px;background:rgba(59,130,246,0.1);border:1px solid var(--pri);margin-bottom:12px;display:flex;justify-content:space-between;align-items:center">
        <div>
          <span class="mut" style="font-size:12px">Klasskod för elever:</span><br>
          <b style="font-size:22px;letter-spacing:1.5px;color:var(--pri)">${esc(selectedTeacherClass)}</b>
        </div>
        <button class="btn sm" onclick="navigator.clipboard?.writeText('${esc(selectedTeacherClass)}');toast(t('codeCopied',{c:'${esc(selectedTeacherClass)}'}))">
          ${t('copyCodeBtn')}
        </button>
      </div>

      <div style="padding:10px;border-radius:12px;border:1px solid var(--line);margin-bottom:12px">
        <div style="font-size:12.5px;font-weight:700;margin-bottom:6px">${ic('folder', 15)} ${lang === 'ar' ? 'ملفات / قوائم الصف:' : 'Mappar / Ordlistor i klassen:'}</div>
        <div style="display:flex;gap:6px;margin-bottom:8px">
          <input id="new-fld-name" placeholder="${lang === 'ar' ? 'اسم الملف (مثل: الأسبوع 1)' : 'Mappnamn (t.ex. Vecka 1)'}" style="margin:0;padding:8px 10px;font-size:13px">
          <button class="btn alt sm" style="white-space:nowrap" onclick="createTeacherFolder()">+ ${lang === 'ar' ? 'ملف جديد' : 'Ny mapp'}</button>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:5px">
          <button class="btn ${selectedTeacherFolder === 'all' ? '' : 'alt'} sm" style="font-size:12px;padding:5px 9px" onclick="selectedTeacherFolder='all';render()">${t('allFilter')} (${teacherClassCards.length})</button>
          ${folders.map(f => `
            <button class="btn ${selectedTeacherFolder === f ? '' : 'alt'} sm" style="font-size:12px;padding:5px 9px" onclick="selectedTeacherFolder='${esc(f)}';render()">
              ${ic('folder', 12)} ${esc(f)}
            </button>
          `).join('')}
        </div>
      </div>

      <div style="border-top:1px solid var(--line);padding-top:12px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
          <h4 style="margin:0">${t('addCardToClass')}</h4>
          <label class="btn alt sm" style="cursor:pointer;font-size:12px;padding:6px 10px">
            ${ic('dl', 14)} ${lang === 'ar' ? 'رفع ملف (TXT/CSV/JSON)' : 'Ladda upp fil'}
            <input type="file" accept=".txt,.csv,.json" hidden onchange="handleTeacherFileUpload(this)">
          </label>
        </div>
        <p class="mut" style="font-size:12px;margin:0 0 8px">
          ${lang === 'ar' ? 'أضف الكلمات السويدية فقط؛ سيترجمها التطبيق تلقائياً بلغة كل طالب.' : 'Lägg bara till svenska ord – appen översätter automatiskt till varje elevs språk.'}
        </p>

        <input id="tc-sv" dir="ltr" lang="sv" placeholder="Svenskt ord (t.ex. en lägenhet)" onkeydown="if(event.key==='Enter')addTeacherDraftCard()">
        <div style="display:flex;gap:8px;margin-bottom:10px">
          <input id="tc-ex" dir="ltr" lang="sv" placeholder="${exPhTxt()}" style="margin:0" onkeydown="if(event.key==='Enter')addTeacherDraftCard()">
          <button class="btn alt" style="padding:8px 14px;white-space:nowrap" onclick="genTeacherSentence()" title="${t('gen')}">${ic('spark', 18)}</button>
        </div>
        <button class="btn alt" style="width:100%;margin-bottom:12px" onclick="addTeacherDraftCard()">+ ${t('addBtn')}</button>

        <div class="scroll-list" style="max-height:240px;margin-bottom:12px">
          ${loadingTeacherClass ? '<p class="mut">...</p>' : visibleCards.map((c) => {
            const realIdx = teacherClassCards.indexOf(c);
            return `
            <div class="row">
              <div class="w">
                <b dir="ltr">${esc(c.sv)}</b> <span class="badge" style="font-size:10px">${esc(c.folder || c.packSv || 'Allmänt')}</span>
                ${c.ex ? `<br><small class="mut" dir="ltr">${esc(c.ex)}</small>` : ''}
              </div>
              <button class="x" onclick="teacherClassCards.splice(${realIdx},1);render()">${ic('x', 17)}</button>
            </div>`;
          }).join('')}
        </div>

        <button class="btn" style="width:100%" onclick="saveTeacherClassCards()">${t('saveClassCardsBtn')} (${teacherClassCards.length})</button>
      </div>
    ` : ''}
  </div>`;
}

// =========================================================================
// شاشة البداية (طالب برمز فصل / معلم / دراسة ذاتية)
// =========================================================================
function vWelcome() {
  const logoSvg = '<img class="logo-hero" alt="Ordkort" src="data:image/png;base64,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">';
  const langBtns = Object.values(STUDY_LANGS).map(l => `
    <button type="button" class="btn ${studyLang === l.code ? '' : 'alt'} sm" style="padding:6px 10px;font-size:12px" onclick="setStudyLang('${l.code}')">
      ${esc(l.label)}
    </button>
  `).join('');

  return `<div class="onboard-wrap">
    <div class="card center" style="width:100%">
      ${logoSvg}
      <h2 style="font-size:25px;color:var(--brand-ink);margin-bottom:4px">Ordkort <span style="color:var(--pri)">Skola</span></h2>
      <p class="mut" style="margin-top:0;margin-bottom:14px;font-size:13.5px">${t('authSub')}</p>

      <div style="text-align:start;margin-bottom:14px;padding:10px;border-radius:12px;background:rgba(59,130,246,0.08);border:1px solid var(--line)">
        <div style="font-size:12px;font-weight:700;color:var(--pri);margin-bottom:6px">${t('studyLangTitle')}:</div>
        <div style="display:flex;flex-wrap:wrap;gap:6px">${langBtns}</div>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px">
        <button type="button" class="btn ${welcomeRoleTab === 'student' ? '' : 'alt'}" onclick="welcomeRoleTab='student';render()">${t('studentCardTitle').split('·')[0]}</button>
        <button type="button" class="btn ${welcomeRoleTab === 'teacher' ? '' : 'alt'}" onclick="welcomeRoleTab='teacher';render()">${t('teacherCardTitle').split('·')[0]}</button>
      </div>

      ${welcomeRoleTab === 'student' ? `
        <div style="text-align:start">
          <h3 style="margin:0 0 4px;font-size:16px">${t('studentCardTitle')}</h3>
          <p class="mut" style="margin:0 0 10px;font-size:12.5px">${t('studentCardDesc')}</p>
          <input id="join-code" dir="ltr" style="text-transform:uppercase;font-weight:800;letter-spacing:1px;text-align:center" placeholder="${t('classCodePh')}" onkeydown="if(event.key==='Enter')joinAsStudent()">
          <button class="btn" style="width:100%;margin-bottom:10px;padding:14px" onclick="joinAsStudent()">${t('joinClassBtn')}</button>
          <button class="btn alt" style="width:100%;padding:12px" onclick="skipAuth()">${t('skipBtn')}</button>
        </div>
      ` : `
        <div style="text-align:start">
          <h3 style="margin:0 0 4px;font-size:16px">${t('teacherCardTitle')}</h3>
          <p class="mut" style="margin:0 0 10px;font-size:12.5px">${t('teacherCardDesc')}</p>
          <input id="auth-em" type="email" dir="ltr" placeholder="${t('emailPh')}" autocomplete="email">
          <input id="auth-pw" type="password" dir="ltr" placeholder="${t('passPh')}" autocomplete="current-password">
          <input id="auth-sch" dir="auto" placeholder="${t('schoolPh')}" onkeydown="if(event.key==='Enter')loginAsTeacher()">
          <button class="btn" style="width:100%;padding:14px" onclick="loginAsTeacher()">${t('loginBtn')}</button>
        </div>
      `}
    </div>
  </div>`;
}