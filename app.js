/* LinguaTrail interface. Lesson content lives in course.js, rules in engine.js. */
{
const $ = s => document.querySelector(s), app = $('#app'), live = $('#live'), dlg = $('#dlg');
const { units, C } = LT, W = C.words, ic = ART.icons;
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const es = t => `<span lang="es">${esc(t)}</span>`;
const plural = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`;

let S = LT.load(), view = 'learn', ob = 'welcome', inSession = false, u = {}, sum = null, reminderOff = '', saveOk = true, playing = '';

const LEVELS = { new: ['Brand new', 'I’m starting from zero'], basics: ['I know a few basics', 'Greetings, some words'], returning: ['Returning learner', 'I studied before and want to refresh'] };
const GOALS = { travel: ['Travel', 'Get around and order food'], conversation: ['Conversation', 'Talk with people I know or meet'], school: ['School', 'Support a class I’m taking'], work: ['Work', 'Talk with colleagues or customers'], general: ['General learning', 'Enjoy learning a language'] };
const DAILY = { 1: ['1 session a day', 'About 5 minutes. Easy to keep up.'], 2: ['2 sessions a day', 'About 10 minutes'], 3: ['3 sessions a day', 'About 15 minutes'] };

/* ---------- saving ---------- */
function save() { S.updated = Date.now(); saveOk = LT.store(S); }

/* ---------- helpers ---------- */
function look() {
  const h = document.documentElement, s = S.settings;
  h.dataset.text = s.text; h.dataset.contrast = s.contrast ? 'more' : ''; h.dataset.motion = s.motion;
}
const tell = t => { live.textContent = ''; setTimeout(() => { live.textContent = t; }, 60); };
async function speak(text, rate = S.settings.rate, quiet = false) {
  playing = text; document.querySelectorAll('[data-say]').forEach(b => b.classList.toggle('on', b.dataset.say === text));
  let bad = false; try { await AUDIO.say(text, rate); } catch { bad = true; }
  if (playing === text) { playing = ''; document.querySelectorAll('[data-say].on').forEach(b => b.classList.remove('on')); }
  if (bad) { const n = $('#noaudio'); if (n) n.hidden = false; if (!quiet) tell('Audio isn’t available on this device right now.'); }
}
let nid = 0;
const sayBtn = (text, label = '', cls = '') => `<button type="button" id="say${nid++}" class="say ${cls}" data-a="say" data-say="${esc(text)}" aria-label="${label ? label + ': ' : 'Play: '}${esc(text)}">${ic.play}${label ? `<span>${label}</span>` : ''}</button>`;
const bar = (n, of, label) => `<div class="bar" role="progressbar" aria-label="${esc(label)}" aria-valuemin="0" aria-valuemax="${of}" aria-valuenow="${n}"><i style="width:${of ? n / of * 100 : 0}%"></i></div>`;
const marks = (n, of) => `<span class="marks" aria-hidden="true">${Array.from({ length: of }, (_, i) => `<i class="${i < n ? 'y' : ''}"></i>`).join('')}</span>`;
const pickList = (name, set, cur, act) => `<fieldset class="picks"><legend class="sr">${name}</legend>${Object.entries(set).map(([k, [a, b]]) => `<label class="pick"><input type="radio" name="${act}" id="${act}-${k}" value="${k}" data-c="${act}" ${String(cur) === k ? 'checked' : ''}><span><b>${a}</b><small>${b}</small></span></label>`).join('')}</fieldset>`;

/* ---------- onboarding ---------- */
const STEPS = ['level', 'goal', 'daily', 'check', 'preview'];
function onboarding() {
  if (ob === 'welcome') return `<main id="main" class="welcome"><div class="pic">${ART.scene('trail')}</div><div class="intro"><p class="brand">${ART.logo}<span>LinguaTrail</span></p>
    <h1 tabindex="-1">Spanish you can use from day one</h1><p>Short lessons for English speakers, from your first “hola” to finding the station.</p>
    <button class="btn big" id="go" data-a="ob" data-v="level">Start learning Spanish</button></div></main>`;
  const n = STEPS.indexOf(ob), p = S.profile, prev = n ? STEPS[n - 1] : 'welcome';
  const top = `<header class="obtop"><button class="icon" id="obback" data-a="ob" data-v="${prev}" aria-label="Back">${ic.back}</button>${bar(n + 1, 5, 'Setup progress')}<span class="num">${n + 1} of 5</span></header>`;
  const next = (v, ok, t = 'Continue') => `<div class="foot"><button class="btn big" id="next" data-a="ob" data-v="${v}" ${ok ? '' : 'disabled'}>${t}</button></div>`;
  let b = '';
  if (ob === 'level') b = `<h1 tabindex="-1">How much Spanish do you know?</h1>${pickList('Experience level', LEVELS, p.level, 'level')}${next('goal', p.level)}`;
  if (ob === 'goal') b = `<h1 tabindex="-1">What are you learning for?</h1>${pickList('Goal', GOALS, p.goal, 'goal')}${next('daily', p.goal)}`;
  if (ob === 'daily') b = `<h1 tabindex="-1">Choose a daily goal</h1><p>A lesson or a review counts as one session. You can change this at any time.</p>${pickList('Daily goal', DAILY, p.daily, 'daily')}${next('check', 1)}`;
  if (ob === 'check') b = `<h1 tabindex="-1">Want to check your starting point?</h1><p>Answer six short questions and we’ll suggest a unit. ${p.level === 'new' ? 'You’re brand new, so skipping is fine.' : 'It takes about two minutes.'}</p><div class="spot">${ART.guide()}</div>
    <div class="foot">${p.level === 'new' ? `<button class="btn big" id="next" data-a="ob" data-v="preview">Skip and start at the beginning</button><button class="btn ghost" id="chk" data-a="placement">Take the check</button>` : `<button class="btn big" id="next" data-a="placement">Take the check</button><button class="btn ghost" id="chk" data-a="ob" data-v="preview">Skip the check</button>`}</div>`;
  if (ob === 'preview') {
    const un = units[S.startUnit];
    b = `<h1 tabindex="-1">${S.startUnit ? `You can start at “${es(un.title)}”` : `Your first unit: ${es(un.title)}`}</h1>${S.startUnit ? '<p>Your answers show you know the earlier material. Those lessons stay open if you want them.</p>' : ''}
    <div class="prev"><div class="pic">${ART.scene(un.scene)}</div><p><b>${un.goal}</b> ${un.why[p.goal || 'general']}</p><ol>${un.lessons.map(l => `<li><b>${l.title}</b><small>${l.goal}</small></li>`).join('')}</ol></div>
    <div class="foot"><button class="btn big" id="next" data-a="begin">Start the first lesson</button>${S.startUnit ? `<button class="btn ghost" id="chk" data-a="from0"><span>Start from ${es(units[0].title)} instead</span></button>` : `<button class="btn ghost" id="chk" data-a="lookaround">Look around first</button>`}</div>`;
  }
  return `${top}<main id="main" class="ob">${b}</main>`;
}

/* ---------- main screens ---------- */
const TABS = { learn: 'Learn', practice: 'Practice', progress: 'Progress', profile: 'Profile' };
function shell(body) {
  const st = LT.streak(S), pts = S.settings.points;
  return `<header class="top"><span class="brand">${ART.logo}<span>LinguaTrail</span></span>${pts ? `<span class="chips"><span class="chip"><b>${st}</b> day${st === 1 ? '' : 's'} in a row</span><span class="chip pts"><b>${S.points}</b> points</span></span>` : ''}</header>
  <nav class="tabs" aria-label="Main">${Object.entries(TABS).map(([k, t]) => `<button id="tab-${k}" data-a="tab" data-v="${k}" ${view === k ? 'aria-current="page"' : ''}>${ic[k]}<span>${t}</span></button>`).join('')}</nav>
  <main id="main" class="page ${view}">${body}</main>`;
}
function todayCard() {
  const t = LT.today(S), goal = +S.profile.daily, st = LT.streak(S), met = t.s >= goal, any = Object.keys(S.done).length;
  const past = any && !st && !t.s;
  return `<section class="today" aria-labelledby="td"><h2 id="td">Today</h2><p class="count"><b>${t.s}</b> ${t.s > goal ? `sessions (goal: ${goal})` : `of ${plural(goal, 'session')}`}</p>${marks(Math.min(t.s, goal), goal)}
    <p>${met ? 'Goal met. Anything more is a bonus.' : past ? 'Welcome back. Everything you’ve learned is still here.' : t.s ? 'Good start. One more when you’re ready.' : 'A lesson or a review both count.'}</p></section>`;
}
function reminder() {
  const s = S.settings; if (!s.reminders || reminderOff === LT.dayKey() || LT.today(S).s >= S.profile.daily) return '';
  const n = new Date(), hm = `${String(n.getHours()).padStart(2, '0')}:${String(n.getMinutes()).padStart(2, '0')}`; if (hm < s.remindAt) return '';
  return `<section class="note" aria-label="Reminder"><p><b>Time for some Spanish?</b> A short session is enough for today.</p><div class="row"><button class="btn small ghost" id="rm1" data-a="rlater">Not today</button><button class="btn small ghost" id="rm2" data-a="roff">Turn reminders off</button></div></section>`;
}
function learn() {
  const nx = LT.nextLesson(S), un = units[nx ? nx.unit : units.length - 1], dn = LT.unitDone(S, un), ses = S.session, due = LT.due(S).length, any = LT.seen(S).length;
  const hero = `<section class="hero"><div class="pic">${ART.scene(un.scene)}</div><div class="body"><h1 tabindex="-1">${es(un.title)}</h1><p>${un.goal}</p>
    <div class="prog">${marks(dn, un.lessons.length)}<span>${dn} of ${un.lessons.length} lessons done</span></div>
    ${ses ? `<button class="btn big sun" id="resume" data-a="resume"><span>Resume: ${esc(ses.title)}</span></button>` : nx ? `<button class="btn big sun" id="start" data-a="lesson" data-v="${nx.id}"><span>Start: ${nx.title}</span></button>` : `<p><b>You’ve finished all three units.</b> Reviews will keep your Spanish fresh.</p><button class="btn big sun" id="start" data-a="review" data-v="mix"><span>Start a mixed review</span></button>`}</div></section>`;
  const list = units.map((x, k) => {
    const d = LT.unitDone(S, x);
    return `<section class="unit" aria-labelledby="u-${x.id}"><header><h2 id="u-${x.id}">${es(x.title)}</h2><p>${x.theme}</p><span class="n">${d} of ${x.lessons.length} done</span></header><ol class="trail">${x.lessons.map(l => {
      const lx = LT.lessons.find(y => y.id === l.id), st = LT.lessonState(S, lx), here = nx?.id === l.id;
      const tag = here ? 'Next lesson' : st === 'done' ? 'Done' : st === 'open' ? 'Available' : 'Locked';
      const inner = `<span class="way">${here ? ic.here : st === 'done' ? ic.ok : st === 'open' ? ic.open : ic.lock}</span><span class="t"><b>${l.title}</b><small>${st === 'locked' ? 'Finish the lesson before it to open this one' : l.goal}</small></span><span class="tag">${tag}</span>`;
      return `<li class="${here ? 'here' : st}">${st === 'locked' ? `<div class="stop">${inner}</div>` : `<button class="stop" id="l-${l.id}" data-a="lesson" data-v="${l.id}">${inner}</button>`}</li>`;
    }).join('')}</ol>${d ? `<button class="btn small ghost" id="ur-${x.id}" data-a="review" data-v="unit:${x.id}"><span>Review ${es(x.title)} (optional)</span></button>` : ''}</section>`;
  }).join('');
  return `${reminder()}${hero}<div class="cols"><div class="side">${todayCard()}${any ? `<section class="due"><h2>Review</h2><p>${due ? `${plural(due, 'word or phrase', 'words and phrases')} ready to review.` : 'Nothing is due right now. You can still practice.'}</p><button class="btn small" id="duego" data-a="review" data-v="mix">Start a review</button></section>` : ''}</div>
    <div class="units">${list}<section class="later"><h2>Planned units</h2><p>These aren’t built yet: ${C.planned.map(p => p.toLowerCase()).join('; ')}.</p></section></div></div>`;
}
const status = id => { const w = S.words[id]; return w.miss ? 'Needs practice' : w.box >= 3 ? 'Well known' : 'Learning'; };
function practice() {
  const seen = LT.seen(S), due = LT.due(S).length, miss = LT.missed(S), first = LT.nextLesson(S);
  if (!seen.length) return `<h1 tabindex="-1">Practice</h1><section class="empty"><div class="spot">${ART.guide()}</div><p>Finish a lesson and its words will appear here to review.</p><button class="btn" id="start" data-a="lesson" data-v="${first.id}">Start: ${first.title}</button></section>`;
  const row = (mode, icon, t, d, n, off) => `<li><button class="stop" id="m-${mode.replace(':', '-')}" data-a="review" data-v="${mode}" ${off ? 'disabled' : ''}><span class="way">${icon}</span><span class="t"><b>${t}</b><small>${d}</small></span>${n ? `<span class="tag">${n}</span>` : ''}</button></li>`;
  const s = S.settings;
  return `<h1 tabindex="-1">Practice</h1><section class="call"><div><h2>${due ? `${plural(due, 'word or phrase', 'words and phrases')} ready to review` : 'You’re up to date'}</h2><p>${due ? 'A mixed review takes about four minutes.' : 'Nothing is due, but a refresh never hurts.'}</p><button class="btn sun" id="mix" data-a="review" data-v="mix">Start mixed review</button></div><div class="spot">${ART.guide()}</div></section>
  <h2>Choose what to practice</h2><ul class="rows">${row('missed', ic.practice, 'Words you missed', miss.length ? miss.slice(0, 3).map(i => es(W[i].es)).join(', ') : 'No recent misses. They’ll show up here.', miss.length || '', !miss.length)}${row('listen', ic.play, 'Listening', s.listening ? 'Hear Spanish and choose what was said' : 'Turned off in your profile', '', !s.listening)}${row('speak', ic.mic, 'Speaking and pronunciation', s.speaking ? 'Listen, then say it aloud' : 'Turned off in your profile', '', !s.speaking)}</ul>
  <h2>Review by topic</h2><ul class="rows">${units.map(x => { const n = seen.filter(i => units[LT.unitOf[i]] === x).length; return row('unit:' + x.id, ic.learn, es(x.title), n ? x.theme : 'Opens after your first lesson in this unit', n ? plural(n, 'word') : '', !n); }).join('')}</ul>
  <details class="how"><summary>How review decides what to show</summary><p>Anything you miss comes back in your next review. Each time you get a word right on the first try, the wait before you see it again grows: 1 day, then 2, 4, 8, 16 and 32. Every review task tells you why it’s there.</p></details>
  <h2>Your words and phrases</h2>${units.map(x => { const ids = seen.filter(i => units[LT.unitOf[i]] === x); return ids.length ? `<details class="wl"><summary>${es(x.title)} <span class="n">${ids.length}</span></summary><ul class="words">${ids.map(i => `<li>${sayBtn(W[i].es)}<span class="t"><b>${es(W[i].es)}</b><small>${esc(W[i].en)}</small></span><span class="tag">${status(i)}</span></li>`).join('')}</ul></details>` : ''; }).join('')}`;
}
function progress() {
  const st = LT.streak(S), dn = Object.keys(S.done).length, tot = LT.lessons.length, seen = LT.seen(S), known = LT.strong(S).length, now = new Date();
  const back = 21 + (now.getDay() + 6) % 7, cells = Array.from({ length: 28 }, (_, i) => LT.addDays(i - back));
  const all = Object.values(S.days).reduce((a, d) => ({ s: a.s + d.s, a: a.a + d.a, c: a.c + d.c }), { s: 0, a: 0, c: 0 });
  return `<h1 tabindex="-1">Progress</h1><section class="call"><div><h2>${dn ? `${dn} of ${tot} lessons done` : 'Your trail starts here'}</h2><p>${dn ? `You’ve met ${plural(seen.length, 'word or phrase', 'words and phrases')}${known ? ` and know ${known} of them well` : ''}.` : 'Finish a lesson to see your progress.'}</p>${bar(dn, tot, 'Course progress')}</div><div class="spot">${ART.guide()}</div></section>
  <h2>Units</h2><ul class="uprog">${units.map(x => { const d = LT.unitDone(S, x); return `<li><b>${es(x.title)}</b><span>${d} of ${x.lessons.length} lessons</span>${bar(d, x.lessons.length, x.title + ' progress')}</li>`; }).join('')}</ul>
  <h2>Practice days</h2><p>${st > 1 ? `${st} days in a row. ` : st ? 'You have a streak started. ' : ''}Missing a day never erases your lessons or words. Your course waits for you.</p>
  <div class="cal"><div class="wd" aria-hidden="true">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => `<span>${d}</span>`).join('')}</div><ul>${cells.map(d => { const k = LT.dayKey(d), n = S.days[k]?.s || 0, fut = d > now; return `<li class="${n ? 'y' : ''} ${k === LT.dayKey() ? 'now' : ''} ${fut ? 'fut' : ''}" aria-label="${d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}: ${fut ? 'upcoming' : n ? plural(n, 'session') : 'no practice'}"><span>${d.getDate()}</span>${n ? ic.ok : ''}</li>`; }).join('')}</ul></div>
  <dl class="nums"><div><dt>Sessions</dt><dd>${all.s}</dd></div><div><dt>Tasks answered</dt><dd>${all.a}</dd></div><div><dt>Right first time</dt><dd>${all.a ? Math.round(all.c / all.a * 100) + '%' : 'None yet'}</dd></div><div><dt>Longest streak</dt><dd>${plural(LT.bestStreak(S), 'day')}</dd></div></dl>
  ${S.settings.points ? `<h2>Milestones</h2><p>Just for fun. You can hide points and milestones in your profile.</p><ul class="miles">${LT.milestones(S).map(m => `<li class="${m.got ? 'y' : ''}"><span class="way">${m.got ? ic.ok : ic.open}</span><span class="t"><b>${esc(m.name)}</b><small>${m.how}</small></span><span class="tag">${m.got ? 'Reached' : `${m.now} of ${m.of}`}</span></li>`).join('')}</ul>` : ''}`;
}
const sw = (k, t, d) => `<label class="set"><span class="t"><b>${t}</b>${d ? `<small>${d}</small>` : ''}</span><input type="checkbox" role="switch" id="s-${k}" data-c="set" data-k="${k}" ${S.settings[k] ? 'checked' : ''}></label>`;
const sel = (id, where, k, t, set, d = '') => `<label class="set"><span class="t"><b>${t}</b>${d ? `<small>${d}</small>` : ''}</span><select id="${id}" data-c="${where}" data-k="${k}">${Object.entries(set).map(([v, n]) => `<option value="${v}" ${String((where === 'set' ? S.settings : S.profile)[k]) === v ? 'selected' : ''}>${n}</option>`).join('')}</select></label>`;
const names = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v[0]]));
function profile() {
  const s = S.settings;
  return `<h1 tabindex="-1">Profile</h1><div class="sets">
  <section><h2>You and your goals</h2><label class="set"><span class="t"><b>Name</b><small>Optional. Used on your lesson summaries.</small></span><input type="text" id="p-name" data-c="prof" data-k="name" maxlength="30" autocomplete="off" value="${esc(S.profile.name)}"></label>
    ${sel('p-goal', 'prof', 'goal', 'Learning for', names(GOALS))}${sel('p-level', 'prof', 'level', 'Experience', names(LEVELS))}${sel('p-daily', 'prof', 'daily', 'Daily goal', names(DAILY))}<div class="set"><span class="t"><b>Course</b><small>${C.variety}</small></span><span class="val">Spanish</span></div></section>
  <section><h2>Reminders</h2>${sw('reminders', 'Remind me to practice', 'This version shows the reminder inside LinguaTrail. It can’t send alerts to your phone.')}${s.reminders ? `<label class="set"><span class="t"><b>Remind me after</b></span><input type="time" id="s-remindAt" data-c="set" data-k="remindAt" value="${s.remindAt}"></label>` : ''}</section>
  <section><h2>Sound and speaking</h2>${sw('sfx', 'Feedback sounds', 'Short tones after each answer')}${sel('s-rate', 'set', 'rate', 'Spanish voice speed', { 1: 'Normal', 0.85: 'A little slower', 0.7: 'Slow' })}${sw('listening', 'Listening tasks', 'When off, you’ll read instead')}${sw('speaking', 'Speaking tasks', 'You can also skip any one of them')}</section>
  <section><h2>Reading and accessibility</h2>${sel('s-text', 'set', 'text', 'Text size', { s: 'Small', m: 'Medium', l: 'Large', xl: 'Extra large' })}${sel('s-motion', 'set', 'motion', 'Motion', { auto: 'Follow my device', less: 'Reduced' })}${sw('contrast', 'Higher contrast')}${sw('hints', 'Pronunciation hints', 'Shows spellings like KOH-moh ehs-TAHS')}</section>
  <section><h2>Encouragement</h2>${sw('points', 'Points, streak and milestones', 'Your course works the same with this off')}</section>
  <section><h2>Privacy and account</h2><p>There’s no LinguaTrail account in this version. ${saveOk ? 'Your progress is saved in this browser only.' : 'This browser is blocking storage, so progress will be lost when you close the page.'} It includes your name if you add one, your answers and your settings.</p><p>When you speak, your browser’s speech service turns your voice into text to check it. Some browsers send the audio to their maker to do this. LinguaTrail doesn’t save recordings.</p>
    <div class="row"><button class="btn small ghost" id="copy" data-a="copy">Copy my data</button><button class="btn small ghost warn" id="erase" data-a="erase">Erase my progress</button></div></section></div>`;
}

/* ---------- a session: lesson, review or placement check ---------- */
const TITLE = { choose: 'What does this mean?', listen: 'What did you hear?', fill: 'Choose the missing word', build: 'Put the words in order', read: 'Read, then answer', type: 'Type this in Spanish', speak: 'Say this aloud', match: 'Match each pair' };
const cur = () => S.session.q[S.session.pos];
const full = t => t.t === 'fill' ? t.text.replace('___', t.opts.find(o => o.ok).x) : t.t === 'build' ? t.es : t.t === 'match' || t.t === 'read' ? '' : W[t.i].es;
const meaning = t => t.t === 'fill' || t.t === 'build' ? t.en : W[t.i]?.en;
const hint = id => S.settings.hints ? `<small class="hint">${W[id].say}</small>` : '';
const radios = (t, lang) => `<fieldset class="opts" ${u.res ? 'disabled' : ''}><legend class="sr">${t.q ? esc(t.q) : TITLE[t.t]}</legend>${t.opts.map((o, k) => { const c = u.res ? (o.ok ? 'good' : u.sel === k ? 'bad' : '') : ''; return `<label class="opt ${c}"><input type="radio" name="opt" id="o${k}" value="${k}" data-c="opt" ${u.sel === k ? 'checked' : ''}><span class="x">${lang === 'es' ? es(o.x) : esc(o.x)}</span>${c === 'good' ? `<span class="tag">${ic.ok}Correct</span>` : c === 'bad' ? `<span class="tag">${ic.no}Your answer</span>` : ''}</label>`; }).join('')}</fieldset>`;
const noAudio = t => `<p id="noaudio" class="help" hidden>Audio isn’t playing on this device.${t ? ' You can read this one instead.' : ''}</p>`;

function taskBody(t) {
  const w = W[Array.isArray(t.i) ? t.i[0] : t.i];
  switch (t.t) {
    case 'choose': return `<div class="ask"><p class="big">${es(w.es)}</p>${hint(t.i)}<div class="row">${sayBtn(w.es, 'Listen')}</div></div>${noAudio()}${radios(t)}`;
    case 'listen': return `<div class="ask hear">${sayBtn(w.es, 'Play', 'huge').replace(/aria-label="[^"]*"/, 'aria-label="Play the Spanish"')}<button type="button" class="say" id="slow" data-a="slow">${ic.play}<span>Play slowly</span></button></div>${noAudio(1)}${radios(t, 'es')}${u.res ? '' : `<button class="link" id="swap" data-a="swap">I can’t listen now</button>`}`;
    case 'fill': { const [a, b] = t.text.split('___'), pickd = u.res ? t.opts.find(o => o.ok).x : u.sel != null ? t.opts[u.sel].x : ''; return `<div class="ask"><p class="big" lang="es">${esc(a)}<span class="gap" id="gap">${pickd ? esc(pickd) : '<span class="sr">blank</span>'}</span>${esc(b)}</p><p class="en">${esc(t.en)}</p></div>${radios(t, 'es')}`; }
    case 'build': return `<div class="ask"><p class="big en">${esc(t.en)}</p></div><div class="line" role="group" aria-label="Your sentence">${u.put.length ? u.put.map((k, n) => `<button class="tile" id="put${k}" lang="es" data-a="unput" data-v="${n}" ${u.res ? 'disabled' : ''} aria-label="${esc(t.tiles[k])}, remove">${esc(t.tiles[k])}</button>`).join('') : '<span class="ph">Tap words to build the sentence</span>'}</div><div class="tiles" role="group" aria-label="Words to use">${t.tiles.map((x, k) => `<button class="tile" id="tile${k}" lang="es" data-a="put" data-v="${k}" ${u.put.includes(k) || u.res ? 'disabled' : ''}>${esc(x)}</button>`).join('')}</div>`;
    case 'read': return `<ul class="talk">${t.lines.map(([who, a, b]) => `<li>${sayBtn(a)}<div><small>${esc(who)}</small><p>${es(a)}</p>${u.res || u.tr ? `<p class="en">${esc(b)}</p>` : ''}</div></li>`).join('')}</ul>${noAudio()}${u.res || u.tr ? '' : `<button class="link" id="tr" data-a="tr">Show English</button>`}<p class="q">${esc(t.q)}</p>${radios(t)}`;
    case 'type': return `<div class="ask"><p class="big en">${esc(w.en)}</p></div><label class="field" for="typed">Your answer in Spanish</label><input type="text" id="typed" lang="es" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" value="${esc(u.typed || '')}" ${u.res ? 'readonly' : ''}><div class="keys" role="group" aria-label="Spanish letters">${[...'áéíóúñ¿¡'].map((c, k) => `<button id="k${k}" data-a="key" data-v="${c}" ${u.res ? 'disabled' : ''} aria-label="Insert ${c}">${c}</button>`).join('')}</div>`;
    case 'speak': { const can = AUDIO.canHear(); return `<div class="ask"><p class="big">${es(w.es)}</p>${hint(t.i)}<p class="en">${esc(w.en)}</p><div class="row">${sayBtn(w.es, 'Listen')}<button type="button" class="say" id="slow" data-a="slow">${ic.play}<span>Slowly</span></button></div></div>${noAudio()}
      ${u.res ? '' : can ? `<button class="mic ${u.hearing ? 'on' : ''}" id="mic" data-a="mic" aria-pressed="${!!u.hearing}">${ic.mic}<span>${u.hearing ? 'Listening. Tap when finished' : u.tries ? 'Try again' : 'Tap and speak'}</span></button>` : `<p class="help">Your voice can’t be checked on this device. Listen, say it aloud, then compare it with the recording.</p>`}${u.msg ? `<p class="help">${u.msg}</p>` : ''}`; }
    case 'match': { const col = (ids, side) => `<ul>${ids.map(i => { const d = u.got.includes(i), n = u.got.indexOf(i) + 1, on = u.first?.[0] === side && u.first[1] === i, bad = u.bad?.[side] === i; return `<li><button class="pair ${d ? 'good' : bad ? 'bad' : ''}" id="${side}-${i}" data-a="pair" data-side="${side}" data-v="${i}" aria-pressed="${on}" ${d || u.res ? 'disabled' : ''}><span class="x">${side === 'l' ? es(W[i].es) : esc(W[i].en)}</span>${d ? `<span class="pn">${ic.ok}<span class="sr">Matched, pair </span>${n}</span>` : bad ? `<span class="pn">${ic.no}<span class="sr">Not a pair</span></span>` : ''}</button></li>`; }).join('')}</ul>`; return `<div class="match">${col(t.left, 'l')}${col(t.right, 'r')}</div>`; }
  }
}
function canCheck(t) { return t.t === 'type' ? !!(u.typed || '').trim() : t.t === 'build' ? u.put.length > 0 : u.sel != null; }
function feedback(t) {
  const r = u.res, sp = full(t), w = W[Array.isArray(t.i) ? null : t.i], why = [r.msg, t.why || (w && !['fill', 'read', 'build'].includes(t.t) ? w.note : '') || (t.t === 'build' && t.es === w.es ? w.note : '')].filter(Boolean);
  return `<div class="fb ${r.skip ? 'passed' : r.ok ? 'good' : 'bad'}"><h2>${r.skip ? '' : r.ok ? ic.ok : ic.no}${r.title}</h2>${sp ? `<p class="ans">${r.ok || r.skip ? '' : 'Answer: '}${es(sp)}<span class="en"> ${esc(meaning(t))}</span></p>` : ''}${t.t === 'read' && !r.ok ? `<p class="ans">Answer: ${esc(t.opts.find(o => o.ok).x)}</p>` : ''}${why.map(x => `<p>${esc(x)}</p>`).join('')}<div class="row">${sp ? sayBtn(sp, 'Listen') : ''}<button class="btn" id="cont" data-a="cont">Continue</button></div></div>`;
}
function sessionView() {
  const s = S.session, n = s.q.length;
  if (s.phase === 'words') {
    const l = LT.lesson(s.id);
    return `<header class="stop-top"><button class="icon" id="quit" data-a="quit" aria-label="Leave the lesson. Your place is saved.">${ic.close}</button><span>${es(units[l.unit].title)}</span></header><main id="main" class="task"><h1 tabindex="-1">${l.title}</h1><p>${l.goal}. Listen to each phrase before you start.</p><ul class="words intro">${l.words.map(i => `<li>${sayBtn(W[i].es)}<span class="t"><b>${es(W[i].es)}</b>${hint(i)}<small>${esc(W[i].en)}</small></span></li>`).join('')}</ul>${noAudio()}<section class="tip"><h2>${esc(l.tip.title)}</h2><p>${esc(l.tip.body)}</p>${l.tip.pairs ? `<ul>${l.tip.pairs.map(([a, b]) => `<li><b>${es(a)}</b> ${esc(b)}</li>`).join('')}</ul>` : ''}</section></main><footer class="dock"><div class="in"><button class="btn big" id="cont" data-a="gotasks">Begin practice</button></div></footer>`;
  }
  if (s.phase === 'done') return summary();
  const t = cur(), ready = canCheck(t);
  const act = u.res ? feedback(t) : t.t === 'match' ? '<div class="in"><p class="help">Tap a Spanish phrase, then its meaning.</p></div>' : t.t === 'speak' ? `<div class="in two"><button class="btn ghost" id="skip" data-a="skipspeak">Skip speaking</button>${AUDIO.canHear() ? '' : `<button class="btn" id="said" data-a="said">I said it</button>`}</div>` : `<div class="in two"><button class="btn ghost" id="idk" data-a="idk">Show me</button><button class="btn" id="check" data-a="check" ${ready ? '' : 'disabled'}>Check</button></div>`;
  return `<header class="stop-top"><button class="icon" id="quit" data-a="quit" aria-label="${s.kind === 'placement' ? 'Stop the check' : 'Leave. Your place is saved.'}">${ic.close}</button>${bar(s.pos + (u.res ? 1 : 0), n, 'Session progress')}<span class="num">${s.pos + 1} of ${n}</span></header>
  <main id="main" class="task t-${t.t}">${t.note ? `<p class="why">${ic.practice}<span><b>Review.</b> ${esc(t.note)}</span></p>` : ''}<h1 tabindex="-1">${TITLE[t.t]}</h1>${taskBody(t)}</main><footer class="dock ${u.res ? 'has' : ''}">${act}</footer>`;
}
function summary() {
  const s = S.session || sum.s, x = sum, me = S.profile.name.trim(), nx = LT.nextLesson(S), pts = S.settings.points;
  return `<main id="main" class="sum"><div class="pic"><div class="spot">${ART.guide()}</div></div><div class="body"><h1 tabindex="-1">${s.kind === 'lesson' ? 'Lesson complete' : 'Review complete'}${me ? `, ${esc(me)}` : ''}</h1><p>${esc(s.title)}. ${s.total ? `${s.right} of ${s.total} right on the first try.` : 'You practiced aloud.'}</p>
  ${pts ? `<dl class="nums"><div><dt>Points</dt><dd>+${x.pts}</dd></div><div><dt>Days in a row</dt><dd>${LT.streak(S)}</dd></div><div><dt>Sessions today</dt><dd>${LT.today(S).s}</dd></div></dl>` : ''}
  ${x.miles.length ? `<p class="mile">${ic.ok}<span><b>Milestone reached:</b> ${x.miles.map(esc).join(', ')}</span></p>` : ''}
  ${s.kind === 'lesson' ? `<div class="uline"><b>${es(units[x.unit].title)}</b> <span>${LT.unitDone(S, units[x.unit])} of ${units[x.unit].lessons.length} lessons</span>${bar(LT.unitDone(S, units[x.unit]), units[x.unit].lessons.length, 'Unit progress')}</div>` : ''}
  ${s.missed.length ? `<h2>Coming back soon</h2><p>You missed these, so they’ll be in your next review.</p><ul class="words">${s.missed.map(i => `<li>${sayBtn(W[i].es)}<span class="t"><b>${es(W[i].es)}</b><small>${esc(W[i].en)}</small></span></li>`).join('')}</ul>` : `<p>Nothing missed. ${s.kind === 'lesson' ? 'You’ll see these words again tomorrow.' : 'The wait before you see these again just got longer.'}</p>`}
  <div class="foot">${s.missed.length ? `<button class="btn big" id="next" data-a="review" data-v="missed">Practice missed words</button>` : nx ? `<button class="btn big" id="next" data-a="lesson" data-v="${nx.id}">Next: ${nx.title}</button>` : ''}<button class="btn ghost" id="home" data-a="home">Back to ${TABS[view]}</button></div></div></main>`;
}

function newTask() {
  AUDIO.stop(); const s = S.session, t = cur(); u = { sel: null, put: [], got: [], wrong: [], typed: '' };
  if (t.t === 'listen' && (!S.settings.listening || (AUDIO.settled() && !AUDIO.canSay()))) s.q[s.pos] = LT.swapListen(t);
}
function autoplay() { const t = S.session?.phase === 'task' && cur(); if (inSession && t && t.t === 'listen' && !u.res) speak(W[t.i].es, undefined, true); }
function begin(s) { S.session = s; inSession = true; if (s.phase === 'task') newTask(); save(); render(1); autoplay(); }

/* Ends the current task: gives credit, plans the repeat and shows feedback. */
function settle(ok, o = {}) {
  const s = S.session, t = cur(), ids = [].concat(t.i), first = !t.again;
  AUDIO.stop();
  const good = ['That’s right', 'Right way', 'Well done', 'You’ve got it'], bad = ['Not quite', 'Close, but not this one', 'Good try'];
  const pickOne = a => a[s.pos % a.length];
  u.res = { ok, skip: !!o.skip, msg: o.msg || '', title: o.title || (ok ? pickOne(good) : pickOne(bad)) };
  s.checked = true;
  if (s.kind === 'placement') s.got.push({ unit: t.unit, ok });
  else if (!o.skip) {
    if (first) {
      ids.forEach(i => LT.record(S, i, t.t === 'match' ? !u.wrong.includes(i) : ok));
      s.total++; if (ok) s.right++; LT.log(S, { a: 1, c: ok ? 1 : 0 });
      const m = t.t === 'match' ? u.wrong : ok ? [] : ids; m.forEach(i => s.missed.includes(i) || s.missed.push(i));
    }
    if (!ok && first && t.t !== 'match') s.q.push({ ...t, ...(t.opts ? { opts: [...t.opts].reverse() } : {}), again: 1, note: 'You missed this a moment ago, so here it is again.' });
  }
  if (S.settings.sfx && !o.skip) AUDIO.chime(ok);
  save(); render();
  const sp = full(t); tell(`${u.res.title}. ${sp && !ok ? 'Answer: ' + sp + '. ' + meaning(t) + '.' : ''} ${u.res.msg}`);
  $('#cont')?.focus({ preventScroll: true });
}
function check() {
  const t = cur();
  if (t.t === 'type') { const r = LT.checkTyped(u.typed, t.i), ok = r.kind !== 'no'; return settle(ok, { msg: r.kind === 'accent' ? `Watch the accents: ${r.as}` : r.kind === 'typo' ? `One letter was off. It’s spelled ${r.as}` : r.kind === 'exact' && r.as !== W[t.i].es ? 'Your answer works too. Here is the version from the lesson.' : '' }); }
  if (t.t === 'build') return settle(u.put.map(k => t.tiles[k]).join(' ') === t.answer.join(' '));
  settle(!!t.opts[u.sel].ok);
}
function advance() {
  const s = S.session; s.checked = false; s.pos++;
  if (s.pos < s.q.length) { newTask(); save(); render(1); return autoplay(); }
  if (s.kind === 'placement') { S.startUnit = LT.placementUnit(s.got); S.session = null; inSession = false; ob = 'preview'; save(); return render(1); }
  finish();
}
function finish() {
  const s = S.session, before = LT.milestones(S).filter(m => m.got).map(m => m.id), pts = (s.kind === 'lesson' ? 10 : 5) + s.right;
  if (s.kind === 'lesson') {
    const p = S.done[s.id], best = s.total ? Math.round(s.right / s.total * 100) : 100; S.done[s.id] = { n: (p?.n || 0) + 1, best: Math.max(best, p?.best || 0), at: Date.now() };
    LT.lesson(s.id).words.forEach(i => S.words[i] ||= { box: 0, due: +LT.addDays(1), last: Date.now(), seen: 0, miss: 0, missAt: 0, up: '' });
  } else S.reviews++;
  LT.log(S, { s: 1, p: pts });
  sum = { s: { ...s, phase: 'done' }, pts, unit: s.kind === 'lesson' ? LT.lesson(s.id).unit : 0, miles: LT.milestones(S).filter(m => m.got && !before.includes(m.id)).map(m => m.name) };
  S.session = null; save(); render(1); tell(`${s.kind === 'lesson' ? 'Lesson' : 'Review'} complete. ${s.right} of ${s.total} right on the first try.`);
}
async function mic() {
  if (u.hearing) return AUDIO.stopHearing();
  const mine = u, t = cur(); AUDIO.stop(); const p = AUDIO.hear(); u.hearing = 1; u.msg = ''; render(); tell('Listening');
  try {
    const heard = await p; if (mine !== u) return; u.hearing = 0;
    const best = Math.max(...heard.map(h => LT.checkSpoken(h, t.i)));
    if (best >= .6) return settle(true, { title: best === 1 ? 'Clear and correct' : 'Understood', msg: best === 1 ? '' : `Heard: “${heard[0]}”` });
    u.tries = (u.tries || 0) + 1; u.msg = `Heard: “${esc(heard[0])}”. Listen once more, then try again. You can also skip.`;
  } catch (e) {
    if (mine !== u) return; u.hearing = 0; u.tries = (u.tries || 0) + 1;
    u.msg = e.message === 'quiet' ? 'Nothing was heard. Move closer to the microphone and try again.' : e.message === 'retry' ? 'That didn’t start. Tap again to use a different voice check.' : '';
  }
  render(); if (u.msg) tell(u.msg);
}

/* ---------- render ---------- */
function render(fresh) {
  const id = document.activeElement?.id; nid = 0;
  document.body.className = inSession ? 'in-s' : !S.onboarded ? 'in-ob' : 'in-m';
  app.innerHTML = inSession ? (S.session ? sessionView() : summary()) : !S.onboarded ? onboarding() : shell({ learn, practice, progress, profile }[view]());
  if (fresh) { scrollTo(0, 0); const h = $('#main h1'); h?.focus({ preventScroll: true }); if (inSession && S.session?.phase === 'task' && cur().t === 'type') $('#typed')?.focus({ preventScroll: true }); }
  else if (id) document.getElementById(id)?.focus({ preventScroll: true });
}
function ask(title, body, yes, act, cls = '') {
  dlg.innerHTML = `<h2 id="dlg-t">${title}</h2><p>${body}</p><div class="row"><button class="btn ghost" id="d-no" data-a="dno">Cancel</button><button class="btn ${cls}" id="d-yes" data-a="${act}">${yes}</button></div>`; dlg.showModal(); $('#d-no').focus();
}

const go = v => { view = v; inSession = false; AUDIO.stop(); try { history.replaceState(null, '', '#' + v); } catch {} render(1); };
const A = {
  ob: v => { ob = v; save(); render(1); },
  placement: () => begin(LT.startPlacement()),
  begin: () => { S.onboarded = true; A.lesson(LT.nextLesson(S).id); },
  from0: () => { S.startUnit = 0; S.onboarded = true; A.lesson(LT.nextLesson(S).id); },
  lookaround: () => { S.onboarded = true; save(); go('learn'); },
  tab: go, home: () => go(view),
  lesson: v => begin(LT.startLesson(S, v)),
  review: v => { const r = LT.startReview(S, v); if (r) begin(r); },
  resume: () => { inSession = true; const s = S.session; if (s.phase === 'task') { if (s.checked) return advance(); newTask(); } render(1); autoplay(); },
  gotasks: () => { S.session.phase = 'task'; newTask(); save(); render(1); autoplay(); },
  quit: () => { AUDIO.stop(); inSession = false; if (S.session.kind === 'placement') { S.session = null; ob = 'check'; } save(); render(1); },
  say: (v, b) => speak(b.dataset.say), slow: () => speak(W[cur().i].es, .7),
  swap: () => { S.session.q[S.session.pos] = LT.swapListen(cur()); newTask(); save(); render(1); },
  tr: () => { u.tr = 1; render(); $('#o0')?.focus(); },
  check, cont: advance, idk: () => settle(false, { title: 'Here’s the answer' }),
  put: v => { u.put.push(+v); render(); if ($('#tile' + v)?.disabled) [...document.querySelectorAll('.tiles .tile:not(:disabled)')][0]?.focus(); tell(u.put.map(k => cur().tiles[k]).join(' ')); },
  unput: v => { const [k] = u.put.splice(+v, 1); render(); $('#tile' + k)?.focus(); },
  key: v => { const f = $('#typed'), a = f.selectionStart ?? f.value.length; f.setRangeText(v, a, f.selectionEnd ?? a, 'end'); u.typed = f.value; $('#check').disabled = !f.value.trim(); f.focus(); },
  mic, skipspeak: () => { AUDIO.stopHearing(); settle(true, { skip: 1, title: 'Skipped', msg: 'No problem. This doesn’t affect your progress.' }); },
  said: () => settle(true, { skip: 1, title: 'Nice work speaking up', msg: 'Play it once more and compare.' }),
  pair: (v, b) => {
    const side = b.dataset.side, f = u.first; u.bad = null;
    if (side === 'l') speak(W[v].es, undefined, true);
    if (!f || f[0] === side) { u.first = f && f[1] === v ? null : [side, v]; return render(); }
    u.first = null;
    if (f[1] === v) { u.got.push(v); if (u.got.length === cur().i.length) return settle(!u.wrong.length, { title: u.wrong.length ? 'All matched' : '', msg: u.wrong.length ? `Worth another look: ${u.wrong.map(i => `${W[i].es} (${W[i].en})`).join(', ')}` : '' }); render(); tell('Matched'); document.querySelector('.match ul:first-child .pair:not(:disabled)')?.focus(); }
    else { const sp = side === 'l' ? v : f[1]; if (!u.wrong.includes(sp)) u.wrong.push(sp); u.bad = { [side]: v, [f[0]]: f[1] }; render(); tell('Not a pair. Try again.'); }
  },
  rlater: () => { reminderOff = LT.dayKey(); render(1); }, roff: () => { S.settings.reminders = false; save(); render(1); },
  copy: async (v, b) => { try { await navigator.clipboard.writeText(JSON.stringify({ ...S, session: undefined }, null, 2)); b.textContent = 'Copied'; tell('Your data is copied.'); } catch { b.textContent = 'Copying is blocked here'; } },
  erase: () => ask('Erase all your progress?', 'This removes your lessons, words, streak, points and settings. It can’t be undone.', 'Erase progress', 'eraseyes', 'danger'),
  eraseyes: () => { dlg.close(); S = LT.fresh(); S.reset = Date.now(); view = 'learn'; ob = 'welcome'; inSession = false; look(); save(); render(1); },
  dno: () => dlg.close()
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) A[b.dataset.a](b.dataset.v, b); });
document.addEventListener('change', e => {
  const x = e.target, k = x.dataset.k, v = x.type === 'checkbox' ? x.checked : x.value;
  switch (x.dataset.c) {
    case 'level': S.profile.level = v; if (v === 'returning') S.settings.hints = false; else S.settings.hints = true; save(); $('#next').disabled = false; break;
    case 'goal': S.profile.goal = v; save(); $('#next').disabled = false; break;
    case 'daily': S.profile.daily = +v; save(); break;
    case 'opt': u.sel = +v; $('#check').disabled = false; if (cur().t === 'fill') $('#gap').textContent = cur().opts[u.sel].x; break;
    case 'set': S.settings[k] = k === 'rate' ? +v : v; save(); look(); if (k === 'reminders' || k === 'points') render(); break;
    case 'prof': S.profile[k] = k === 'daily' ? +v : v; save(); break;
  }
});
document.addEventListener('input', e => { if (e.target.id === 'typed') { u.typed = e.target.value; $('#check').disabled = !u.typed.trim(); } });
document.addEventListener('keydown', e => {
  if (!inSession || !S.session || S.session.phase !== 'task' || dlg.open || e.metaKey || e.ctrlKey || e.altKey) return;
  const x = e.target, t = cur(), inText = x.id === 'typed';
  if (e.key === 'Enter' && x.tagName !== 'BUTTON') { e.preventDefault(); if (u.res) advance(); else if (!['match', 'speak'].includes(t.t) && canCheck(t)) check(); }
  else if (!inText && !u.res && t.opts && /^[1-4]$/.test(e.key)) { const r = $('#o' + (e.key - 1)); if (r) { r.click(); r.focus(); } }
  else if (!u.res && t.t === 'build' && e.key === 'Backspace' && u.put.length) { e.preventDefault(); A.unput(u.put.length - 1); }
});
addEventListener('hashchange', () => { const h = location.hash.slice(1); if (TABS[h] && S.onboarded && !inSession && h !== view) go(h); });
setInterval(() => { if (!inSession && S.onboarded && view === 'learn' && reminder() && !$('.note')) render(); }, 60000);

/* ---------- start ---------- */
function start(d = {}) {
  const h = location.hash.slice(1); if (TABS[h]) view = h;
  if (d.view) { view = d.view; ob = d.ob; u = d.u || {}; sum = d.sum; inSession = d.inSession && !!(S.session || sum); }
  look(); render();
  AUDIO.ready.then(() => { const t = inSession && S.session?.phase === 'task' && cur(); if (t && !u.res && (t.t === 'speak' || (t.t === 'listen' && !AUDIO.canSay()))) { if (t.t === 'listen') newTask(); render(); } });
}
start();
}
