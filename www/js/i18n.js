const STUDY_LANGS = {
  ar: { code: 'ar', label: 'العربية', dir: 'rtl' },
  ti: { code: 'ti', label: 'ትግርኛ (Tigrinya)', dir: 'ltr' },
  so: { code: 'so', label: 'Soomaali (Somali)', dir: 'ltr' },
  fa: { code: 'fa', label: 'فارسی / دری', dir: 'rtl' },
  uk: { code: 'uk', label: 'Українська', dir: 'ltr' },
  en: { code: 'en', label: 'English', dir: 'ltr' },
  sv: { code: 'sv', label: 'Svenska (Förklaring)', dir: 'ltr' }
};

const TX = {
  sv: {
    nS: 'Repetera', nQ: 'Testa', nW: 'Ord', nWConcept: 'Kurser', nTeacher: 'Lärare',
    due: 'Att repetera', fresh: 'Nya', learned: 'Inlärda', all: 'Totalt', allFilter: 'Alla',
    customFolder: 'Mina egna ord', teacherFolder: 'Klassens ord ({c})',
    subMy: 'Mina kort ({n})', subLib: 'Ordlistor', newWordBtn: '+ Lägg till nytt ord',
    noW: 'Inga ord i denna kategori', noWd: 'Lägg till egna ord eller hämta ordlistor från biblioteket.', addW: 'Lägg till ord',
    done: 'Du är klar med denna omgång! 🎉', doneD: 'Välj en annan ordlista eller kom tillbaka senare för nästa repetition.', round: 'Ny omgång',
    tap: 'Tryck för att visa betydelse', tapDef: 'Tryck för att visa förklaring', left: 'Kvar i omgången: {n}',
    r0: 'Kunde inte', r1: 'Svårt', r2: 'Bra', r3: 'Lätt',
    mChoice: 'Flerval', mType: 'Skriva', mAiGen: 'Smarta frågor', need4: 'Lägg till minst 4 kort i listan för att starta testet.',
    score: 'Ditt resultat: {a} / {b}', review: 'Ord att repetera, tillagda i dagens kö:', perfect: 'Utmärkt! Alla rätt.', newQ: 'Nytt test',
    qn: 'Fråga {a} av {b} · Vad betyder:', nextQ: 'Nästa fråga', result: 'Visa resultat',
    addFirst: 'Lägg till några ord först.', score1: '{a} / {b} på första försöket', perfect1: 'Perfekt! Alla på första försöket.',
    wn: 'Ord {a} av {b} · Skriv ordet på svenska:', errs: 'Fel: {a} av {b}', tryAgain: 'Fel svar, försök igen', check: 'Kontrollera', show: 'Visa svar',
    right: 'Rätt svar!', after: ' efter {n} försök, tillagd i repetition', spell: 'Tänk på stavningen:', shown: 'Här är ordet, tillagt i repetition', next: 'Nästa',
    add: 'Lägg till nytt ord', addEx: '+ Exempelmening', hideEx: 'Dölj mening',
    ph: 'Betydelse / översättning', addBtn: 'Lägg till', need: 'Ange ordet och dess betydelse', targetFolder: 'Lägg till i lista:',
    srch: 'Sök bland dina ord ({n})...', none: 'Inga träffar.', delete: 'Ta bort', del: 'Bekräfta borttagning', delFolder: 'Ta bort listan?', folderDeleted: 'Listan och dess kort har tagits bort',
    reset: 'Nollställ framsteg', reset2: 'Tryck igen för att bekräfta', resetOk: 'Framstegen har nollställts',
    noVoice: 'Ingen svensk röst hittades på enheten.', pron: 'Lyssna',
    nSet: 'Inställningar', elT: 'Molnröst (AI-uttal)', eOn: 'Aktivera naturligt svenskt uttal', save: 'Spara', saved: 'Sparat', testV: 'Testa röst',
    workerErr: 'Använder enhetens röst tillfälligt',
    gen: 'Skapa mening', genInfo: 'Skapa språktips', infoTitle: 'Språktips & sammanhang', genning: 'Skapar...', needW: 'Ange ordet och betydelsen först', apiErr: 'Kunde inte skapa just nu',
    reportAudio: 'Rapportera uttal', reportedOk: 'Gammalt ljud rensat, tryck på lyssna igen',
    clearCache: 'Rensa lokal ljudcache', cacheCleared: 'Ljudcache rensad ({mb} MB)',
    editT: 'Redigera kort', exTPh: 'Översättning av meningen', infoPh: 'Grammatik- eller användningstips', cancel: 'Avbryt', editB: 'Spara ändringar', spd: 'Talhastighet (0.7 långsam, 1.2 snabb)',
    packLoading: 'Hämtar ordlista...', packErr: 'Kunde inte hämta ordlistan', packRes: 'Lade till {n} kort, hoppade över {m} befintliga', wc: '{n} kort', topicsCount: '{n} avsnitt', noPacks: 'Inga ordlistor tillgängliga just nu.', addImg: 'Lägg till bild', rmImg: 'Ta bort bild', imgErr: 'Kunde inte ladda bilden',
    // B2B & Klasskod
    authSub: 'Svenska ordkort för SFI, Komvux och skolor',
    studentCardTitle: 'För elever · Gå med i klass',
    studentCardDesc: 'Ange klasskoden från din lärare (inget konto behövs).',
    classCodePh: 'Klasskod (t.ex. SFI-482)',
    joinClassBtn: 'Hämta klassens kort',
    teacherCardTitle: 'För lärare · Skapa & dela ordkort',
    teacherCardDesc: 'Logga in med skolans e-post för att skapa klasskoder och egna kort.',
    emailPh: 'E-postadress (larare@skola.se)',
    passPh: 'Lösenord (minst 6 tecken)',
    schoolPh: 'Skolans namn (valfritt)',
    loginBtn: 'Logga in / Skapa lärarkonto',
    skipBtn: 'Fortsätt utan klasskod (Självstudier)',
    badEmail: 'Ange en giltig e-postadress',
    studyLangTitle: 'Modersmål / Översättningsspråk',
    classJoined: 'Ansluten till klass: {title} ({n} kort)',
    classNotFound: 'Klasskoden hittades inte. Kontrollera koden med din lärare.',
    syncClassBtn: 'Uppdatera klasskort',
    leaveClassBtn: 'Byt klasskod',
    teacherDashTitle: 'Lärarpanel · Mina klasser',
    newClassPh: 'Klassnamn (t.ex. SFI Kurs B - Grupp 1)',
    createClassBtn: 'Skapa klasskod',
    copyCodeBtn: 'Kopiera kod',
    codeCopied: 'Klasskoden har kopierats: {c}',
    addCardToClass: 'Lägg till ord i klassen',
    saveClassCardsBtn: 'Spara och dela med eleverna',
    cardsSavedShared: 'Sparat! Elever med kod {c} ser nu dina kort.',
    accTitle: 'Konto & Klass', guestMode: 'Elevläge (Ingen persondata sparas)', signOut: 'Logga ut / Byt roll',
    st_due: 'Kort att repetera nu', st_fresh: 'Nya kort som inte studerats än', st_learned: 'Inlärda kort (Nivå 3+)', st_all: 'Alla kort i denna lista',
    stHint: 'Tryck på ett kort för att flytta det till repetition nu.',
    movedRev: 'Flyttad till repetition nu', tNow: 'Nu', tNew: 'Nytt', tMin: 'Om {n} min', tHr: 'Om {n} tim', tDay: 'Om {n} dagar',
    themeTitle: 'Färgtema', themeLight: 'Ljust tema', themeDark: 'Mörkt tema', themeBtnLight: 'Ljust', themeBtnDark: 'Mörkt'
  },
  ar: {
    nS: 'المراجعة', nQ: 'الاختبار', nW: 'الكلمات', nWConcept: 'المقررات', nTeacher: 'المعلم',
    due: 'للمراجعة', fresh: 'جديدة', learned: 'محفوظة', all: 'الإجمالي', allFilter: 'الكل',
    customFolder: 'بطاقاتي الخاصة', teacherFolder: 'بطاقات الفصل ({c})',
    subMy: 'بطاقاتي ({n})', subLib: 'المكتبة', newWordBtn: '+ إضافة كلمة جديدة',
    noW: 'لا توجد بطاقات في هذا القسم', noWd: 'أضف بطاقاتك أو حمّل مجموعات كروت جاهزة من «المكتبة».', addW: 'إضافة بطاقات',
    done: 'أنهيت مراجعة هذا الدرس! 🎉', doneD: 'اختر درساً آخر من الأعلى أو عُد لاحقاً للمراجعة التالية.', round: 'جولة جديدة',
    tap: 'اضغط لإظهار المعنى', tapDef: 'اضغط لإظهار التعريف', left: 'المتبقي في هذه الجولة: {n}',
    r0: 'لم أعرفها', r1: 'صعبة', r2: 'جيدة', r3: 'سهلة',
    mChoice: 'اختيار', mType: 'كتابة', mAiGen: 'أسئلة ذكية', need4: 'أضف أربع بطاقات على الأقل في هذا الدرس لتفعيل الاختبار.',
    score: 'نتيجتك: {a} / {b}', review: 'بطاقات تحتاج إلى مراجعة، وقد أُضيفت إلى بطاقات اليوم:', perfect: 'ممتاز! جميع الإجابات صحيحة.', newQ: 'اختبار جديد',
    qn: 'السؤال {a} من {b} · ما معنى:', nextQ: 'السؤال التالي', result: 'عرض النتيجة',
    addFirst: 'أضف بعض البطاقات أولًا.', score1: '{a} / {b} من المحاولة الأولى', perfect1: 'ممتاز! جميعها من المحاولة الأولى.',
    wn: 'الكلمة {a} من {b} · اكتب الكلمة بالسويدية:', errs: 'الأخطاء: {a} من {b}', tryAgain: 'إجابة خاطئة، حاول مجددًا', check: 'تحقّق', show: 'أظهرها',
    right: 'إجابة صحيحة!', after: ' بعد {n} محاولات، وقد أُضيفت إلى المراجعة', spell: 'انتبه إلى الإملاء:', shown: 'هذه هي الكلمة، وقد أُضيفت إلى المراجعة', next: 'التالية',
    add: 'إضافة كلمة سويدية جديدة', addEx: '+ جملة مثال', hideEx: 'إخفاء الجملة',
    ph: 'المعنى بلغتك', addBtn: 'إضافة', need: 'أدخل الكلمة السويدية ومعناها', targetFolder: 'إضافة إلى قائمة:',
    srch: 'بحث في بطاقاتي ({n})...', none: 'لا توجد نتائج.', delete: 'حذف', del: 'تأكيد الحذف', delFolder: 'حذف القائمة؟', folderDeleted: 'تم حذف القائمة وجميع بطاقاتها',
    reset: 'مسح التقدّم', reset2: 'اضغط مرة أخرى للتأكيد', resetOk: 'تم مسح التقدّم',
    noVoice: 'لا يتوفر صوت سويدي في هاتفك.', pron: 'نطق',
    nSet: 'الإعدادات', elT: 'الصوت السحابي الذكي', eOn: 'تفعيل النطق السويدي عالي الجودة', save: 'حفظ', saved: 'تم الحفظ', testV: 'تجربة الصوت',
    workerErr: 'تم استخدام صوت الجهاز مؤقتاً',
    gen: 'توليد جملة', genInfo: 'توليد معلومة', infoTitle: 'معلومة وقواعد', genning: 'جارٍ التوليد...', needW: 'أدخل الكلمة ومعناها أولًا', apiErr: 'تعذّر التوليد حالياً',
    reportAudio: 'بلّغ عن النطق', reportedOk: 'تم حذف النطق القديم، أعد التشغيل للتوليد من جديد',
    clearCache: 'تفريغ كاش الصوت المحلي', cacheCleared: 'تم تفريغ كاش الصوت ({mb} MB)',
    editT: 'تعديل البطاقة', exTPh: 'ترجمة الجملة', infoPh: 'ملاحظة نحوية أو سياق الاستخدام', cancel: 'إلغاء', editB: 'حفظ التعديل', spd: 'سرعة النطق (0.7 بطيء، 1.2 سريع)',
    packLoading: 'جارٍ تحميل القائمة...', packErr: 'تعذّر تحميل القائمة من السيرفر', packRes: 'أُضيفت {n} بطاقة، وتم تخطي {m} موجودة مسبقًا', wc: '{n} بطاقة', topicsCount: '{n} درساً', noPacks: 'لا توجد مجموعات متاحة حالياً.', addImg: 'إضافة صورة', rmImg: 'إزالة الصورة', imgErr: 'تعذّر تحميل الصورة',
    // B2B & Klasskod
    authSub: 'بطاقات تعلم اللغة السويدية لمدارس SFI والمؤسسات التعليمية',
    studentCardTitle: 'للطلاب · الانضمام إلى الفصل',
    studentCardDesc: 'أدخل رمز الفصل الذي أعطاك إياه المعلم (بدون إنشاء حساب).',
    classCodePh: 'رمز الفصل (مثال: SFI-482)',
    joinClassBtn: 'تحميل بطاقات الفصل',
    teacherCardTitle: 'للمعلمين · إنشاء ومشاركة البطاقات',
    teacherCardDesc: 'سجّل الدخول ببريد المدرسة لإنشاء رموز الفصول وإضافة البطاقات.',
    emailPh: 'البريد الإلكتروني (larare@skola.se)',
    passPh: 'كلمة المرور (6 أحرف على الأقل)',
    schoolPh: 'اسم المدرسة أو المعهد (اختياري)',
    loginBtn: 'دخول / إنشاء حساب معلم',
    skipBtn: 'المتابعة للدراسة الذاتية بدون رمز فصل',
    badEmail: 'يرجى إدخال بريد إلكتروني صحيح',
    studyLangTitle: 'لغة الترجمة والشرح (لغتك الأم)',
    classJoined: 'تم الانضمام للفصل: {title} ({n} بطاقة)',
    classNotFound: 'رمز الفصل غير موجود. تأكد من الرمز مع معلمك.',
    syncClassBtn: 'تحديث بطاقات الفصل',
    leaveClassBtn: 'تغيير رمز الفصل',
    teacherDashTitle: 'لوحة المعلم · فصولي الدراسية',
    newClassPh: 'اسم الفصل (مثال: SFI Kurs B - Grupp 1)',
    createClassBtn: 'إنشاء رمز فصل',
    copyCodeBtn: 'نسخ الرمز',
    codeCopied: 'تم نسخ رمز الفصل: {c}',
    addCardToClass: 'إضافة كلمة إلى الفصل',
    saveClassCardsBtn: 'حفظ ومشاركة البطاقات مع الطلاب',
    cardsSavedShared: 'تم الحفظ! أي طالب يدخل الرمز {c} سيشاهد هذه البطاقات.',
    accTitle: 'الحساب والفصل', guestMode: 'وضع الطالب (بدون حفظ أي بيانات شخصية)', signOut: 'تسجيل الخروج / تغيير الدور',
    st_due: 'بطاقات حان موعد مراجعتها الآن', st_fresh: 'بطاقات جديدة لم تُدرس بعد', st_learned: 'بطاقات محفوظة (المستوى 3 فأعلى)', st_all: 'جميع البطاقات في هذا الدرس',
    stHint: 'اضغط على أي بطاقة لنقلها إلى المراجعة الآن.',
    movedRev: 'تم نقل البطاقة إلى المراجعة الآن', tNow: 'تظهر الآن', tNew: 'جديدة', tMin: 'بعد {n} دقيقة', tHr: 'بعد {n} ساعة', tDay: 'بعد {n} يوم',
    themeTitle: 'مظهر التطبيق', themeLight: 'فاتح', themeDark: 'غامق', themeBtnLight: 'فاتح', themeBtnDark: 'غامق'
  },
  en: {
    nS: 'Review', nQ: 'Quiz', nW: 'Words', nWConcept: 'Courses', nTeacher: 'Teacher',
    due: 'Due', fresh: 'New', learned: 'Learned', all: 'Total', allFilter: 'All',
    customFolder: 'My Custom Cards', teacherFolder: 'Class Cards ({c})',
    subMy: 'My Cards ({n})', subLib: 'Library', newWordBtn: '+ Add new word',
    noW: 'No cards in this section', noWd: 'Add cards or download ready-made decks from the Library.', addW: 'Add cards',
    done: 'Done with this round! 🎉', doneD: 'Pick another topic above or come back later for your next review.', round: 'New round',
    tap: 'Tap to see the meaning', tapDef: 'Tap to reveal the explanation', left: '{n} left in this round',
    r0: 'Missed', r1: 'Hard', r2: 'Good', r3: 'Easy',
    mChoice: 'Choices', mType: 'Typing', mAiGen: 'AI Questions', need4: 'Add at least 4 cards in this topic to start the quiz.',
    score: 'Your score {a} / {b}', review: 'Cards to review, added to today’s queue:', perfect: 'Perfect! All correct.', newQ: 'New quiz',
    qn: 'Question {a} of {b} · What does this mean:', nextQ: 'Next question', result: 'See result',
    addFirst: 'Add some cards first.', score1: '{a} / {b} on the first try', perfect1: 'Perfect! All on the first try.',
    wn: 'Word {a} of {b} · Type the Swedish word:', errs: 'Mistakes: {a} of {b}', tryAgain: 'Wrong, try again', check: 'Check', show: 'Show it',
    right: 'Correct!', after: ' after {n} tries, added to review', spell: 'Mind the spelling:', shown: 'That’s the word, added to review', next: 'Next',
    add: 'Add a new Swedish word', addEx: '+ Example sentence', hideEx: 'Hide sentence',
    ph: 'Meaning / Translation', addBtn: 'Add', need: 'Enter the Swedish word and its meaning', targetFolder: 'Add to list:',
    srch: 'Search my cards ({n})...', none: 'No results.', delete: 'Delete', del: 'Confirm delete', delFolder: 'Delete list?', folderDeleted: 'List and its cards deleted',
    reset: 'Reset progress', reset2: 'Tap again to confirm', resetOk: 'Progress reset',
    noVoice: 'No Swedish voice found on this device.', pron: 'Speak',
    nSet: 'Settings', elT: 'Smart Cloud Voice', eOn: 'Enable natural Swedish voice', save: 'Save', saved: 'Saved', testV: 'Test voice',
    workerErr: 'Using device voice temporarily',
    gen: 'Generate sentence', genInfo: 'Generate tip', infoTitle: 'Grammar & Context', genning: 'Generating…', needW: 'Enter the word and its meaning first', apiErr: 'Generation unavailable right now',
    reportAudio: 'Report pronunciation', reportedOk: 'Old audio purged, tap speak to regenerate',
    clearCache: 'Clear local audio cache', cacheCleared: 'Audio cache cleared ({mb} MB)',
    editT: 'Edit card', exTPh: 'Sentence translation', infoPh: 'Grammar or usage note', cancel: 'Cancel', editB: 'Save changes', spd: 'Speech speed (0.7 slow, 1.2 fast)',
    packLoading: 'Downloading deck...', packErr: 'Failed to load deck from server', packRes: 'Added {n} cards, skipped {m} already in your list', wc: '{n} cards', topicsCount: '{n} topics', noPacks: 'No decks available right now.', addImg: 'Add picture', rmImg: 'Remove picture', imgErr: 'Could not load the image',
    // B2B & Klasskod
    authSub: 'Swedish vocabulary flashcards for SFI, Komvux & Schools',
    studentCardTitle: 'For Students · Join a Class',
    studentCardDesc: 'Enter the class code given by your teacher (no account needed).',
    classCodePh: 'Class code (e.g. SFI-482)',
    joinClassBtn: 'Load Class Cards',
    teacherCardTitle: 'For Teachers · Create & Share Decks',
    teacherCardDesc: 'Sign in with your school email to create class codes and custom decks.',
    emailPh: 'Email address (teacher@school.se)',
    passPh: 'Password (min 6 characters)',
    schoolPh: 'School name (optional)',
    loginBtn: 'Sign in / Create Teacher Account',
    skipBtn: 'Continue without class code (Self-study)',
    badEmail: 'Please enter a valid email address',
    studyLangTitle: 'Native / Translation Language',
    classJoined: 'Joined class: {title} ({n} cards)',
    classNotFound: 'Class code not found. Please check with your teacher.',
    syncClassBtn: 'Refresh Class Cards',
    leaveClassBtn: 'Change Class Code',
    teacherDashTitle: 'Teacher Dashboard · My Classes',
    newClassPh: 'Class name (e.g. SFI Course B - Group 1)',
    createClassBtn: 'Create Class Code',
    copyCodeBtn: 'Copy Code',
    codeCopied: 'Class code copied: {c}',
    addCardToClass: 'Add word to class',
    saveClassCardsBtn: 'Save & Share with Students',
    cardsSavedShared: 'Saved! Any student entering {c} will now see these cards.',
    accTitle: 'Account & Class', guestMode: 'Student Mode (GDPR-safe, no personal data stored)', signOut: 'Sign out / Switch Role',
    st_due: 'Cards due for review right now', st_fresh: 'New cards not studied yet', st_learned: 'Learned cards (Level 3+)', st_all: 'All cards in this list',
    stHint: 'Tap any card to move it to Review now.',
    movedRev: 'Moved to Review now', tNow: 'Due now', tNew: 'New', tMin: 'In {n} min', tHr: 'In {n} hr', tDay: 'In {n} days',
    themeTitle: 'App Theme', themeLight: 'Light', themeDark: 'Dark', themeBtnLight: 'Light', themeBtnDark: 'Dark'
  }
};

// لغة الواجهة (السويدية افتراضياً للمدارس أو العربية/الإنجليزية)
let lang = 'sv';
try {
  const v = localStorage.getItem('ordna-lang');
  if (v === 'sv' || v === 'ar' || v === 'en') lang = v;
} catch (e) {}

// لغة دراسة المعاني والترجمة للطالب (العربية، التجرينية، الصومالية، الفارسية، الأوكرانية، الإنجليزية، السويدية)
let studyLang = 'ar';
try {
  const sl = localStorage.getItem('ordna-study-lang');
  if (sl && STUDY_LANGS[sl]) studyLang = sl;
} catch (e) {}

const t = (k, p) => {
  let s = (TX[lang] && TX[lang][k]) !== undefined ? TX[lang][k] : TX.sv[k];
  if (s === undefined) s = TX.en[k] || k;
  for (const x in p) s = s.replace('{' + x + '}', p[x]);
  return s;
};

function setLang(v) {
  lang = (v === 'ar' || v === 'en' || v === 'sv') ? v : 'sv';
  openMenu = null;
  try { localStorage.setItem('ordna-lang', lang); } catch (e) {}
  render();
}

function setStudyLang(v) {
  if (!STUDY_LANGS[v]) return;
  studyLang = v;
  try { localStorage.setItem('ordna-study-lang', studyLang); } catch (e) {}
  render();
}