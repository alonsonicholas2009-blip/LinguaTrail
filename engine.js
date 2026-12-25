/* LinguaTrail engine: saved progress, review scheduling and task building.
 * No interface code here. Everything works on plain data, so it can be tested alone. */
window.LT = (() => {
  const C = window.COURSE, DAY = 864e5, GAPS = [0, 1, 2, 4, 8, 16, 32];
  const KEY = 'linguatrail-es';
  const units = C.units, lessons = units.flatMap((u, ui) => u.lessons.map(l => ({ ...l, unit: ui })));
  const lesson = id => lessons.find(l => l.id === id);
  const unitOf = {};
  lessons.forEach(l => l.words.forEach(w => unitOf[w] ??= l.unit));

  const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const addDays = (n, from = new Date()) => new Date(from.getFullYear(), from.getMonth(), from.getDate() + n);

  const fresh = () => ({
    v: 1, updated: 0, reset: 0, onboarded: false,
    profile: { name: '', level: '', goal: '', daily: 1 },
    settings: { reminders: false, remindAt: '18:00', sfx: true, rate: 1, text: 'm', motion: 'auto', contrast: false, hints: true, listening: true, speaking: true, points: true },
    startUnit: 0, done: {}, words: {}, days: {}, points: 0, reviews: 0, session: null
  });
  const fill = s => { const f = fresh(); return { ...f, ...s, profile: { ...f.profile, ...s?.profile }, settings: { ...f.settings, ...s?.settings } }; };

  function load() {
    try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 1) return fill(s); } catch {}
    return fresh();
  }
  function store(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); return true; } catch { return false; } }

  /* Two copies of the same learner (this browser and the private online copy). Newer
   * settings win, and nothing already learned is dropped. An erase beats older copies. */
  function merge(a, b) {
    a = fill(a); b = fill(b);
    if (a.reset !== b.reset) return a.reset > b.reset ? a : b;
    const [n, o] = a.updated >= b.updated ? [a, b] : [b, a], out = structuredClone(n);
    out.onboarded = n.onboarded || o.onboarded;
    if (!n.onboarded && o.onboarded) { out.profile = o.profile; out.settings = o.settings; }
    for (const k in o.done) if (!out.done[k] || o.done[k].n > out.done[k].n) out.done[k] = o.done[k];
    for (const k in o.words) if (!out.words[k] || o.words[k].last > out.words[k].last) out.words[k] = o.words[k];
    for (const k in o.days) if (!out.days[k] || o.days[k].a > out.days[k].a) out.days[k] = o.days[k];
    out.points = Math.max(n.points, o.points); out.reviews = Math.max(n.reviews, o.reviews);
    out.startUnit = Math.max(n.startUnit, o.startUnit);
    return out;
  }

  /* ---------- course position ---------- */
  const isDone = (s, id) => !!s.done[id];
  function lessonState(s, l) {
    if (isDone(s, l.id)) return 'done';
    const list = units[l.unit].lessons, k = list.findIndex(x => x.id === l.id);
    if (k > 0) return isDone(s, list[k - 1].id) ? 'open' : 'locked';
    if (l.unit <= s.startUnit) return 'open';
    return units[l.unit - 1].lessons.every(x => isDone(s, x.id)) ? 'open' : 'locked';
  }
  function nextLesson(s) {
    const open = lessons.filter(l => lessonState(s, l) === 'open');
    return open.filter(l => l.unit >= s.startUnit)[0] || open[0] || null;
  }
  const unitDone = (s, u) => u.lessons.filter(l => isDone(s, l.id)).length;

  /* ---------- review scheduling ----------
   * Each word sits in a box from 0 to 6. A correct first try moves it up one box, at most
   * once a day, and the wait before its next review grows: 1, 2, 4, 8, 16, 32 days.
   * A miss moves it down two boxes and makes it due straight away. */
  function record(s, id, ok, now = Date.now()) {
    const w = s.words[id] ||= { box: 0, due: now, last: 0, seen: 0, miss: 0, missAt: 0, up: '' };
    const today = dayKey(new Date(now));
    w.seen++; w.last = now;
    if (ok) {
      if (w.miss) w.miss--;
      if (w.up !== today) { w.box = Math.min(6, w.box + 1); w.up = today; w.due = +addDays(GAPS[w.box], new Date(now)); }
      else if (w.due <= now) w.due = +addDays(1, new Date(now));
    } else { w.box = Math.max(0, w.box - 2); w.due = now; w.miss = 2; w.missAt = now; w.up = today; }
  }
  const seen = s => Object.keys(s.words).filter(id => C.words[id]);
  const due = (s, now = Date.now()) => seen(s).filter(id => s.words[id].due <= now);
  const missed = s => seen(s).filter(id => s.words[id].miss > 0).sort((a, b) => s.words[b].missAt - s.words[a].missAt);
  const strong = s => seen(s).filter(id => s.words[id].box >= 3 && !s.words[id].miss);
  const ago = (t, now = Date.now()) => {
    const d = Math.round((new Date(now).setHours(0, 0, 0, 0) - new Date(t).setHours(0, 0, 0, 0)) / DAY);
    return d <= 0 ? 'earlier today' : d === 1 ? 'yesterday' : `${d} days ago`;
  };
  function reason(s, id) {
    const w = s.words[id]; if (!w) return '';
    if (w.miss) return `You missed this ${ago(w.missAt)}, so it is back sooner.`;
    if (w.due <= Date.now()) return `You last saw this ${ago(w.last)}. It is due for review.`;
    return 'You know this one. This is a quick refresh.';
  }

  /* ---------- text ---------- */
  const strip = t => t.toLowerCase().replace(/[’']/g, '').replace(/[¿?¡!.,;:…/()“”"-]/g, ' ').replace(/\s+/g, ' ').trim();
  const plain = t => strip(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const tokens = t => t.replace(/[¿?¡!.,;:…]/g, '').split(/\s+/).filter(Boolean).map(w => C.proper.includes(w) ? w : w.toLowerCase());
  function dist(a, b) {
    let p = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) { const q = [i]; for (let j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = q; }
    return p[b.length];
  }
  /* exact | accent (right letters, accents missing) | typo (one slip, never in a word ending) | no */
  function checkTyped(text, id) {
    const w = C.words[id], all = [w.es, ...(w.alt || [])], me = strip(text);
    if (!me) return { kind: 'no' };
    for (const a of all) if (strip(a) === me) return { kind: 'exact', as: a };
    for (const a of all) if (plain(a) === plain(text)) return { kind: 'accent', as: a };
    for (const a of all) {
      const x = plain(a).split(' '), y = plain(text).split(' ');
      if (plain(a).length >= 6 && x.length === y.length && x.every((t, k) => t.at(-1) === y[k].at(-1)) && dist(plain(a), plain(text)) === 1) return { kind: 'typo', as: a };
    }
    return { kind: 'no' };
  }
  function checkSpoken(heard, id) {
    const w = C.words[id]; let best = 0;
    for (const a of [w.es, ...(w.alt || [])]) {
      const x = plain(a).split(' '), y = plain(heard).split(' ');
      best = Math.max(best, x.filter(t => y.some(h => h === t || (t.length > 3 && dist(h, t) <= 1))).length / x.length);
    }
    return best;
  }

  /* ---------- tasks ---------- */
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function others(id, field, n) {
    const w = C.words[id], size = w.es.split(' ').length;
    const pool = Object.keys(C.words).filter(k => k !== id && C.words[k][field] !== w[field] && !(w.alt || []).some(a => plain(a) === plain(C.words[k].es)));
    const score = k => (unitOf[k] === unitOf[id] ? 0 : 3) + Math.abs(C.words[k].es.split(' ').length - size) + Math.random() * 1.5;
    return pool.map(k => [score(k), C.words[k][field]]).sort((a, b) => a[0] - b[0]).slice(0, n).map(x => x[1]);
  }
  const opts = (right, wrong) => shuffle([{ x: right, ok: 1 }, ...wrong.map(x => ({ x, ok: 0 }))]);

  /* Turns a task from course.js into plain data that is ready to show and to save. */
  function prep(t, extra = {}) {
    const w = C.words[Array.isArray(t.i) ? t.i[0] : t.i], o = { t: t.t, i: t.i, why: t.why || '', ...extra };
    if (t.t === 'choose') o.opts = opts(w.en, t.wrong || others(t.i, 'en', 3));
    if (t.t === 'listen') o.opts = opts(w.es, t.wrong || others(t.i, 'es', 2));
    if (t.t === 'fill') Object.assign(o, { text: t.text, en: t.en, opts: opts(t.options[0], t.options.slice(1)) });
    if (t.t === 'read') Object.assign(o, { lines: t.lines, q: t.q, opts: opts(t.options[0], t.options.slice(1)) });
    if (t.t === 'match') Object.assign(o, { left: shuffle(t.i), right: shuffle(t.i) });
    if (t.t === 'build') {
      o.es = t.es || w.es; o.en = t.en || w.en; o.answer = tokens(o.es);
      const more = t.extra || shuffle(tokens(others(t.i, 'es', 4).join(' ')).filter(x => !o.answer.includes(x))).slice(0, 2);
      do o.tiles = shuffle([...o.answer, ...more]); while (o.tiles.slice(0, o.answer.length).join() === o.answer.join());
    }
    return o;
  }
  /* A listening task becomes a reading task for learners who can't or don't want to listen. */
  const swapListen = t => prep({ t: 'choose', i: t.i, why: t.why }, { again: t.again, note: t.note });

  const session = (kind, title, q, more = {}) => ({ kind, title, q, pos: 0, phase: 'task', right: 0, total: 0, missed: [], got: [], started: Date.now(), ...more });
  const allowed = (s, t) => (t.t !== 'speak' || s.settings.speaking) && (t.t !== 'listen' || s.settings.listening);

  function startLesson(s, id) {
    const l = lesson(id);
    const q = l.tasks.map(t => t.t === 'listen' && !s.settings.listening ? prep({ t: 'choose', i: t.i }) : t).filter(t => allowed(s, t)).map(t => t.opts ? t : prep(t));
    return session('lesson', l.title, q, { id, phase: 'words' });
  }
  function reviewTask(s, id, mode) {
    const w = C.words[id], n = tokens(w.es).length;
    if (mode === 'listen') return { t: 'listen', i: id };
    if (mode === 'speak') return { t: 'speak', i: id };
    const kinds = [{ t: 'choose', i: id }];
    if (s.settings.listening) kinds.push({ t: 'listen', i: id });
    if (n <= 3) kinds.push({ t: 'type', i: id });
    if (n >= 3) kinds.push({ t: 'build', i: id });
    lessons.filter(l => isDone(s, l.id)).forEach(l => l.tasks.forEach(t => t.i === id && t.t === 'fill' && kinds.push(t)));
    // Harder task types once a word is familiar
    const strongWord = (s.words[id]?.box || 0) >= 2;
    return shuffle(strongWord ? kinds.filter(k => k.t !== 'choose') : kinds)[0] || kinds[0];
  }
  const MODES = { mix: 'Mixed review', missed: 'Words you missed', listen: 'Listening practice', speak: 'Speaking practice' };
  function reviewPool(s, mode) {
    let p = mode === 'missed' ? missed(s) : seen(s);
    if (mode.startsWith('unit:')) p = p.filter(id => units[unitOf[id]].id === mode.slice(5));
    const rank = id => { const w = s.words[id]; return w.miss ? -2 + w.box / 10 : w.due <= Date.now() ? -1 + w.box / 10 : w.box; };
    return shuffle(p).sort((a, b) => rank(a) - rank(b));
  }
  function startReview(s, mode, size = 8) {
    const pool = reviewPool(s, mode).slice(0, size); if (!pool.length) return null;
    const q = pool.map(id => prep(reviewTask(s, id, mode), { note: reason(s, id) }));
    if (pool.length >= 4 && (mode === 'mix' || mode.startsWith('unit:'))) q.push(prep({ t: 'match', i: pool.slice(0, 4) }, { note: 'One last look at words from this review.' }));
    const u = units.find(x => 'unit:' + x.id === mode);
    return session('review', u ? `${u.title} review` : MODES[mode], q, { mode });
  }
  const startPlacement = () => session('placement', 'Placement check', C.placement.map(p => prep(p.task, { unit: p.unit })));
  function placementUnit(answers) { // answers: [{unit, ok}]
    let u = 0; while (u < units.length - 1 && [0, 1].every(k => answers.filter(a => a.unit === u)[k]?.ok)) u++;
    return u;
  }

  /* ---------- days, streaks, milestones ---------- */
  const today = s => s.days[dayKey()] || { s: 0, p: 0, a: 0, c: 0 };
  function log(s, add) { const d = s.days[dayKey()] ||= { s: 0, p: 0, a: 0, c: 0 }; for (const k in add) d[k] += add[k]; s.points += add.p || 0; }
  function streak(s) {
    let n = 0, d = s.days[dayKey()]?.s ? 0 : -1;
    while (s.days[dayKey(addDays(d))]?.s) { n++; d--; }
    return n;
  }
  function bestStreak(s) {
    let best = 0, run = 0, prev = null;
    for (const k of Object.keys(s.days).filter(k => s.days[k].s).sort()) {
      const [y, m, d] = k.split('-').map(Number), t = new Date(y, m - 1, d);
      run = prev && dayKey(addDays(1, prev)) === k ? run + 1 : 1; prev = t; best = Math.max(best, run);
    }
    return best;
  }
  const milestones = s => [
    { id: 'first', name: 'First steps', how: 'Finish your first lesson', now: Object.keys(s.done).length, of: 1 },
    { id: 'review', name: 'Looking back', how: 'Finish 3 reviews', now: s.reviews, of: 3 },
    { id: 'three', name: 'Three in a row', how: 'Practice 3 days in a row', now: bestStreak(s), of: 3 },
    { id: 'words', name: 'Fifty words and phrases', how: 'Meet 50 words and phrases', now: seen(s).length, of: 50 },
    ...units.map(u => ({ id: 'u-' + u.id, name: `${u.title} complete`, how: `Finish all ${u.lessons.length} lessons`, now: unitDone(s, u), of: u.lessons.length }))
  ].map(m => ({ ...m, now: Math.min(m.now, m.of), got: m.now >= m.of }));

  return { C, units, lessons, lesson, unitOf, dayKey, addDays, fresh, fill, load, store, merge, lessonState, nextLesson, unitDone, record, seen, due, missed, strong, reason, tokens, checkTyped, checkSpoken, prep, swapListen, startLesson, startReview, startPlacement, placementUnit, reviewPool, today, log, streak, bestStreak, milestones };
})();
