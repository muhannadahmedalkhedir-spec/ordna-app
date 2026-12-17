function scopedWords() {
  if (!studyScope || studyScope === 'all') return words;
  if (Array.isArray(studyScope)) {
    return studyScope.length ? words.filter(w => studyScope.includes(w.packId || 'custom')) : words;
  }
  return words.filter(w => (w.packId || 'custom') === studyScope);
}

function setScope(nextScope) {
  studyScope = nextScope;
  if (typeof startStudy === 'function') startStudy();
  if (typeof startChoice === 'function') startChoice();
  if (typeof startType === 'function') startType();
  render();
}

// دخول الطالب برمز الفصل (Klasskod) - بدون أي بيانات شخصية
async function joinAsStudent() {
  const inp = document.getElementById('join-code');
  const code = inp ? inp.value.trim().toUpperCase() : '';
  if (!code) return toast(t('classNotFound'));
  const ok = await joinClassByCode(code);
  if (ok) {
    userAuth = { mode: 'student', classCode: code, ts: Date.now() };
    try { localStorage.setItem('ordna-auth', JSON.stringify(userAuth)); } catch (e) {}
    studyScope = `class_${code}`;
    tab = 'study';
    startStudy();
    render();
  }
}

// دخول المعلم (B2B) عبر Worker
async function loginAsTeacher() {
  const em = (document.getElementById('auth-em')?.value || '').trim().toLowerCase();
  const pw = (document.getElementById('auth-pw')?.value || '').trim();
  const sch = (document.getElementById('auth-sch')?.value || '').trim();
  if (!em || !em.includes('@') || !em.includes('.')) return toast(t('badEmail'));
  if (pw.length < 6) return toast(t('passPh'));

  try {
    const r = await fetch(`${WORKER_URL}/api/teacher/auth`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: em, password: pw, school: sch })
    });
    const d = await r.json();
    if (!r.ok || !d.ok) return toast(d.error || t('apiErr'));

    userAuth = {
      mode: 'teacher',
      token: d.token,
      email: d.teacher.email,
      name: d.teacher.name,
      school: d.teacher.school,
      classes: d.teacher.classes || [],
      ts: Date.now()
    };
    try { localStorage.setItem('ordna-auth', JSON.stringify(userAuth)); } catch (e) {}
    tab = 'teacher';
    render();
  } catch (e) {
    toast(t('apiErr'));
  }
}

function skipAuth() {
  userAuth = { mode: 'guest', ts: Date.now() };
  try { localStorage.setItem('ordna-auth', JSON.stringify(userAuth)); } catch (e) {}
  if (!words.length) { tab = 'words'; wSub = 'lib'; }
  render();
}

function logoutAuth() {
  userAuth = null;
  try { localStorage.removeItem('ordna-auth'); } catch (e) {}
  render(); scrollTo(0, 0);
}

function render() {
  const inOnboard = !userAuth;
  const isTeacher = userAuth && userAuth.mode === 'teacher';

  document.getElementById('app').innerHTML = inOnboard
    ? vWelcome()
    : tab === 'teacher' && isTeacher ? vTeacherDash()
    : tab === 'study' ? vStudy()
    : tab === 'quiz' ? vQuiz()
    : tab === 'set' ? vSet()
    : vWords();

  const d = document.documentElement;
  d.lang = lang;
  d.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.body.classList.toggle('welcome', inOnboard);

  // تحديث قائمة لغة الواجهة (السويدية، العربية، الإنجليزية)
  const lgLbl = document.getElementById('lg-lbl');
  const lgBtn = document.getElementById('lg-btn');
  const lgMenu = document.getElementById('lg-menu');
  if (lgLbl && lgMenu && lgBtn) {
    lgLbl.textContent = lang.toUpperCase();
    lgBtn.classList.toggle('open', openMenu === 'lg');
    lgMenu.style.display = openMenu === 'lg' ? 'flex' : 'none';
    const langs = [
      { code: 'sv', label: 'Svenska (SV)' },
      { code: 'ar', label: 'العربية (AR)' },
      { code: 'en', label: 'English (EN)' }
    ];
    lgMenu.innerHTML = langs.map(l => `
      <button type="button" class="dd-item ${l.code === lang ? 'act' : ''}" onclick="event.stopPropagation();setLang('${l.code}')">
        <span>${esc(l.label)}</span>
        ${l.code === lang ? '<span class="dd-dot"></span>' : ''}
      </button>
    `).join('');
  }

  const thBtn = document.getElementById('th-btn');
  if (thBtn) {
    thBtn.innerHTML = theme === 'dark'
      ? `${ic('sun', 14)}<span>${t('themeBtnLight')}</span>`
      : `${ic('moon', 14)}<span>${t('themeBtnDark')}</span>`;
  }

  // شريط التنقل السفلي (يعرض تبويب المعلم إذا كان الحساب لمعلم)
  const navEl = document.querySelector('nav');
  if (navEl) {
    const navItems = isTeacher
      ? [['teacher', 'nTeacher', 'folder'], ['study', 'nS', 'layers'], ['quiz', 'nQ', 'check'], ['words', 'nW', 'book'], ['set', 'nSet', 'sliders']]
      : [['study', 'nS', 'layers'], ['quiz', 'nQ', 'check'], ['words', 'nW', 'book'], ['set', 'nSet', 'sliders']];

    navEl.innerHTML = navItems.map(([k, n, i]) => `
      <button id="t-${k}" class="${k === tab ? 'on' : ''}" onclick="setTab('${k}')">
        ${ic(i, 21)}<span>${t(n)}</span>
      </button>
    `).join('');
  }

  if (!inOnboard && tab === 'words' && edit >= 0 && words[edit] && words[edit].img) showImg(document.getElementById('x-pv'), words[edit].id);
  const ci = document.getElementById('cimg');
  if (ci && S.cur) showImg(ci, S.cur.id);
  if (!inOnboard && tab === 'quiz' && qmode === 'type' && T.state === 'ask' && T.i < T.list.length) {
    const e = document.getElementById('ti');
    if (e) e.focus({ preventScroll: true });
  }
}

// مزامنة تلقائية في الخلفية لبطاقات الفصل عند فتح التطبيق
if (activeClass && activeClass.code) {
  joinClassByCode(activeClass.code, true).then(() => render());
}
if (!words.length && (!userAuth || userAuth.mode !== 'teacher')) { tab = 'words'; wSub = 'lib'; }
if (userAuth && userAuth.mode === 'teacher') { tab = 'teacher'; }
startStudy();
render();