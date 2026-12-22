function sanitizeLoadedWords() {
  if (!Array.isArray(words)) return;
  let changed = false;
  words.forEach(w => {
    if (!w || typeof w !== 'object') return;
    const clean = String(w.id || '').replace(/[^a-zA-Z0-9_.:-]/g, '');
    if (!clean) {
      w.id = uid();
      changed = true;
    } else if (clean !== w.id) {
      w.id = clean;
      changed = true;
    }
    if (w.packId) {
      const cleanPid = String(w.packId).replace(/[^a-zA-Z0-9_.:-]/g, '') || 'custom';
      if (cleanPid !== w.packId) {
        w.packId = cleanPid;
        changed = true;
      }
    }
  });
  if (changed && typeof save === 'function') save();
}

function skipAuth() {
  userAuth = { mode: 'guest', ts: Date.now() };
  try { localStorage.setItem('ordna-auth', JSON.stringify(userAuth)); } catch (e) {}
  if (!words.length) {
    tab = 'words';
    wSub = 'lib';
  }
  render();
}

function render() {
  const activeCode = (typeof studyLang !== 'undefined' && studyLang) ? studyLang : lang;
  const inOnboard = !userAuth;

  if (tab === 'teacher') tab = 'study';

  const appEl = document.getElementById('app');
  if (appEl) {
    appEl.innerHTML = inOnboard
      ? vWelcome()
      : tab === 'study' ? vStudy()
      : tab === 'quiz' ? vQuiz()
      : tab === 'set' ? vSet()
      : vWords();
  }

  const d = document.documentElement;
  d.lang = activeCode;
  d.dir = (activeCode === 'ar' || activeCode === 'fa') ? 'rtl' : 'ltr';
  document.body.classList.toggle('welcome', inOnboard);

  const lgBtn = document.getElementById('lg-btn');
  const lgMenu = document.getElementById('lg-menu');
  const thBtn = document.getElementById('th-btn');
  if (lgBtn) lgBtn.style.display = 'none';
  if (lgMenu) lgMenu.style.display = 'none';
  if (thBtn) thBtn.style.display = 'none';

  const topBar = document.querySelector('header, .top-bar, .hdr');
  if (topBar) {
    topBar.style.justifyContent = 'center';
  }

  const navEl = document.querySelector('nav');
  if (navEl) {
    const navItems = [
      ['study', 'nS', 'layers'],
      ['quiz', 'nQ', 'check'],
      ['words', 'nW', 'book'],
      ['set', 'nSet', 'sliders']
    ];

    navEl.innerHTML = navItems.map(([k, n, i]) => `
      <button id="t-${k}" class="${k === tab ? 'on' : ''}" onclick="setTab('${k}')">
        ${ic(i, 21)}<span>${t(n)}</span>
      </button>
    `).join('');
  }

  if (!inOnboard && tab === 'words' && edit >= 0 && words[edit] && words[edit].img) {
    showImg(document.getElementById('x-pv'), words[edit].id);
  }
  const ci = document.getElementById('cimg');
  if (ci && S.cur) showImg(ci, S.cur.id);

  if (!inOnboard && tab === 'quiz' && qmode === 'type' && T.state === 'ask' && T.i < T.list.length) {
    const e = document.getElementById('ti');
    if (e) {
      e.focus({ preventScroll: true });
      if (typeof keepTypingAreaVisible === 'function') keepTypingAreaVisible();
    }
  }

  if (typeof bindSafeActionDelegation === 'function') {
    bindSafeActionDelegation();
  }
  if (typeof bindVerticalSwipeCard === 'function') {
    bindVerticalSwipeCard();
  }
}

sanitizeLoadedWords();
if (!words.length) {
  tab = 'words';
  wSub = 'lib';
}
startStudy();
render();
document.querySelectorAll('.brand-center span').forEach(el => el.remove());
document.title = 'Ordkort · Svenska ordkort';