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
  flag:'<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>',
  globe:'<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>'
};
const ic = (n, z = 20) => `<svg class="ic" width="${z}" height="${z}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;

let scopeModalOpen = false;
let scopeSearch = '';
let roundModalOpen = false;
let langModalOpen = false;
window._justSwiped = false;

let sessionKnownIds = [];
let sessionUnknownIds = [];
let openSwipeDrawer = null;

function selectAppLanguage(code) {
  langModalOpen = false;
  setLang(code);
}

function langModalHtml() {
  if (!langModalOpen) return '';
  const activeLang = studyLang || lang || 'en';
  const langs = Object.values(STUDY_LANGS);

  return `
    <div onclick="langModalOpen=false;render()" style="position:fixed;inset:0;background:rgba(0,0,0,0.6);z-index:999;display:flex;align-items:center;justify-content:center;padding:16px;backdrop-filter:blur(3px);">
      <div onclick="event.stopPropagation()" style="background:var(--card, #1e293b);color:var(--ink, #fff);width:100%;max-width:340px;border-radius:20px;padding:14px 16px;max-height:78vh;display:flex;flex-direction:column;box-shadow:0 18px 40px rgba(0,0,0,0.45);border:1.5px solid var(--line, rgba(255,255,255,0.12));">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-shrink:0;">
          <h3 style="margin:0;font-size:15.5px;font-weight:800;color:var(--brand-ink, var(--ink));">${t('studyLangTitle')}</h3>
          <button type="button" class="x" style="color:var(--mut);padding:4px" onclick="langModalOpen=false;render()">${ic('x', 18)}</button>
        </div>

        <div style="overflow-y:auto;flex:1;display:flex;flex-direction:column;gap:6px;">
          ${langs.map(l => {
            const active = activeLang === l.code;
            return `
              <div onclick="selectAppLanguage('${l.code}')" style="display:flex;align-items:center;justify-content:space-between;padding:9px 12px;border-radius:12px;cursor:pointer;border:1.5px solid ${active ? 'var(--pri, #3B82F6)' : 'var(--line, rgba(148,163,184,0.2))'};background:${active ? 'rgba(59,130,246,0.14)' : 'transparent'};transition:all .15s;">
                <div style="display:flex;align-items:center;gap:9px;min-width:0;flex:1;">
                  <div style="width:18px;height:18px;border-radius:50%;border:2px solid ${active ? 'var(--pri, #3B82F6)' : 'var(--mut, #94a3b8)'};display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                    ${active ? '<div style="width:9px;height:9px;border-radius:50%;background:var(--pri, #3B82F6);"></div>' : ''}
                  </div>
                  <span dir="auto" style="font-weight:700;font-size:13.5px;color:${active ? 'var(--pri, #3B82F6)' : 'var(--ink)'};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(l.label)}</span>
                </div>
                <span style="display:inline-flex;align-items:center;justify-content:center;padding:2px 7px;border-radius:6px;font-size:10.5px;font-weight:800;background:${active ? 'var(--pri, #3B82F6)' : 'var(--surf)'};color:${active ? '#fff' : 'var(--mut)'};border:1px solid ${active ? 'var(--pri, #3B82F6)' : 'var(--line)'};flex-shrink:0;">${esc(l.short)}</span>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </div>
  `;
}

function bindSafeActionDelegation() {
  if (typeof document === 'undefined' || document._safeDelegationBound) return;
  document._safeDelegationBound = true;

  document.addEventListener('click', e => {
    const el = e.target.closest('[data-act]');
    if (!el) return;
    const act = el.dataset.act;

    if (act === 'move-review') {
      e.stopPropagation();
      openSwipeDrawer = null;
      moveToReview(el.dataset.id || '');
    } else if (act === 'toggle-lib-course') {
      const cid = el.dataset.id || '';
      openLibCourse = (openLibCourse === cid) ? null : cid;
      render();
    } else if (act === 'add-topic') {
      e.stopPropagation();
      addTopic(el.dataset.cid || '', el.dataset.tid || '');
    } else if (act === 'toggle-my-folder') {
      const fid = el.dataset.id || '';
      openMyFolders[fid] = !openMyFolders[fid];
      render();
    } else if (act === 'del-folder') {
      e.stopPropagation();
      delFolder(el.dataset.id || '');
    }
  });
}

function toggleSwipeDrawer(which) {
  openSwipeDrawer = (openSwipeDrawer === which) ? null : which;
  render();
}

function getSelectedScopes() {
  if (Array.isArray(studyScope)) return studyScope;
  if (!studyScope || studyScope === 'all') return [];
  return [studyScope];
}

function toggleScopeItem(id) {
  const listEl = document.getElementById('scope-list-scroll');
  const prevScroll = listEl ? listEl.scrollTop : 0;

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
    studyScope = 'all';
  } else {
    studyScope = sel;
  }
  saveScope();
  if (typeof startStudy === 'function') startStudy();
  if (typeof startChoice === 'function') startChoice();
  if (typeof startType === 'function') startType();
  render();

  const newListEl = document.getElementById('scope-list-scroll');
  if (newListEl) newListEl.scrollTop = prevScroll;
}

function applyMultiScope(nextScope) {
  studyScope = nextScope;
  saveScope();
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
    const grpWord = lang === 'ar' ? 'مجموعات' : (lang === 'fa' ? 'مجموعه' : (lang === 'sv' ? 'grupper' : 'groups'));
    labelText = `${activeGroups.length} ${grpWord} (${totalCount})`;
  }

  const q = scopeSearch.toLowerCase().trim();
  const filteredGroups = q ? groups.filter(g => g.title.toLowerCase().includes(q)) : groups;

  const modalTitle = lang === 'ar' ? 'اختر المجموعات' : (lang === 'fa' ? 'انتخاب مجموعه‌ها' : (lang === 'sv' ? 'Välj ordlistor' : 'Select groups'));
  const searchPh = lang === 'ar' ? 'ابحث عن مجموعة...' : (lang === 'fa' ? 'جستجوی مجموعه...' : (lang === 'sv' ? 'Sök ordlista...' : 'Search groups...'));
  const applyTxt = lang === 'ar' ? `تطبيق (${totalCount})` : (lang === 'fa' ? `اعمال (${totalCount})` : (lang === 'sv' ? `Tillämpa (${totalCount})` : `Apply (${totalCount})`));

  const modalHtml = (hasMultipleGroups && scopeModalOpen) ? `
    <div onclick="scopeModalOpen=false;scopeSearch='';render()" style="position:fixed;inset:0;background:rgba(0,0,0,0.6);z-index:999;display:flex;align-items:center;justify-content:center;padding:16px;backdrop-filter:blur(3px);">
      <div onclick="event.stopPropagation()" style="background:var(--card, #1e293b);color:var(--ink, #fff);width:100%;max-width:340px;border-radius:20px;padding:14px 16px;max-height:76vh;display:flex;flex-direction:column;box-shadow:0 18px 40px rgba(0,0,0,0.45);border:1.5px solid var(--line, rgba(255,255,255,0.12));">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-shrink:0;">
          <h3 style="margin:0;font-size:15.5px;font-weight:800;color:var(--brand-ink, var(--ink));">${modalTitle}</h3>
          <button type="button" class="x" style="color:var(--mut);padding:4px" onclick="scopeModalOpen=false;scopeSearch='';render()">${ic('x', 18)}</button>
        </div>

        ${groups.length > 4 ? `
          <input id="scope-sq" placeholder="${searchPh}" value="${esc(scopeSearch)}"
            oninput="scopeSearch=this.value;render();const el=document.getElementById('scope-sq');if(el){el.focus();el.setSelectionRange(el.value.length,el.value.length);}"
            style="margin-bottom:8px;padding:8px 11px;font-size:13px;flex-shrink:0;">
        ` : ''}

        <div style="display:flex;gap:6px;margin-bottom:8px;flex-shrink:0;">
          <button type="button" class="btn ${isAll ? '' : 'alt'} sm" style="flex:1;padding:7px;font-size:12.5px;" onclick="applyMultiScope('all')">
            ${t('allFilter')} (${words.length})
          </button>
        </div>

        <div id="scope-list-scroll" style="overflow-y:auto;flex:1;display:flex;flex-direction:column;gap:6px;padding-bottom:2px;">
          ${filteredGroups.map(g => {
            const checked = !isAll && sel.includes(g.id);
            const safeGid = esc(g.id).replace(/'/g, "\\'");
            return `
              <div onclick="event.stopPropagation();toggleScopeItem('${safeGid}')" style="display:flex;align-items:center;justify-content:space-between;padding:9px 11px;border-radius:12px;cursor:pointer;border:1.5px solid ${checked ? 'var(--pri, #3B82F6)' : 'var(--line, rgba(148,163,184,0.2))'};background:${checked ? 'rgba(59,130,246,0.14)' : 'transparent'};transition:all .15s;">
                <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
                  <div style="width:18px;height:18px;border-radius:5px;border:2px solid ${checked ? 'var(--pri, #3B82F6)' : 'var(--mut, #94a3b8)'};background:${checked ? 'var(--pri, #3B82F6)' : 'transparent'};display:flex;align-items:center;justify-content:center;flex-shrink:0;color:#fff;font-size:11px;">
                    ${checked ? '✓' : ''}
                  </div>
                  <span dir="auto" style="font-weight:700;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(g.title)}</span>
                </div>
                <span class="badge" style="margin-inline-start:6px;flex-shrink:0;font-size:11px;padding:2px 7px;">${g.count}</span>
              </div>
            `;
          }).join('')}
        </div>

        <button type="button" class="btn" style="width:100%;margin-top:10px;padding:10px;font-size:13.5px;flex-shrink:0;" onclick="scopeModalOpen=false;scopeSearch='';render()">
          ${applyTxt}
        </button>
      </div>
    </div>
  ` : '';

  const curSize = typeof roundSize !== 'undefined' ? roundSize : 25;
  const roundOptions = [
    {
      val: 15,
      label: lang === 'ar' ? '15 كرت' : (lang === 'fa' ? '۱۵ کارت' : (lang === 'sv' ? '15 kort' : '15 cards')),
      sub: lang === 'ar' ? 'جولة سريعة ومكثفة' : (lang === 'fa' ? 'دور سریع و فشرده' : (lang === 'sv' ? 'Snabb och intensiv omgång' : 'Quick focused round'))
    },
    {
      val: 25,
      label: lang === 'ar' ? '25 كرت' : (lang === 'fa' ? '۲۵ کارت' : (lang === 'sv' ? '25 kort' : '25 cards')),
      sub: lang === 'ar' ? 'العدد الافتراضي المتوازن' : (lang === 'fa' ? 'تعداد پیش‌فرض متعادل' : (lang === 'sv' ? 'Balanserad standardomgång' : 'Balanced default round'))
    },
    {
      val: 40,
      label: lang === 'ar' ? '40 كرت' : (lang === 'fa' ? '۴۰ کارت' : (lang === 'sv' ? '40 kort' : '40 cards')),
      sub: lang === 'ar' ? 'جولة طويلة للمراجعة الشاملة' : (lang === 'fa' ? 'دور طولانی برای مرور کامل' : (lang === 'sv' ? 'Längre repetitionspass' : 'Extended study session'))
    },
    {
      val: 0,
      label: lang === 'ar' ? 'الكل' : (lang === 'fa' ? 'همه کارت‌ها' : (lang === 'sv' ? 'Alla kort' : 'All cards')),
      sub: lang === 'ar' ? 'جميع الكروت المتاحة دفعة واحدة' : (lang === 'fa' ? 'همه کارت‌های موجود یکجا' : (lang === 'sv' ? 'Alla tillgängliga kort på en gång' : 'All available cards at once'))
    }
  ];

  const currentRoundLabel = curSize === 0
    ? (lang === 'ar' ? 'الكل' : (lang === 'fa' ? 'همه' : (lang === 'sv' ? 'Alla' : 'All')))
    : `${curSize} ${lang === 'ar' ? 'كرت' : (lang === 'fa' ? 'کارت' : (lang === 'sv' ? 'kort' : 'cards'))}`;

  const roundModalTitle = lang === 'ar' ? 'عدد كروت الجولة' : (lang === 'fa' ? 'تعداد کارت در هر دور' : (lang === 'sv' ? 'Antal kort per omgång' : 'Cards per round'));

  const roundModalHtml = (withRoundSelector && roundModalOpen) ? `
    <div onclick="roundModalOpen=false;render()" style="position:fixed;inset:0;background:rgba(0,0,0,0.6);z-index:999;display:flex;align-items:center;justify-content:center;padding:16px;backdrop-filter:blur(3px);">
      <div onclick="event.stopPropagation()" style="background:var(--card, #1e293b);color:var(--ink, #fff);width:100%;max-width:340px;border-radius:20px;padding:14px 16px;display:flex;flex-direction:column;box-shadow:0 18px 40px rgba(0,0,0,0.45);border:1.5px solid var(--line, rgba(255,255,255,0.12));">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <h3 style="margin:0;font-size:15.5px;font-weight:800;color:var(--brand-ink, var(--ink));">${roundModalTitle}</h3>
          <button type="button" class="x" style="color:var(--mut);padding:4px" onclick="roundModalOpen=false;render()">${ic('x', 18)}</button>
        </div>

        <div style="display:flex;flex-direction:column;gap:6px;">
          ${roundOptions.map(opt => {
            const active = curSize === opt.val;
            return `
              <div onclick="selectRoundOption(${opt.val})" style="display:flex;align-items:center;justify-content:space-between;padding:9px 12px;border-radius:12px;cursor:pointer;border:1.5px solid ${active ? 'var(--pri, #3B82F6)' : 'var(--line, rgba(148,163,184,0.2))'};background:${active ? 'rgba(59,130,246,0.14)' : 'transparent'};transition:all .15s;">
                <div style="display:flex;align-items:center;gap:9px;min-width:0;flex:1;">
                  <div style="width:18px;height:18px;border-radius:50%;border:2px solid ${active ? 'var(--pri, #3B82F6)' : 'var(--mut, #94a3b8)'};display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                    ${active ? '<div style="width:9px;height:9px;border-radius:50%;background:var(--pri, #3B82F6);"></div>' : ''}
                  </div>
                  <div>
                    <div style="font-weight:800;font-size:13.5px;color:${active ? 'var(--pri, #3B82F6)' : 'var(--ink)'};">${opt.label}</div>
                    <div class="mut" style="font-size:11px;margin-top:1px;">${opt.sub}</div>
                  </div>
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
    <div id="study-top-bar" style="display:flex;align-items:center;gap:7px;margin:0 0 8px;flex-shrink:0;">
      ${groupBtnHtml}
      ${roundBtnHtml}
    </div>
    ${modalHtml}
    ${roundModalHtml}
  `;
}

function swipeDrawerHtml(pool, knownLabel, unknownLabel) {
  if (!openSwipeDrawer) return '';
  const targetIds = openSwipeDrawer === 'known' ? sessionKnownIds : sessionUnknownIds;
  const heading = openSwipeDrawer === 'known'
    ? `${knownLabel} (${sessionKnownIds.length})`
    : `${unknownLabel} (${sessionUnknownIds.length})`;
  const accent = openSwipeDrawer === 'known' ? '#34d399' : '#fb7185';
  const list = targetIds
    .map(id => pool.find(w => w.id === id) || words.find(w => w.id === id))
    .filter(Boolean);

  return `
    <div onclick="openSwipeDrawer=null;render()" style="position:fixed;inset:0;background:rgba(0,0,0,0.6);z-index:999;display:flex;align-items:center;justify-content:center;padding:16px;backdrop-filter:blur(3px);">
      <div onclick="event.stopPropagation()" style="background:var(--card, #1e293b);color:var(--ink, #fff);width:100%;max-width:340px;border-radius:20px;padding:14px 16px;max-height:72vh;display:flex;flex-direction:column;box-shadow:0 18px 40px rgba(0,0,0,0.45);border:1.5px solid ${accent};">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-shrink:0;">
          <h3 style="margin:0;font-size:15.5px;font-weight:800;color:${accent};">${esc(heading)}</h3>
          <button type="button" class="x" style="color:var(--mut);padding:4px" onclick="openSwipeDrawer=null;render()">${ic('x', 18)}</button>
        </div>
        <div class="scroll-list" style="overflow-y:auto;flex:1;">
          ${list.length ? list.map(w => `
            <div class="stat-row" data-act="move-review" data-id="${esc(safeId(w.id))}">
              <div style="flex:1;min-width:0">
                <b dir="ltr" lang="sv" style="color:var(--ink)">${esc(w.sv)}</b><br>
                <small class="mut" style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${MS(w)}</small>
              </div>
              <span class="badge" style="color:${accent};border-color:${accent}">${openSwipeDrawer === 'known' ? '↑' : '↓'}</span>
            </div>
          `).join('') : `<p class="mut" style="margin:12px 0;text-align:center">${t('none')}</p>`}
        </div>
      </div>
    </div>
  `;
}

function handleCardTap(ev) {
  if (window._justSwiped) {
    window._justSwiped = false;
    return;
  }
  if (ev && ev.target && ev.target.closest('button')) return;
  S.flipped = !S.flipped;
  render();
}

function centerStudyStage() {
  const vp = document.getElementById('swipe-viewport');
  if (!vp) return;
  const vpTop = vp.getBoundingClientRect().top;
  const navEl = document.querySelector('nav');
  const bottomEdge = navEl ? navEl.getBoundingClientRect().top : window.innerHeight;
  const exactSpace = Math.max(240, Math.floor(bottomEdge - vpTop - 6));
  vp.style.height = exactSpace + 'px';
  vp.style.minHeight = exactSpace + 'px';
  vp.style.overflow = 'hidden';
}

function vStudy() {
  const pool = scopedWords();
  let h = scopeBarHtml(pool.length > 0);
  if (!pool.length) return h + `<div class="card center"><h2>${t('noW')}</h2><p class="mut">${t('noWd')}</p><button class="btn" onclick="wSub='lib';setTab('words')">${t('addW')}</button></div>`;

  const activeLang = studyLang || lang || 'en';
  const swipeKnowLabel = {
    ar: 'أعرفها', sv: 'Kan den', en: 'I know it',
    uk: 'Знаю', ti: 'እፈልጦ እየ', so: 'Waan aqaanaa', fa: 'بلدم'
  }[activeLang] || 'I know it';

  const swipeDontKnowLabel = {
    ar: 'لم أعرفها', sv: 'Kan inte', en: "Didn't know",
    uk: 'Не знаю', ti: 'ኣይፈልጦን', so: 'Ma aqaano', fa: 'نمی‌دانم'
  }[activeLang] || "Didn't know";

  if (!S.cur) {
    return h + `
      <div style="display:flex;justify-content:center;gap:10px;margin-top:10px;margin-bottom:14px;">
        <button type="button" class="swipe-zone swipe-zone-up" onclick="toggleSwipeDrawer('known')">
          <span>↑</span><span>${esc(swipeKnowLabel)} (${sessionKnownIds.length})</span><span style="font-size:11px">▾</span>
        </button>
        <button type="button" class="swipe-zone swipe-zone-down" onclick="toggleSwipeDrawer('unknown')">
          <span>↓</span><span>${esc(swipeDontKnowLabel)} (${sessionUnknownIds.length})</span><span style="font-size:11px">▾</span>
        </button>
      </div>
      <div class="card center" style="padding:26px 18px;">
        <h2 style="margin:0 0 8px;font-size:20px;">${t('done')}</h2>
        <p class="mut" style="margin:0 0 18px;font-size:14px;">${t('doneD')}</p>
        <button class="btn" style="min-width:180px;padding:13px 22px;" onclick="startStudy();render()">${t('round')}</button>
      </div>
      ${swipeDrawerHtml(pool, swipeKnowLabel, swipeDontKnowLabel)}
    `;
  }

  const w = S.cur;
  const meaningTxt = getWordMeaning(w, activeLang);
  const exTrTxt = trOf(w);
  const studyDir = (STUDY_LANGS[activeLang]?.dir) || 'ltr';

  if (S.flipped && (!meaningTxt || (w.ex && !exTrTxt))) {
    if (typeof autoTranslateCardForStudent === 'function') autoTranslateCardForStudent(w, false);
  }

  let mediaHtml = '';
  const cleanImgUrl = safeUrl(w.imgUrl);
  if (cleanImgUrl) mediaHtml = `<img class="cimg" src="${esc(cleanImgUrl)}" alt="${esc(w.sv)}" style="max-height:85px" onerror="this.style.display='none'">`;
  else if (w.img) mediaHtml = `<img id="cimg" class="cimg" alt="" style="display:none;max-height:85px">`;

  const showGenEx = !w.ex;
  const showGenInfo = !hasAllInfo(w);
  const curInfo = infoOf(w);

  const tapHintLabel = {
    ar: 'اضغط لرؤية المعنى',
    sv: 'Tryck för att se betydelsen',
    en: 'Tap to see the meaning',
    uk: 'Натисніть, щоб побачити переклад',
    ti: 'ትርጉም ንምርኣይ ጠውቕ',
    so: 'Taabo si aad u aragto macnaha',
    fa: 'برای دیدن معنی ضربه بزنید'
  }[activeLang] || t('tap');

  h += `
  <style>
    body.study-lock {
      overflow: hidden;
      height: 100dvh;
    }
    body.study-lock main {
      padding-bottom: 68px !important;
      overflow: hidden;
    }
    #swipe-viewport {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      width: 100%;
      padding: 2px 0;
      box-sizing: border-box;
    }
    .swipe-stage {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      width: 100%;
      gap: 8px;
      user-select: none;
    }
    .swipe-zone {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
      padding: 6px 16px;
      border-radius: 999px;
      font-size: 12.5px;
      font-weight: 800;
      font-family: inherit;
      flex-shrink: 0;
      transition: transform .18s ease, box-shadow .18s ease, background .18s ease;
      cursor: pointer;
    }
    .swipe-zone-up {
      background: rgba(16, 185, 129, 0.14);
      border: 1.5px solid rgba(16, 185, 129, 0.45);
      color: #34d399;
    }
    .swipe-zone-up.active {
      transform: scale(1.08);
      background: rgba(16, 185, 129, 0.32);
      box-shadow: 0 0 20px rgba(16, 185, 129, 0.45);
    }
    .swipe-zone-down {
      background: rgba(244, 63, 94, 0.14);
      border: 1.5px solid rgba(244, 63, 94, 0.45);
      color: #fb7185;
    }
    .swipe-zone-down.active {
      transform: scale(1.08);
      background: rgba(244, 63, 94, 0.32);
      box-shadow: 0 0 20px rgba(244, 63, 94, 0.45);
    }
    .swipe-card-stack {
      position: relative;
      width: 100%;
    }
    .swipe-card-stack::before,
    .swipe-card-stack::after {
      content: "";
      position: absolute;
      inset: 3px;
      border-radius: 20px;
      background: var(--card);
      border: 1px solid rgba(96, 165, 250, 0.16);
      z-index: 0;
      pointer-events: none;
    }
    .swipe-card-stack::before {
      transform: rotate(-1.6deg) translateY(3px);
      opacity: 0.55;
    }
    .swipe-card-stack::after {
      transform: rotate(1.3deg) translateY(-2px);
      opacity: 0.35;
    }
    #swipe-card {
      position: relative;
      z-index: 2;
      margin-bottom: 0 !important;
      touch-action: pan-x;
      will-change: transform, opacity;
      min-height: 175px;
      max-height: 54vh;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: center;
      padding: 10px 14px !important;
      transition: transform .26s cubic-bezier(.22,.61,.36,1), opacity .22s ease, border-color .18s ease, box-shadow .18s ease;
      cursor: pointer;
    }
    #swipe-card.is-flipped {
      min-height: 200px;
      padding: 11px 14px 10px !important;
    }
    .card-body-center {
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 3px;
      margin: auto 0;
    }
    #swipe-card.dragging {
      transition: none;
      cursor: grabbing;
    }
    #swipe-card.glow-up {
      border-color: #10b981 !important;
      box-shadow: 0 -10px 28px rgba(16, 185, 129, 0.35);
    }
    #swipe-card.glow-down {
      border-color: #f43f5e !important;
      box-shadow: 0 10px 28px rgba(244, 63, 94, 0.35);
    }
  </style>

  <div id="swipe-viewport">
    <div class="swipe-stage">
      <button type="button" id="zone-know" class="swipe-zone swipe-zone-up" onclick="toggleSwipeDrawer('known')">
        <span>↑</span>
        <span>${esc(swipeKnowLabel)} (<b id="cnt-know">${sessionKnownIds.length}</b>)</span>
        <span style="font-size:11px;opacity:0.85">▾</span>
      </button>

      <div class="swipe-card-stack">
        <div id="swipe-card" class="card flash ${S.flipped ? 'is-flipped' : ''}" onclick="handleCardTap(event)">
          <div style="font-size:11px;opacity:0.4;line-height:1;margin-bottom:2px;">↑</div>

          <div class="card-body-center">
            <div class="sv-row" style="margin-bottom:2px">
              <div class="sv" dir="ltr" lang="sv">${esc(w.sv)}</div>
              <button type="button" class="spk" aria-label="${t('pron')}" onclick="event.stopPropagation();say(S.cur.sv,S.cur.audioUrl)">${ic('vol', 18)}</button>
            </div>
            ${S.flipped ? `
              ${mediaHtml}
              ${meaningTxt
                ? `<div class="m1" style="margin-top:2px;font-size:18.5px" dir="${studyDir}">${esc(meaningTxt)}</div>`
                : `<div class="mut" style="margin-top:4px;font-size:13px">${ic('spark', 13)} ${t('genning')}</div>`
              }
              ${w.ex ? `<div class="exs" style="margin-top:6px;padding:6px 10px;width:100%">
                <div dir="ltr" lang="sv" style="display:flex;align-items:center;justify-content:space-between;gap:8px">
                  <b style="font-size:13.5px">${esc(w.ex)}</b>
                  <button type="button" class="spk sm" aria-label="${t('pron')}" onclick="event.stopPropagation();say(S.cur.ex,S.cur.exAudioUrl)">${ic('vol', 14)}</button>
                </div>
                ${exTrTxt
                  ? `<div class="m2" style="margin-top:3px;font-size:13px" dir="${studyDir}">${esc(exTrTxt)}</div>`
                  : `<div class="mut" style="margin-top:3px;font-size:12px" dir="${studyDir}">${ic('spark', 12)} ${t('genning')}</div>`
                }
              </div>` : ''}
              ${curInfo ? `<div class="info-box" style="margin-top:6px;padding:6px 10px;width:100%;font-size:12.5px;line-height:1.4" dir="${studyDir}"><span class="info-lbl">${ic('bulb', 12)} ${t('infoTitle')}</span>${esc(curInfo)}</div>` : ''}
              <div class="acts" style="display:flex;flex-wrap:wrap;justify-content:center;gap:5px;margin-top:7px;width:100%" onclick="event.stopPropagation()">
                ${showGenEx ? `<button type="button" class="btn alt sm" style="padding:4px 8px;font-size:11px;white-space:nowrap" onclick="event.stopPropagation();genCard()">${ic('spark', 12)} ${t('gen')}</button>` : ''}
                ${showGenInfo ? `<button type="button" class="btn alt sm" style="padding:4px 8px;font-size:11px;white-space:nowrap" onclick="event.stopPropagation();genCardInfo()">${ic('bulb', 12)} ${t('genInfo')}</button>` : ''}
                <button type="button" class="btn alt sm" style="padding:4px 8px;font-size:11px;white-space:nowrap" aria-label="${t('editB')}" onclick="event.stopPropagation();editCard()">${ic('edit', 12)} ${t('editB')}</button>
                <button type="button" class="btn alt sm" style="padding:4px 8px;font-size:11px;white-space:nowrap;color:var(--mut)" onclick="event.stopPropagation();reportBadAudio(S.cur)">${ic('flag', 12)} ${t('reportAudio')}</button>
              </div>
            ` : `<p class="mut" style="margin-top:10px;font-size:13px;font-weight:600">${esc(tapHintLabel)}</p>`}
          </div>

          <div style="font-size:11px;opacity:0.4;line-height:1;margin-top:2px;">↓</div>
        </div>
      </div>

      <p class="mut center" style="font-size:11.5px;margin:0">${t('left', { n: S.queue.length + 1 })}</p>

      <button type="button" id="zone-dontknow" class="swipe-zone swipe-zone-down" onclick="toggleSwipeDrawer('unknown')">
        <span>↓</span>
        <span>${esc(swipeDontKnowLabel)} (<b id="cnt-dontknow">${sessionUnknownIds.length}</b>)</span>
        <span style="font-size:11px;opacity:0.85">▾</span>
      </button>
    </div>
  </div>
  ${swipeDrawerHtml(pool, swipeKnowLabel, swipeDontKnowLabel)}`;

  requestAnimationFrame(centerStudyStage);
  return h;
}

if (typeof window !== 'undefined' && !window._studyCenterResizeBound) {
  window._studyCenterResizeBound = true;
  window.addEventListener('resize', centerStudyStage);
}

function recordSwipeOutcome(direction) {
  if (!S || !S.cur || !S.cur.id) return;
  const id = S.cur.id;
  sessionKnownIds = sessionKnownIds.filter(x => x !== id);
  sessionUnknownIds = sessionUnknownIds.filter(x => x !== id);

  if (direction === 'up') {
    sessionKnownIds.unshift(id);
  } else {
    sessionUnknownIds.unshift(id);
  }

  const knowEl = document.getElementById('cnt-know');
  const dontKnowEl = document.getElementById('cnt-dontknow');
  if (knowEl) knowEl.textContent = String(sessionKnownIds.length);
  if (dontKnowEl) dontKnowEl.textContent = String(sessionUnknownIds.length);
}

function triggerSwipeAction(direction) {
  const card = document.getElementById('swipe-card');
  const rating = direction === 'up' ? 2 : 0;

  recordSwipeOutcome(direction);

  if (!card) {
    if (typeof rate === 'function') rate(rating);
    return;
  }
  card.classList.remove('dragging');
  if (direction === 'up') {
    card.style.transform = 'translateY(-135%) rotate(-4deg) scale(0.92)';
    card.style.opacity = '0';
  } else {
    card.style.transform = 'translateY(135%) rotate(4deg) scale(0.92)';
    card.style.opacity = '0';
  }
  setTimeout(() => {
    if (typeof rate === 'function') rate(rating);
  }, 210);
}

function bindVerticalSwipeCard() {
  if (typeof document !== 'undefined' && document.body) {
    document.body.classList.toggle('study-lock', Boolean(userAuth && tab === 'study' && S && S.cur));
  }
  centerStudyStage();
  const card = document.getElementById('swipe-card');
  const zoneUp = document.getElementById('zone-know');
  const zoneDown = document.getElementById('zone-dontknow');
  if (!card || card._swipeBound) return;
  card._swipeBound = true;

  let startY = 0;
  let startX = 0;
  let dy = 0;
  let dragging = false;
  let moved = false;
  const THRESHOLD = 75;

  function onStart(clientX, clientY) {
    startX = clientX;
    startY = clientY;
    dy = 0;
    dragging = true;
    moved = false;
    window._justSwiped = false;
    card.classList.add('dragging');
  }

  function onMove(clientX, clientY) {
    if (!dragging) return;
    dy = clientY - startY;
    const dx = clientX - startX;
    if (Math.abs(dy) > 10 || Math.abs(dx) > 10) {
      moved = true;
      window._justSwiped = true;
    }
    if (!moved) return;

    const tilt = Math.max(-6, Math.min(6, dy * 0.03));
    const scale = 1 - Math.min(0.06, Math.abs(dy) / 1800);
    card.style.transform = `translateY(${dy}px) rotate(${tilt}deg) scale(${scale})`;

    if (dy < -22) {
      card.classList.add('glow-up');
      card.classList.remove('glow-down');
      if (zoneUp) zoneUp.classList.toggle('active', dy < -THRESHOLD);
      if (zoneDown) zoneDown.classList.remove('active');
    } else if (dy > 22) {
      card.classList.add('glow-down');
      card.classList.remove('glow-up');
      if (zoneDown) zoneDown.classList.toggle('active', dy > THRESHOLD);
      if (zoneUp) zoneUp.classList.remove('active');
    } else {
      card.classList.remove('glow-up', 'glow-down');
      if (zoneUp) zoneUp.classList.remove('active');
      if (zoneDown) zoneDown.classList.remove('active');
    }
  }

  function onEnd() {
    if (!dragging) return;
    dragging = false;
    card.classList.remove('dragging', 'glow-up', 'glow-down');
    if (zoneUp) zoneUp.classList.remove('active');
    if (zoneDown) zoneDown.classList.remove('active');

    if (dy < -THRESHOLD) {
      triggerSwipeAction('up');
    } else if (dy > THRESHOLD) {
      triggerSwipeAction('down');
    } else {
      card.style.transform = '';
      if (!moved) {
        window._justSwiped = false;
      } else {
        setTimeout(() => { window._justSwiped = false; }, 120);
      }
    }
  }

  card.addEventListener('touchstart', e => {
    if (e.target.closest('button')) return;
    const t0 = e.touches[0];
    onStart(t0.clientX, t0.clientY);
  }, { passive: true });

  card.addEventListener('touchmove', e => {
    if (!dragging) return;
    const t0 = e.touches[0];
    onMove(t0.clientX, t0.clientY);
  }, { passive: true });

  card.addEventListener('touchend', onEnd);
  card.addEventListener('touchcancel', onEnd);

  card.addEventListener('mousedown', e => {
    if (e.target.closest('button')) return;
    onStart(e.clientX, e.clientY);
  });
  window.addEventListener('mousemove', e => {
    if (dragging) onMove(e.clientX, e.clientY);
  });
  window.addEventListener('mouseup', () => {
    if (dragging) onEnd();
  });
}

function vChoice() {
  const pool = scopedWords();
  if (pool.length < 4) return `<div class="card">${t('need4')}</div>`;
  if (Q.i >= Q.list.length) return `<div class="card center"><h2>${t('score', { a: Q.score, b: Q.list.length })}</h2>${Q.wrong.length ? `<p class="mut">${t('review')}</p><div style="text-align:start">${Q.wrong.map(rowH).join('')}</div>` : `<p>${t('perfect')}</p>`}<button class="btn" style="margin-top:14px;width:100%" onclick="startChoice();render()">${t('newQ')}</button></div>`;
  const w = Q.list[Q.i];
  let h = `<div class="bar"><i style="width:${Q.i / Q.list.length * 100}%"></i></div>
  <div class="card flash" style="min-height:140px;cursor:default">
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

function keepTypingAreaVisible() {
  const dock = document.getElementById('type-dock');
  if (!dock) return;
  setTimeout(() => {
    try {
      dock.scrollIntoView({ behavior: 'smooth', block: 'end' });
    } catch (e) {}
  }, 120);
}

if (typeof window !== 'undefined' && window.visualViewport && !window._vvTypeBound) {
  window._vvTypeBound = true;
  window.visualViewport.addEventListener('resize', () => {
    if (tab === 'quiz' && qmode === 'type') {
      keepTypingAreaVisible();
    }
  });
}

function vType() {
  const pool = scopedWords(); if (!pool.length) return `<div class="card">${t('addFirst')}</div>`;
  if (T.i >= T.list.length) return `<div class="card center"><h2>${t('score1', { a: T.score, b: T.list.length })}</h2>${T.wrong.length ? `<p class="mut">${t('review')}</p><div style="text-align:start">${T.wrong.map(rowH).join('')}</div>` : `<p>${t('perfect1')}</p>`}<button class="btn" style="margin-top:14px;width:100%" onclick="startType();render()">${t('newQ')}</button></div>`;
  const it = T.list[T.i], w = it.w, len = nL(w.sv), full = T.state !== 'ask';
  const activeLang = studyLang || lang || 'en';
  const promptTxt = getWordMeaning(w, activeLang) || w[it.side] || '';
  const studyDir = (STUDY_LANGS[activeLang]?.dir) || 'ltr';
  const q = `<div style="font-size:16px;font-weight:800;line-height:1.3" dir="${studyDir}">${esc(promptTxt)}</div>`;

  let h = `
  <div class="bar" style="margin-bottom:8px"><i style="width:${T.i / T.list.length * 100}%"></i></div>
  <div class="card center" style="padding:11px 12px;margin-bottom:8px">
    <p class="mut" style="font-size:11.5px;margin:0 0 4px">${t('wn', { a: T.i + 1, b: T.list.length, lg: 'Svenska' })}</p>
    ${q}
    <div class="mask" dir="ltr" lang="sv" style="margin:6px 0 4px">${maskHtml(w.sv, T.tries, full)}</div>`;

  if (T.state === 'ask') {
    h += `
    <p class="mut" style="margin:0;font-size:11.5px">${t('errs', { a: T.tries, b: len })}${T.tries ? ' · ' + t('tryAgain') : ''}</p>
  </div>
  <div id="type-dock" style="padding-bottom:14px;scroll-margin-bottom:16px;">
    <input id="ti" dir="ltr" lang="sv" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="..."
      onfocus="keepTypingAreaVisible()"
      onkeydown="if(event.key==='Enter'){event.preventDefault();submitT();}"
      style="margin-bottom:8px;padding:10px 12px;font-size:16px;">
    <div style="display:flex;gap:8px">
      <button type="button" class="btn" style="flex:2;padding:11px;font-size:14px" onclick="submitT()">${t('check')}</button>
      <button type="button" class="btn alt" style="flex:1;padding:11px;font-size:13.5px" onclick="skipT()">${t('show')}</button>
    </div>
  </div>`;
  } else {
    h += T.state === 'right'
      ? `<p style="color:var(--ok-c);font-weight:900;margin:4px 0 0;font-size:14px">${ic('check', 16)} ${t('right')}${T.tries ? t('after', { n: T.tries }) : ''}</p>${T.accent ? `<p class="mut" style="margin:4px 0 0;font-size:12.5px">${t('spell')} <b dir="ltr">${esc(w.sv)}</b></p>` : ''}`
      : `<p style="color:var(--red);font-weight:900;margin:4px 0 0;font-size:14px">${t('shown')}</p>`;
    h += `<p class="mut" style="margin:4px 0 8px;font-size:13.5px">${MS(w)}</p>
    <button type="button" class="btn alt sm" aria-label="${t('pron')}" onclick="say(T.list[T.i].w.sv,T.list[T.i].w.audioUrl)">${ic('vol', 16)} ${t('pron')}</button>
  </div>
  <button type="button" class="btn" style="width:100%;padding:12px" onclick="nextT()">${T.i + 1 < T.list.length ? t('next') : t('result')}</button>`;
  }
  return h;
}

function vQuiz() {
  const b = scopeBarHtml(false) + `<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:2px;margin-bottom:8px"><button class="btn ${qmode === 'choice' ? '' : 'alt'}" style="padding:9px;font-size:13.5px" onclick="setMode('choice')">${t('mChoice')}</button><button class="btn ${qmode === 'type' ? '' : 'alt'}" style="padding:9px;font-size:13.5px" onclick="setMode('type')">${t('mType')}</button></div>`;
  return b + (qmode === 'type' ? vType() : vChoice());
}

function vEdit() {
  const w = words[edit]; if (!w) return '';
  const activeLang = studyLang || lang || 'en';
  const studyDir = (STUDY_LANGS[activeLang]?.dir) || 'ltr';
  const curMeaning = getWordMeaning(w, activeLang);
  return `<div class="card" style="border-color:var(--pri)"><h3>${t('editT')}</h3>
    <input id="x-sv" dir="ltr" lang="sv" value="${esc(w.sv)}" placeholder="Svenska">
    <div style="display:flex;gap:8px">
      <input id="x-m" dir="${studyDir}" value="${esc(curMeaning)}" placeholder="${t('ph')} (${STUDY_LANGS[activeLang]?.label || activeLang})" style="margin:0 0 10px">
      <button type="button" class="btn alt" style="margin-bottom:10px;padding:8px 14px;flex-shrink:0" onclick="genEditMeaning()" aria-label="${t('ph')}">${ic('spark', 18)}</button>
    </div>
    <div style="display:flex;gap:8px"><input id="x-ex" dir="ltr" lang="sv" value="${esc(w.ex || '')}" placeholder="${exPhTxt()}" style="margin:0 0 10px"><button type="button" class="btn alt" style="margin-bottom:10px;padding:8px 14px" onclick="genEdit()" aria-label="${t('gen')}">${ic('spark', 18)}</button></div>
    <input id="x-exT" dir="${studyDir}" value="${esc(trOf(w))}" placeholder="${t('exTPh')}">
    <div style="display:flex;gap:8px"><input id="x-info" dir="${studyDir}" value="${esc(infoOf(w))}" placeholder="${t('infoPh')}" style="margin:0 0 10px"><button type="button" class="btn alt" style="margin-bottom:10px;padding:8px 14px" onclick="genEditInfo()" aria-label="${t('genInfo')}">${ic('bulb', 18)}</button></div>
    <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px"><label class="btn alt sm" style="cursor:pointer">${ic('image', 16)} ${t('addImg')}<input type="file" accept="image/*" hidden onchange="pickEdit(this)"></label><button id="x-rm" class="btn alt sm" style="${w.img ? '' : 'display:none'}" onclick="delEditImg()">${t('rmImg')}</button><img id="x-pv" class="cimg" alt="" style="margin:0;max-height:56px;display:none"></div>
    <div style="display:flex;gap:8px"><button class="btn" style="flex:1" onclick="saveEdit()">${t('save')}</button><button class="btn alt" onclick="edit=-1;render()">${t('cancel')}</button></div>
  </div>`;
}

function renderTopicTitle(q) {
  const title = getCleanTopicName(q);
  const hasRtl = /[\u0600-\u06FF]/.test(title);
  return `<span class="tp-title" dir="${hasRtl ? 'rtl' : 'ltr'}">${esc(title)}</span>`;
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
        <div class="cat-head" data-act="toggle-lib-course" data-id="${esc(crs.id)}">
          <div style="display:flex;align-items:center;gap:10px">
            <span style="color:var(--pri);display:flex">${ic('layers', 20)}</span>
            <div><b>${esc(crsTitle)}</b><br><span class="mut" style="font-size:12px">${t('topicsCount', { n: crs.matchedTopics.length })}</span></div>
          </div>
          <span style="color:var(--pri);transform:rotate(${isCrsOpen ? 180 : 0}deg);transition:transform .2s">${ic('chev', 20)}</span>
        </div>
        ${isCrsOpen ? `<div class="cat-body">
          ${crs.matchedTopics.map(q => {
            const d = words.some(w => (w.packId || '') === q.id);
            const isLoading = loadingPackId === q.id;
            const cnt = q.count || (q.items ? q.items.length : 0);
            return `<div class="dict-row">
              <div class="w">
                ${renderTopicTitle(q)}
                <span class="tp-cnt">${t('wc', { n: cnt })}</span>
              </div>
              <button class="btn ${d ? 'alt' : ''} ico" aria-label="Download" data-act="add-topic" data-cid="${esc(crs.id)}" data-tid="${esc(q.id)}" ${isLoading ? 'disabled' : ''}>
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
  const activeLang = studyLang || lang || 'en';
  const studyDir = (STUDY_LANGS[activeLang]?.dir) || 'ltr';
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
    const matched = indexed.filter(({ w }) => (w.sv + getWordMeaning(w, activeLang) + (w.ar || '') + (w.en || '')).toLowerCase().includes(f)).slice(0, 200);
    myWordsHtml = matched.length ? `<div class="scroll-list">${matched.map(({ w, i }) => renderWordRow(w, i)).join('')}</div>` : `<p class="mut" style="margin:0">${t('none')}</p>`;
  } else {
    if (!groups.length) myWordsHtml = `<p class="mut" style="margin:0">${t('none')}</p>`;
    else {
      myWordsHtml = groups.map(g => {
        const isOpen = Boolean(openMyFolders[g.id]);
        const gWords = indexed.filter(({ w }) => (w.packId || 'custom') === g.id);
        return `<div class="cat-box">
          <div class="cat-head" data-act="toggle-my-folder" data-id="${esc(g.id)}">
            <div style="display:flex;align-items:center;gap:8px;flex:1;min-width:0">
              <span style="color:var(--pri)">${ic('folder', 19)}</span>
              <div><b dir="auto">${esc(g.title)}</b><br><span class="mut" style="font-size:12px">${t('wc', { n: g.count })}</span></div>
            </div>
            <div style="display:flex;align-items:center;gap:6px">
              <button class="x" style="font-size:12px" aria-label="${t('delete')}" data-act="del-folder" data-id="${esc(g.id)}">${pdelFolder === g.id ? t('delFolder') : ic('trash', 17)}</button>
              <span style="color:var(--mut);transform:rotate(${isOpen ? 180 : 0}deg);transition:transform .2s">${ic('chev', 20)}</span>
            </div>
          </div>
          ${isOpen ? `<div class="cat-body">${gWords.map(({ w, i }) => renderWordRow(w, i)).join('')}</div>` : ''}
        </div>`;
      }).join('');
    }
  }

  const genMeaningLabel = activeLang === 'ar' ? 'توليد المعنى' : (activeLang === 'sv' ? 'Skapa betydelse' : 'Generate meaning');

  const addSection = showAddForm ? `<div class="card" style="border-color:var(--pri)">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
      <h3 style="margin:0">${t('add')}</h3>
      <button type="button" class="x" style="color:var(--mut)" onclick="showAddForm=false;render()">${ic('x', 18)}</button>
    </div>
    ${groups.length > 1 ? `<select id="a-folder" class="fld-sel" aria-label="${t('targetFolder')}" onchange="setTargetFolder(this.value)">${folderOptions}</select>` : ''}
    <input id="a-sv" dir="ltr" lang="sv" placeholder="Svenska" autocomplete="off">
    <div style="display:flex;gap:8px;align-items:stretch;margin-bottom:10px">
      <input id="a-m" dir="${studyDir}" placeholder="${t('ph')} (${STUDY_LANGS[activeLang]?.label || activeLang})" autocomplete="off" onkeydown="if(event.key==='Enter')addWord()" style="margin:0;flex:1;min-width:0">
      <button type="button" class="btn alt sm" style="padding:0 11px;white-space:nowrap;flex-shrink:0;font-size:12px" onclick="genAddMeaning()" aria-label="${genMeaningLabel}">${ic('spark', 15)} ${genMeaningLabel}</button>
    </div>
    ${exOn ? `
      <div style="display:flex;gap:8px;margin-bottom:8px">
        <input id="a-ex" dir="ltr" lang="sv" placeholder="${exPhTxt()}" autocomplete="off" style="margin:0;flex:1;min-width:0">
        <button type="button" class="btn alt" style="padding:8px 14px;flex-shrink:0" onclick="genAdd()" aria-label="${t('gen')}">${ic('spark', 18)}</button>
      </div>
      <input id="a-exT" dir="${studyDir}" placeholder="${t('exTPh')}" autocomplete="off" style="margin-bottom:10px">
    ` : ''}
    <div style="display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap">
      <label class="btn alt sm" style="cursor:pointer">${ic('image', 16)} ${t('addImg')}<input type="file" accept="image/*" hidden onchange="pickAdd(this)"></label>
      <button type="button" class="btn alt sm" onclick="toggleEx()">${exOn ? t('hideEx') : t('addEx')}</button>
      <button type="button" class="btn sm" style="padding:8px 20px" onclick="addWord()">${t('addBtn')}</button>
      <img id="a-pv" class="cimg" alt="" style="display:none;max-height:44px;margin:0">
    </div>
  </div>` : `<button type="button" class="btn alt" style="width:100%;margin-bottom:12px;border-color:var(--pri);color:var(--brand-ink)" onclick="showAddForm=true;render();setTimeout(()=>document.getElementById('a-sv').focus(),50)">${t('newWordBtn')}</button>`;

  return topSwitch + (edit >= 0 ? vEdit() : '') + addSection + `<div class="card"><input id="sq" placeholder="${t('srch', { n: words.length })}" value="${esc(filter)}" oninput="filter=this.value;render();const e=document.getElementById('sq');e.focus();e.setSelectionRange(e.value.length,e.value.length)">${myWordsHtml}</div>`;
}

function saveCfg(test) {
  cfg.spd = parseFloat(document.getElementById('e-s').value) || 0.9;
  const eOnEl = document.getElementById('e-on');
  if (eOnEl) cfg.evo = eOnEl.checked;
  try { localStorage.setItem('ordna-cfg', JSON.stringify(cfg)); } catch (e) {}
  if (test) {
    toast(t('testV'), 1200);
    say(curC().sampleTest);
  } else {
    toast(t('saved'));
  }
}

function vSet() {
  const activeLang = studyLang || lang || 'en';
  const curLangObj = STUDY_LANGS[activeLang] || STUDY_LANGS.en;

  return `
  <style>
    .set-wrap {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding-bottom: 16px;
    }
    .set-card {
      margin-bottom: 0 !important;
      padding: 15px 16px !important;
    }
    .set-title {
      margin: 0 0 10px;
      font-size: 15px;
      font-weight: 800;
      color: var(--brand-ink, var(--ink));
      display: flex;
      align-items: center;
      gap: 7px;
    }
    .lang-theme-row {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .lang-trigger-btn {
      flex: 1;
      min-width: 0;
      height: 42px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 12px;
      border-radius: 12px;
      background: var(--surf);
      border: 1.5px solid var(--line, rgba(148,163,184,0.25));
      color: var(--ink);
      font-family: inherit;
      font-size: 13.5px;
      font-weight: 800;
      cursor: pointer;
    }
    .theme-inline-btn {
      flex-shrink: 0;
      height: 42px;
      padding: 0 13px !important;
      border-radius: 12px !important;
      font-size: 13px !important;
      white-space: nowrap;
    }
    .set-sub {
      margin: 0;
      font-size: 13px;
      line-height: 1.5;
    }
    .set-check-row {
      display: flex;
      align-items: center;
      gap: 9px;
      font-size: 13.5px;
      font-weight: 600;
      margin-bottom: 12px;
      cursor: pointer;
    }
    .set-spd-lbl {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 13px;
      margin-bottom: 6px;
    }
  </style>

  <div class="set-wrap">
    <div class="card set-card">
      <h3 class="set-title">${t('studyLangTitle')} & ${t('themeTitle')}</h3>
      <div class="lang-theme-row">
        <button type="button" class="lang-trigger-btn" onclick="langModalOpen=true;render()">
          <div style="display:flex;align-items:center;gap:7px;min-width:0;flex:1;">
            <span style="color:var(--pri);display:flex;flex-shrink:0;">${ic('globe', 16)}</span>
            <span dir="auto" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(curLangObj.label)}</span>
          </div>
          <span style="color:var(--pri);display:flex;flex-shrink:0;margin-inline-start:6px;">${ic('chev', 16)}</span>
        </button>
        <button type="button" class="btn alt theme-inline-btn" onclick="toggleTheme()">
          ${theme === 'dark' ? ic('sun', 16) : ic('moon', 16)}
          <span>${theme === 'dark' ? t('themeLight') : t('themeDark')}</span>
        </button>
      </div>
    </div>

    <div class="card set-card">
      <h3 class="set-title">${t('elT')}</h3>
      <label class="set-check-row">
        <input id="e-on" type="checkbox" style="width:17px;height:17px;margin:0;accent-color:var(--pri)" ${cfg.evo ? 'checked' : ''}>
        <span>${t('eOn')}</span>
      </label>
      <div class="mut set-spd-lbl">
        <span>${t('spd')}</span>
        <b id="e-sl" style="color:var(--pri);font-size:14px">${cfg.spd}</b>
      </div>
      <input id="e-s" type="range" min="0.7" max="1.2" step="0.05" value="${cfg.spd}" oninput="document.getElementById('e-sl').textContent=this.value" style="padding:0;margin:4px 0 13px;width:100%">
      <div style="display:grid;grid-template-columns:1.2fr 1fr;gap:8px">
        <button type="button" class="btn" style="padding:10px;font-size:13.5px" onclick="saveCfg()">${t('save')}</button>
        <button type="button" class="btn alt" style="padding:10px;font-size:13.5px" onclick="saveCfg(1)">${ic('vol', 15)} ${t('testV')}</button>
      </div>
    </div>

    <div class="card set-card">
      <h3 class="set-title">${t('accTitle')}</h3>
      <p class="mut set-sub">${t('guestModeUser')}</p>
    </div>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
      <button type="button" class="btn alt" style="padding:10px 8px;font-size:12.5px" onclick="clearAllAudioCache()">${ic('trash', 15)} ${t('clearCache')}</button>
      <button type="button" class="btn alt" style="padding:10px 8px;font-size:12.5px;color:var(--red)" onclick="resetProg()">${preset ? t('reset2') : t('reset')}</button>
    </div>
  </div>
  ${langModalHtml()}`;
}

function vWelcome() {
  const activeLang = studyLang || lang || 'en';
  const curLangObj = STUDY_LANGS[activeLang] || STUDY_LANGS.en;
  const logoSvg = '<img class="logo-hero" alt="Ordkort" src="data:image/png;base64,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">';

  const titleMap = {
    ar: 'تعلّم الكلمات السويدية بسهولة',
    sv: 'Lär dig svenska ord enkelt',
    en: 'Learn Swedish words easily',
    uk: 'Вивчайте шведські слова легко',
    ti: 'ቃላት ሽወደን ብቀሊሉ ተማሃር',
    so: 'Si fudud u baro erayada Iswiidhishka',
    fa: 'واژه‌های سوئدی را آسان یاد بگیرید'
  };

  const descMap = {
    ar: 'يُحفظ جميع تقدّمك وبطاقاتك مباشرة على هذا الجهاز دون الحاجة إلى حساب.',
    sv: 'All din framsteg sparas direkt på den här enheten utan konto.',
    en: 'All your progress and flashcards are saved locally on this device.',
    uk: 'Весь ваш прогрес зберігається безпосередньо на цьому пристрої.',
    ti: 'ምዕባለኻ ብቀጥታ ኣብዚ መሳርሒ ይዕቀብ።',
    so: 'Horumarkaaga oo dhan waxaa si toos ah loogu kaydiyaa qalabkan.',
    fa: 'تمام پیشرفت شما مستقیماً در همین دستگاه ذخیره می‌شود.'
  };

  const titleTxt = titleMap[activeLang] || titleMap.en;
  const descTxt = descMap[activeLang] || descMap.en;

  return `<div class="onboard-wrap">
    <div class="card center" style="width:100%;padding:26px 20px;">
      ${logoSvg}
      <h2 style="font-size:26px;color:var(--brand-ink);margin:8px 0 6px">Ordkort</h2>
      <p style="margin:0 0 6px;font-size:16px;font-weight:800;color:var(--ink)">${esc(titleTxt)}</p>
      <p class="mut" style="margin:0 auto 20px;font-size:13.5px;line-height:1.55;max-width:300px">${esc(descTxt)}</p>

      <button type="button" onclick="langModalOpen=true;render()" style="width:100%;height:44px;margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;padding:0 14px;border-radius:12px;background:var(--surf);border:1.5px solid var(--line, rgba(148,163,184,0.25));color:var(--ink);font-family:inherit;font-size:14px;font-weight:800;cursor:pointer;">
        <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
          <span style="color:var(--pri);display:flex;flex-shrink:0;">${ic('globe', 17)}</span>
          <span dir="auto" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(curLangObj.label)}</span>
        </div>
        <span style="color:var(--pri);display:flex;flex-shrink:0;margin-inline-start:6px;">${ic('chev', 16)}</span>
      </button>

      <button type="button" class="btn" style="width:100%;padding:14px;font-size:15px" onclick="skipAuth()">${t('guestBtnLabel')}</button>
    </div>
  </div>
  ${langModalHtml()}`;
}