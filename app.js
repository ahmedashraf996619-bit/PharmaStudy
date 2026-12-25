const ICONS = {
  brand:'<path d="M12 3v18M3 12h18"/><path d="M7 7l10 10M17 7L7 17" opacity=".45"/>',
  home:'<path d="m3 10 9-7 9 7v10H6V10"/><path d="M10 20v-7h4v7"/>',
  book:'<path d="M12 6c-3-2-6-2-9-1v13c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v13"/>',
  cards:'<rect x="6" y="5" width="15" height="14" rx="2"/><path d="M3 8v11a3 3 0 0 0 3 3h12M10 10h7M10 14h5"/>',
  quiz:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M9 10l2 2 4-5M9 16h6"/>',
  chart:'<path d="M4 20h17M7 17v-5M12 17V8M17 17V4"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  graduation:'<path d="m2 9 10-5 10 5-10 5L2 9zM6 11v5c4 4 8 4 12 0v-5M22 9v7"/>',
  menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
  arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
  back:'<path d="M20 12H5m6-6-6 6 6 6"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  pill:'<path d="m5 19 14-14a5 5 0 0 0-7-7L-2 12a5 5 0 0 0 7 7z" transform="translate(3 3) scale(.9)"/><path d="m9 9 6 6"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  rotate:'<path d="M20 8a8 8 0 1 0 1 7M20 3v5h-5"/>',
  link:'<path d="M10 13a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-2 2M14 11a4 4 0 0 0-6 0l-4 4a4 4 0 0 0 6 6l2-2"/>'
};
function icon(name) {
  return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
}
const PAGES = [
  ['home','Overview','home'], ['library','Drug library','book'], ['flashcards','Flashcards','cards'],
  ['quiz','Quiz','quiz'], ['progress','Progress','chart'], ['about','About','info']
];
const QUESTIONS = buildQuestions(DRUGS);
const STORAGE_KEY = 'pharmastudy.progress.v1';
const emptyProgress = () => ({ learned: [], review: [], results: [], cardIndex: 0 });
function loadProgress() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (!raw || typeof raw !== 'object') return emptyProgress();
    const ids = a => Array.isArray(a) ? [...new Set(a.filter(n => Number.isInteger(n) && n >= 0 && n < DRUGS.length))] : [];
    const learned = ids(raw.learned);
    const review = ids(raw.review).filter(n => !learned.includes(n));
    const results = Array.isArray(raw.results) ? raw.results.filter(r => r && Number.isInteger(r.correct) &&
      r.correct >= 0 && r.correct <= QUESTIONS.length && r.total === QUESTIONS.length &&
      typeof r.date === 'string' && Number.isFinite(Date.parse(r.date))).slice(-50) : [];
    return {learned, review, results, cardIndex: Number.isInteger(raw.cardIndex) && raw.cardIndex >= 0 &&
      raw.cardIndex < DRUGS.length ? raw.cardIndex : 0};
  } catch { return emptyProgress(); }
}
let progress = loadProgress();
let storageAvailable = true;
function saveProgress() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); }
  catch { storageAvailable = false; notify('Progress is available for this session only.'); }
}
const main = document.querySelector('#main');
const dialog = document.querySelector('#drug-dialog');
const sidebar = document.querySelector('#sidebar');
const toggle = document.querySelector('#menu-toggle');
const scrim = document.querySelector('#scrim');
const narrow = matchMedia('(max-width: 800px)');
let page = 'home', flipped = false, query = '', category = '', quiz = null, toastTimer;
function notify(message) {
  const toast = document.querySelector('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}
function setMenu(open, focus = true) {
  const active = narrow.matches && open;
  sidebar.classList.toggle('open', active);
  sidebar.inert = narrow.matches && !active;
  toggle.setAttribute('aria-expanded', String(active));
  toggle.setAttribute('aria-label', active ? 'Close navigation' : 'Open navigation');
  scrim.hidden = !active;
  if (focus && active) sidebar.querySelector('.nav-link')?.focus();
  if (focus && !active && narrow.matches) toggle.focus();
}
narrow.addEventListener('change', () => setMenu(false, false));
setMenu(false, false);
function percentage() { return Math.round(progress.learned.length / DRUGS.length * 100); }
function bestScore() { return progress.results.length ? Math.max(...progress.results.map(r => Math.round(100*r.correct/r.total))) + '%' : '—'; }
function tile(name) { return '<span class="tile-icon">' + icon(name) + '</span>'; }
function track(value) { return '<div class="track" role="progressbar" aria-label="Study progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + value + '"><div class="fill" style="width:' + value + '%"></div></div>'; }
function heading(kicker, title, description) {
  return '<div class="page-heading"><div class="eyebrow">' + kicker + '</div><h1>' + title + '</h1><p>' + description + '</p></div>';
}
function route() {
  const hash = location.hash.slice(1);
  if (hash === 'main') { main.focus(); return; }
  const next = PAGES.some(p => p[0] === hash) ? hash : 'home';
  page = next;
  clearTimeout(toastTimer);
  document.querySelector('#toast').classList.remove('show');
  setMenu(false, false);
  if (dialog.open) dialog.close();
  document.querySelector('#navigation').innerHTML = PAGES.map(([id, label, symbol]) =>
    '<a class="nav-link ' + (id === page ? 'active' : '') + '" href="#' + id + '"' +
    (id === page ? ' aria-current="page"' : '') + '>' + icon(symbol) + label + '</a>').join('');
  document.querySelector('#current-page').textContent = PAGES.find(p => p[0] === page)[1];
  document.querySelector('#mobile-page').textContent = PAGES.find(p => p[0] === page)[1];
  document.title = PAGES.find(p => p[0] === page)[1] + ' | PharmaStudy';
  render();
  window.scrollTo(0, 0);
}
function homeView() {
  const stats = [
    ['cards', progress.learned.length + ' / ' + DRUGS.length, 'Flashcards learned'],
    ['target', bestScore(), 'Best quiz score'],
    ['chart', percentage() + '%', 'Study progress']
  ];
  const features = [
    ['library','book','Drug library','Explore 24 medication profiles with mechanisms and references.','Browse library'],
    ['flashcards','cards','Flashcards','Practice key facts and mark cards as learned or for review.','Study cards'],
    ['quiz','quiz','Knowledge quiz','Test your understanding with 30 explained questions.','Start quiz']
  ];
  return '<section class="hero"><div class="hero-copy"><div class="eyebrow">' + icon('graduation') +
    ' Faculty of Pharmacy</div><h1>Study drugs with clarity.</h1><p>Your focused workspace for exploring drug information, practicing recall and testing your knowledge.</p>' +
    '<div class="button-row"><a class="btn btn-primary" href="#flashcards">' + icon('cards') + 'Study flashcards</a>' +
    '<a class="btn btn-secondary" href="#library">Browse library ' + icon('arrow') + '</a></div></div>' +
    '<div class="hero-art" aria-hidden="true"><img src="hero-art.svg" alt=""></div></section>' +
    '<div class="section-heading"><div><h2>Study snapshot</h2><p>Your progress on this device.</p></div><a class="text-link" href="#progress">View progress ' + icon('arrow') + '</a></div>' +
    '<div class="stats-grid">' + stats.map(([i,v,l]) => '<div class="card stat-card">' + tile(i) + '<div><div class="stat-value">' + v + '</div><div class="stat-label">' + l + '</div></div></div>').join('') + '</div>' +
    '<div class="section-heading"><div><h2>Study workspace</h2><p>Choose how you want to practice.</p></div></div>' +
    '<div class="feature-grid">' + features.map(([id,i,t,d,a]) => '<a class="card feature-card" href="#' + id + '">' + tile(i) + '<h3>' + t + '</h3><p>' + d + '</p><span class="text-link">' + a + ' ' + icon('arrow') + '</span></a>').join('') + '</div>' +
    '<div class="section-heading"><div><h2>Explore medications</h2><p>Open a profile to review its key information.</p></div><a class="text-link" href="#library">All drugs ' + icon('arrow') + '</a></div>' +
    '<div class="card preview-list">' + DRUGS.slice(0,4).map(d => '<button class="preview-item" data-action="drug" data-id="' + d.id + '"><span class="initial">' + d.name[0] + '</span><span><strong>' + d.name + '</strong><small>' + d.classification + '</small></span>' + icon('arrow') + '</button>').join('') + '</div>';
}
function libraryView() {
  const cats = [...new Set(DRUGS.map(d => d.category))].sort();
  return heading('Reference collection','Drug library','Browse educational profiles and follow the linked MedlinePlus references.') +
    '<div class="filters"><label class="search-wrap">' + icon('search') + '<input id="drug-search" type="search" placeholder="Search name or classification" aria-label="Search drugs"></label>' +
    '<select id="category" aria-label="Filter by category"><option value="">All categories</option>' +
    cats.map(c => '<option>' + c + '</option>').join('') + '</select></div><p id="result-count" class="results-count" aria-live="polite"></p><div id="drug-grid" class="drug-grid"></div>';
}
function updateLibrary() {
  const list = DRUGS.filter(d => (!category || d.category === category) &&
    (d.name + ' ' + d.classification + ' ' + d.category).toLowerCase().includes(query.toLowerCase().trim()));
  document.querySelector('#result-count').textContent = list.length + ' of ' + DRUGS.length + ' profiles';
  document.querySelector('#drug-grid').innerHTML = list.length ? list.map(d =>
    '<article class="card drug-card"><span class="tag">' + d.category + '</span><h3>' + d.name + '</h3><strong>' + d.classification + '</strong><p>' + d.uses + '</p>' +
    '<button class="btn btn-secondary" data-action="drug" data-id="' + d.id + '">View profile ' + icon('arrow') + '</button></article>').join('') :
    '<div class="card empty">No matching profiles. Try another search or category.</div>';
}
function openDrug(id) {
  const d = DRUGS[id];
  if (!d) return;
  dialog.innerHTML = '<div class="dialog-top"><div><span class="tag">' + d.category + '</span><h2 id="dialog-title">' + d.name + '</h2></div>' +
    '<button class="icon-button" data-action="close-dialog" aria-label="Close profile">' + icon('close') + '</button></div>' +
    '<dl>' + [['Classification',d.classification],['General educational uses',d.uses],['Mechanism of action',d.mechanism],['Side effects and notes',d.effects]]
      .map(([k,v]) => '<div class="detail"><dt>' + k + '</dt><dd>' + v + '</dd></div>').join('') + '</dl>' +
    '<div class="reference-links"><a class="text-link" href="' + d.source + '" target="_blank" rel="noopener noreferrer">' + icon('link') + 'MedlinePlus reference ↗</a>' +
    (d.labelSource ? '<a class="text-link" href="' + d.labelSource + '" target="_blank" rel="noopener noreferrer">' + icon('link') + 'DailyMed label ↗</a>' : '') + '</div>' +
    '<p class="disclaimer">For educational purposes only. Not medical advice. See the reference for important warnings and full side effects.</p>';
  dialog.showModal();
}
function flashView() {
  const d = DRUGS[progress.cardIndex];
  const status = progress.learned.includes(d.id) ? 'Learned' : progress.review.includes(d.id) ? 'Needs review' : 'Unmarked';
  return heading('Recall practice','Flashcards','Flip each card to reveal its classification, use and mechanism.') +
    '<section class="card study-panel"><div class="panel-meta"><strong>Card ' + (d.id+1) + ' of ' + DRUGS.length + '</strong><span>' + status + '</span></div>' +
    track(percentage()) + '<button class="flashcard ' + (flipped ? 'flipped' : '') + '" data-action="flip" aria-pressed="' + flipped + '" aria-label="Flip flashcard" aria-describedby="' + (flipped ? 'card-back' : 'card-front') + '">' +
    '<span class="flip-inner"><span id="card-front" class="face face-front" aria-hidden="' + flipped + '"><small>Medication</small><strong>' + d.name + '</strong><span>Tap or press to reveal</span></span>' +
    '<span id="card-back" class="face face-back" aria-hidden="' + !flipped + '"><small>' + d.classification + '</small><strong>' + d.name + '</strong><span>' + d.uses + '</span><span>' + d.mechanism + '</span></span></span></button>' +
    '<div class="status-choices"><button class="btn btn-primary" data-action="learn">' + icon('check') + ' Mark learned</button>' +
    '<button class="btn btn-secondary" data-action="review">' + icon('rotate') + ' Needs review</button></div>' +
    '<div class="panel-actions"><button class="btn btn-secondary" data-action="prev" ' + (d.id === 0 ? 'disabled' : '') + '>' + icon('back') + ' Previous</button>' +
    '<button class="btn btn-secondary" data-action="next-card" ' + (d.id === DRUGS.length-1 ? 'disabled' : '') + '>Next ' + icon('arrow') + '</button></div></section>';
}
function newQuiz() { quiz = { index: 0, answers: [], selected: null, finished: false }; }
function quizView() {
  if (!quiz) newQuiz();
  if (quiz.finished) {
    const correct = quiz.answers.filter(Boolean).length;
    return heading('Knowledge check','Quiz results','Your completed attempt has been saved on this device.') +
      '<section class="card quiz-panel"><span class="eyebrow">Final score</span><h2 class="quiz-title">' + Math.round(correct / QUESTIONS.length * 100) + '%</h2>' +
      '<p>' + correct + ' correct out of ' + QUESTIONS.length + ' questions.</p><div class="button-row">' +
      '<button class="btn btn-primary" data-action="restart">' + icon('rotate') + ' Restart quiz</button><a class="btn btn-secondary" href="#progress">View progress</a></div></section>';
  }
  const q = QUESTIONS[quiz.index], answered = quiz.selected !== null;
  return heading('Knowledge check','Practice quiz','Choose one answer per question. Review the explanation before continuing.') +
    '<section class="card quiz-panel"><div class="panel-meta"><strong>Question ' + (quiz.index+1) + ' of ' + QUESTIONS.length + '</strong><span>' +
    quiz.answers.filter(Boolean).length + ' correct</span></div>' + track(Math.round(quiz.index / QUESTIONS.length * 100)) +
    '<h2 class="quiz-title">' + q.prompt + '</h2><div class="quiz-options">' + q.options.map((o,i) =>
      '<button class="quiz-option ' + (answered && i === q.correctIndex ? 'correct' : answered && i === quiz.selected ? 'incorrect' : '') +
      '" data-action="answer" data-id="' + i + '" ' + (answered ? 'disabled' : '') + '><span class="option-letter">' + 'ABCD'[i] + '</span>' + o + '</button>').join('') + '</div>' +
    (answered ? '<div class="feedback ' + (quiz.selected === q.correctIndex ? '' : 'wrong') + '" tabindex="-1" id="feedback" role="status"><strong>' +
      (quiz.selected === q.correctIndex ? 'Correct' : 'Incorrect') + '</strong><p>' + q.explanation + '</p></div>' +
      '<div class="panel-actions"><button class="btn btn-primary" data-action="next-question">' +
      (quiz.index === QUESTIONS.length-1 ? 'See results' : 'Next question') + ' ' + icon('arrow') + '</button></div>' : '') +
    '<div class="button-row"><button class="btn btn-secondary" data-action="restart">' + icon('rotate') + ' Restart quiz</button></div></section>';
}
function progressView() {
  const p = percentage();
  return heading('Your workspace','Progress dashboard','Study activity is saved locally in this browser.') +
    '<div class="stats-grid">' + [['cards',progress.learned.length + ' / ' + DRUGS.length,'Flashcards learned'],['target',bestScore(),'Best quiz score'],['quiz',progress.results.length,'Completed quizzes']]
      .map(([i,v,l]) => '<div class="card stat-card">' + tile(i) + '<div><div class="stat-value">' + v + '</div><div class="stat-label">' + l + '</div></div></div>').join('') + '</div>' +
    '<div class="progress-layout"><section class="card progress-panel"><h2>Flashcard progress</h2><p>' + p + '% learned · ' + progress.review.length + ' marked for review</p>' +
    '<div class="button-row">' + track(p) + '</div><a class="text-link" href="#flashcards">Continue flashcards ' + icon('arrow') + '</a></section>' +
    '<section class="card progress-panel"><h2>Quiz history</h2>' + (progress.results.length ? [...progress.results].reverse().map(r =>
      '<div class="history-row"><span>' + new Date(r.date).toLocaleDateString('en') + '</span><strong>' + Math.round(100*r.correct/r.total) + '%</strong></div>').join('') :
      '<p>No completed quizzes yet.</p>') + '<div class="button-row"><a class="text-link" href="#quiz">Open quiz ' + icon('arrow') + '</a></div></section></div>' +
    (!storageAvailable ? '<p class="disclaimer">Browser storage is unavailable. Changes last for this session only.</p>' : '');
}
function aboutView() {
  return heading('Project information','About PharmaStudy','An educational CS100 university project for pharmacy students.') +
    '<article class="card about-panel"><section><h2>Faculty of Pharmacy · MSA University</h2><p>PharmaStudy – Drug Information Flashcards &amp; Quiz is a CS100 University Project designed to support independent study of medication classifications, uses and mechanisms.</p></section>' +
    '<section><h2>How to study</h2><p>Explore the library, use flashcards for active recall and complete the quiz to check your understanding. The progress dashboard stores activity in your browser.</p></section>' +
    '<section><h2>Sources and limitations</h2><p>Each drug profile links to MedlinePlus, a service of the U.S. National Library of Medicine. Summaries are introductory and omit many risks and interactions. Consult the linked reference for complete information.</p>' +
    '<p class="disclaimer">For educational purposes only. Not medical advice.</p></section></article>';
}
function render() {
  const views = {home:homeView, library:libraryView, flashcards:flashView, quiz:quizView, progress:progressView, about:aboutView};
  main.innerHTML = views[page]();
  if (page === 'library') {
    document.querySelector('#drug-search').value = query;
    document.querySelector('#category').value = category;
    updateLibrary();
  }
}
document.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = icon(el.dataset.icon); });
toggle.addEventListener('click', () => setMenu(!sidebar.classList.contains('open')));
scrim.addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && sidebar.classList.contains('open')) setMenu(false);
});
document.addEventListener('input', e => {
  if (e.target.id === 'drug-search') { query = e.target.value; updateLibrary(); }
});
document.addEventListener('change', e => {
  if (e.target.id === 'category') { category = e.target.value; updateLibrary(); }
});
document.addEventListener('click', e => {
  if (e.target.closest('#navigation a') && narrow.matches) setMenu(false, false);
  const el = e.target.closest('[data-action]');
  if (!el || el.disabled) return;
  const action = el.dataset.action, id = Number(el.dataset.id);
  if (action === 'drug') return openDrug(id);
  if (action === 'close-dialog') return dialog.close();
  if (action === 'flip') {
    flipped = !flipped;
    el.classList.toggle('flipped', flipped);
    el.setAttribute('aria-pressed', String(flipped));
    el.setAttribute('aria-describedby', flipped ? 'card-back' : 'card-front');
    el.querySelector('.face-front').setAttribute('aria-hidden', String(flipped));
    el.querySelector('.face-back').setAttribute('aria-hidden', String(!flipped));
    return;
  }
  if (action === 'prev' || action === 'next-card') {
    progress.cardIndex = Math.max(0, Math.min(DRUGS.length-1, progress.cardIndex + (action === 'prev' ? -1 : 1)));
    flipped = false; saveProgress(); render();
    main.querySelector('.flashcard')?.focus(); return;
  }
  if (action === 'learn' || action === 'review') {
    const n = progress.cardIndex;
    progress.learned = progress.learned.filter(x => x !== n);
    progress.review = progress.review.filter(x => x !== n);
    progress[action === 'learn' ? 'learned' : 'review'].push(n);
    saveProgress(); render(); notify(action === 'learn' ? 'Card marked learned.' : 'Card marked for review.');
    main.querySelector('[data-action="' + action + '"]')?.focus(); return;
  }
  if (action === 'restart') { newQuiz(); render(); main.querySelector('.quiz-option')?.focus(); return; }
  if (action === 'answer' && quiz && quiz.selected === null && !quiz.finished) {
    if (!Number.isInteger(id) || id < 0 || id > 3) return;
    quiz.selected = id;
    quiz.answers.push(id === QUESTIONS[quiz.index].correctIndex);
    render(); document.querySelector('#feedback')?.focus(); return;
  }
  if (action === 'next-question' && quiz && quiz.selected !== null) {
    if (quiz.index === QUESTIONS.length-1) {
      quiz.finished = true;
      progress.results.push({correct: quiz.answers.filter(Boolean).length, total: QUESTIONS.length, date: new Date().toISOString()});
      progress.results = progress.results.slice(-50); saveProgress();
    } else { quiz.index++; quiz.selected = null; }
    render(); main.querySelector('.quiz-option, [data-action="restart"]')?.focus();
  }
});
dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
window.addEventListener('hashchange', route);
route();
