{
'use strict';

/* ---------- data ---------- */
const EX = window.EXERCISES || [];
const BY = new Map(EX.map(e => [e.slug, e]));
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const cap = s => s ? s[0].toUpperCase() + s.slice(1) : '';
const uniq = (arr) => [...new Set(arr)];
const count = key => { const m = new Map(); EX.forEach(e => (e[key] || []).forEach(v => m.set(v, (m.get(v) || 0) + 1))); return [...m].sort((a, b) => b[1] - a[1]).map(x => x[0]); };

const MUSCLES = count('primaryMuscles');
const EQUIP = count('equipment');
const PATTERNS = count('movementPattern');
const LEVELS = ['beginner', 'intermediate', 'advanced'];

// exercises logged in seconds instead of reps
const isTime = e => !!e && (e.forceType === 'static' || (e.movementPattern || []).some(p => ['Cardio', 'Stretch', 'Mobility'].includes(p)));

/* ---------- storage ---------- */
const KEY = 'liftlog:v1';
// Generic program templates: [program, [[day, [[slug, sets, reps, repsHi, rest(sec)]...]]...]]
const TEMPLATES = [
  ['Push / Pull / Legs', 'Three days, each hitting one movement type. Run it 3 or 6 days a week.', [
    ['Push day', [['barbell-bench-press', 4, 6, 8, 150], ['barbell-incline-bench-press', 3, 8, 10, 120], ['barbell-overhead-press', 3, 6, 8, 120], ['dumbbell-lateral-raise', 3, 12, 15, 60], ['cable-rope-pushdown', 3, 10, 12, 60]]],
    ['Pull day', [['barbell-deadlift', 3, 5, 5, 180], ['pull-ups', 3, 6, 10, 120], ['barbell-bent-over-row', 3, 8, 10, 120], ['cable-seated-rope-face-pull', 3, 12, 15, 60], ['barbell-curl', 3, 8, 12, 60], ['dumbbell-hammer-curl', 3, 10, 12, 60]]],
    ['Leg day', [['barbell-squat', 4, 5, 8, 180], ['barbell-romanian-deadlift', 3, 8, 10, 120], ['barbell-walking-lunge', 3, 10, 12, 90], ['machine-leg-extension', 3, 12, 15, 60], ['lying-leg-curl', 3, 10, 12, 60], ['calf-raise-seated', 3, 12, 15, 60]]],
  ]],
  ['Upper / Lower', 'Four days: two upper-body, two lower-body sessions a week.', [
    ['Upper A', [['barbell-bench-press', 4, 5, 8, 150], ['barbell-bent-over-row', 4, 6, 10, 120], ['barbell-overhead-press', 3, 8, 10, 120], ['lat-pulldown', 3, 10, 12, 90], ['barbell-curl', 2, 10, 12, 60], ['cable-rope-pushdown', 2, 10, 12, 60]]],
    ['Lower A', [['barbell-squat', 4, 5, 8, 180], ['barbell-romanian-deadlift', 3, 8, 10, 120], ['machine-leg-press', 3, 10, 12, 90], ['lying-leg-curl', 3, 10, 12, 60], ['standing-calf-raise-machine', 4, 10, 15, 60]]],
    ['Upper B', [['dumbbell-bench-press', 4, 8, 10, 120], ['pull-ups', 4, 6, 10, 120], ['dumbbell-lateral-raise', 3, 12, 15, 60], ['machine-seated-cable-row', 3, 10, 12, 90], ['dumbbell-hammer-curl', 3, 10, 12, 60], ['ez-bar-skullcrusher', 3, 10, 12, 60]]],
    ['Lower B', [['barbell-deadlift', 3, 3, 5, 180], ['bulgarian-split-squat', 3, 8, 10, 90], ['barbell-hip-thrust', 3, 8, 12, 90], ['machine-leg-extension', 3, 12, 15, 60], ['hanging-leg-raise', 3, 10, 15, 60]]],
  ]],
  ['Full body', 'Three full-body sessions a week. Good for beginners or busy weeks.', [
    ['Full body A', [['barbell-squat', 3, 5, 8, 150], ['barbell-bench-press', 3, 5, 8, 150], ['barbell-bent-over-row', 3, 8, 10, 120], ['dumbbell-lateral-raise', 2, 12, 15, 60], ['front-plank', 3, 30, 45, 45]]],
    ['Full body B', [['barbell-deadlift', 3, 3, 5, 180], ['barbell-overhead-press', 3, 6, 8, 120], ['pull-ups', 3, 6, 10, 120], ['dumbbell-goblet-squat', 2, 10, 12, 90], ['barbell-curl', 2, 10, 12, 60]]],
    ['Full body C', [['barbell-romanian-deadlift', 3, 8, 10, 120], ['dumbbell-bench-press', 3, 8, 12, 90], ['lat-pulldown', 3, 10, 12, 90], ['barbell-walking-lunge', 2, 10, 12, 90], ['cable-rope-pushdown', 2, 10, 12, 60]]],
  ]],
];
// Athletic build: full-body kettlebell program. [slug, sets, reps, repsHi, rest, note]
const ATHLETIC = ['Athletic kettlebell', 'Three full-body days built on explosive hinges, presses, loaded carries and single-side work, for power, conditioning and a lean, athletic build. Train them on non-consecutive days; add bell weight once you hit the top of every rep range.', [
  ['Day A · Power', [
    ['kettlebell-halo', 2, 20, 30, 30, 'Warm-up. Slow circles, switch direction each set.'],
    ['kettlebell-swing', 5, 15, null, 60, 'Snap the hips; the bell floats to chest height. Arms are just hooks.'],
    ['double-kettlebell-clean-and-press', 4, 5, 6, 90, 'Clean to the rack, brace, press straight up. Lower under control.'],
    ['kettlebell-goblet-squat', 4, 8, 10, 90, '3 s down, drive up fast.'],
    ['kettlebell-renegade-rows', 3, 6, 8, 75, 'Per side. Feet wide, hips stay square.'],
    ['kettlebell-farmers-carry', 3, 40, 60, 60, 'Seconds. Heavy bells, tall posture, short quick steps.'],
  ]],
  ['Day B · Strength', [
    ['kettlebell-turkish-get-up', 3, 2, 3, 60, 'Per side. Eyes on the bell, move slowly.'],
    ['kettlebell-romanian-deadlift', 4, 8, 10, 90, 'Push the hips back, flat back, feel the hamstrings stretch.'],
    ['kettlebell-push-press', 4, 5, 6, 90, 'Per side. Quick dip, drive with the legs, lock out overhead.'],
    ['kettlebell-walking-lunges', 3, 10, 12, 75, 'Per leg.'],
    ['kettlebell-single-arm-row', 3, 10, 12, 60, 'Per side. Pull the elbow to the hip.'],
    ['kettlebell-windmill', 2, 5, null, 45, 'Per side. Light bell, slow and controlled.'],
    ['kettlebell-suitcase-carry', 3, 30, 45, 60, 'Seconds per side. Don\'t lean toward the bell.'],
  ]],
  ['Day C · Conditioning', [
    ['kettlebell-swing', 10, 10, null, 45, 'Every minute on the minute: 10 hard swings, rest the rest of the minute.'],
    ['kettlebell-thruster', 4, 8, null, 75, 'Squat and press in one smooth move.'],
    ['kettlebell-gorilla-row', 3, 8, 10, 60, 'Per side, alternating.'],
    ['kettlebell-sumo-deadlift', 3, 12, null, 60],
    ['plyometric-kettlebell-push-up', 3, 6, 8, 60, 'Explode off the floor; step down to regular push-ups if form slips.'],
    ['kettlebell-hip-thrust', 3, 12, 15, 45, 'Pause 1 s at the top.'],
    ['kettlebell-farmers-carry', 2, 45, 60, 60, 'Seconds. Finisher.'],
  ]],
]];
TEMPLATES.push(ATHLETIC);
function fromTemplate(t, starter) {
  const [program, , days] = t;
  return days.map(([name, items]) => ({
    id: uid(), name, program, starter: !!starter,
    items: items.filter(i => BY.has(i[0])).map(([slug, sets, reps, repsHi, rest, note]) => ({ slug, sets, reps, repsHi, rest, warm: 0, rpe: '', note: note || '' })),
  }));
}
function fresh() {
  return {
    v: 1, settings: { unit: 'kg', bw: 70, rest: 90 }, favs: [], history: [], active: null, nextDay: {},
    routines: fromTemplate(TEMPLATES[0], true),
  };
}
let S;
try { S = JSON.parse(localStorage.getItem(KEY)) || fresh(); } catch { S = fresh(); }
S = Object.assign(fresh(), S);
S.settings = Object.assign({ unit: 'kg', bw: 70, rest: 90 }, S.settings);
S.nextDay = S.nextDay || {};
let saveWarned = false;
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); }
  catch { if (!saveWarned) { saveWarned = true; toast('Could not save: browser storage is unavailable'); } }
}

/* ---------- units ---------- */
const LB = 2.20462;
const U = () => S.settings.unit;
const toDisp = kg => kg == null || kg === '' ? '' : +(U() === 'lb' ? Math.round(kg * LB * 2) / 2 : Math.round(kg * 100) / 100);
const fromDisp = v => v === '' || v == null || isNaN(+v) ? null : (U() === 'lb' ? +v / LB : +v);
const fmtVol = kg => { const v = U() === 'lb' ? kg * LB : kg; return v >= 10000 ? (v / 1000).toFixed(1) + 'k' : Math.round(v).toLocaleString(); };
const e1rm = (w, r) => !w || !r ? 0 : r === 1 ? w : w * (1 + r / 30);
const fmtDur = ms => { const m = Math.round(ms / 60000); return m < 60 ? m + ' min' : Math.floor(m / 60) + ' h ' + (m % 60) + ' min'; };
const clock = ms => { const s = Math.max(0, Math.floor(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = s % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0'); };
const fmtSet = (s, e) => isTime(e) ? (s.t || 0) + ' s' + (s.w ? ' @ ' + toDisp(s.w) + ' ' + U() : '') : (s.w ? toDisp(s.w) + ' ' + U() + ' × ' : '') + (s.r || 0) + (s.w ? '' : ' reps');
const dayKey = ts => { const d = new Date(ts); return d.getFullYear() + '-' + d.getMonth() + '-' + d.getDate(); };
const weekStart = ts => { const d = new Date(ts); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d.getTime(); };

/* ---------- toast + confirm ---------- */
let tt;
function toast(msg) { const t = $('toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2600); }
function ask(text, yes = 'OK') {
  return new Promise(res => {
    $('askText').textContent = text; $('askYes').textContent = yes;
    const d = $('ask'); d.showModal();
    const done = v => { d.close(); $('askYes').onclick = $('askNo').onclick = null; res(v); };
    $('askYes').onclick = () => done(true); $('askNo').onclick = () => done(false);
    d.oncancel = () => done(false);
  });
}

/* ---------- derived: per-exercise history ---------- */
function logsFor(slug) { // [{date, sets:[done sets]}] newest first
  const out = [];
  for (const w of S.history) for (const x of w.ex) if (x.slug === slug) {
    const sets = x.sets.filter(s => s.done);
    if (sets.length) out.push({ date: w.start, wid: w.id, sets });
  }
  return out.sort((a, b) => b.date - a.date);
}
function bestOf(sets, e) {
  if (isTime(e)) return Math.max(0, ...sets.map(s => s.t || 0));
  const w = Math.max(0, ...sets.map(s => e1rm(s.w, s.r)));
  return w || Math.max(0, ...sets.map(s => s.r || 0));
}
function usage() { const m = new Map(); S.history.forEach(w => w.ex.forEach(x => m.set(x.slug, (m.get(x.slug) || 0) + 1))); return m; }

/* =========================================================
   LIBRARY
   ========================================================= */
const F = { muscle: new Set(), equip: new Set(), pattern: new Set(), level: new Set(), favs: false };
let shown = 36;

function buildFilters() {
  const group = (title, key, vals, label = v => v) =>
    `<div class="fgroup"><h3>${title}</h3><div class="chips">${vals.map(v => `<button type="button" class="chip" data-f="${key}" data-v="${esc(v)}">${esc(label(v))}</button>`).join('')}</div></div>`;
  $('filters').innerHTML =
    `<div class="fgroup"><h3>Mine</h3><div class="chips"><button type="button" class="chip" data-f="favs" data-v="1">Favourites only</button></div></div>` +
    group('Target muscle', 'muscle', MUSCLES) + group('Equipment', 'equip', EQUIP) +
    group('Movement pattern', 'pattern', PATTERNS) + group('Difficulty', 'level', LEVELS, cap);
}
function syncChips() {
  document.querySelectorAll('#filters .chip').forEach(c => {
    const k = c.dataset.f; c.classList.toggle('on', k === 'favs' ? F.favs : F[k].has(c.dataset.v));
  });
  const act = [];
  if (F.favs) act.push(['favs', '1', 'Favourites']);
  for (const k of ['muscle', 'equip', 'pattern', 'level']) F[k].forEach(v => act.push([k, v, k === 'level' ? cap(v) : v]));
  $('activeChips').innerHTML = act.map(([k, v, l]) => `<button type="button" class="chip on" data-f="${k}" data-v="${esc(v)}">${esc(l)}</button>`).join('') +
    (act.length ? `<button type="button" class="chip" id="clearF">Clear all</button>` : '');
  $('filtCount').textContent = act.length ? '(' + act.length + ')' : '';
}
function toggleFilter(k, v) {
  if (k === 'favs') F.favs = !F.favs; else F[k].has(v) ? F[k].delete(v) : F[k].add(v);
  shown = 36; syncChips(); renderLibrary();
}

function matches(e, q) {
  if (F.favs && !S.favs.includes(e.slug)) return false;
  if (F.muscle.size && !e.primaryMuscles.some(m => F.muscle.has(m)) && !(e.secondaryMuscles || []).some(m => F.muscle.has(m))) return false;
  if (F.equip.size && !e.equipment.some(m => F.equip.has(m))) return false;
  if (F.pattern.size && !e.movementPattern.some(m => F.pattern.has(m))) return false;
  if (F.level.size && !F.level.has(e.difficulty)) return false;
  if (!q) return true;
  const hay = (e.name + ' ' + (e.aliases || []).join(' ') + ' ' + e.primaryMuscles.join(' ') + ' ' + (e.secondaryMuscles || []).join(' ') + ' ' + e.equipment.join(' ') + ' ' + e.movementPattern.join(' ')).toLowerCase();
  return q.split(/\s+/).every(w => hay.includes(w));
}
// staple lifts first in "Featured", then everything else alphabetically
const FEATURED = ['barbell-bench-press', 'barbell-squat', 'pull-ups', 'barbell-deadlift', 'barbell-overhead-press', 'barbell-bent-over-row',
  'push-up', 'barbell-romanian-deadlift', 'lat-pulldown', 'barbell-incline-bench-press', 'dumbbell-lateral-raise', 'barbell-curl',
  'cable-rope-pushdown', 'barbell-walking-lunge', 'machine-leg-extension', 'lying-leg-curl', 'dumbbell-hammer-curl', 'cable-seated-rope-face-pull'];
const featRank = e => { const i = FEATURED.indexOf(e.slug); return i < 0 ? 999 : i; };
function filtered() {
  const q = $('q').value.trim().toLowerCase();
  let list = EX.filter(e => matches(e, q));
  const s = $('sort').value;
  if (s === 'az') list.sort((a, b) => a.name.localeCompare(b.name));
  else if (s === 'za') list.sort((a, b) => b.name.localeCompare(a.name));
  else if (s === 'duration') list.sort((a, b) => a.durationSeconds - b.durationSeconds);
  else if (s === 'used') { const u = usage(); list.sort((a, b) => (u.get(b.slug) || 0) - (u.get(a.slug) || 0)); }
  else if (!q) list.sort((a, b) => featRank(a) - featRank(b));
  else list.sort((a, b) => (b.name.toLowerCase().startsWith(q) ? 1 : 0) - (a.name.toLowerCase().startsWith(q) ? 1 : 0));
  return list;
}
function desc(e) {
  const p = (e.movementPattern[0] || '').toLowerCase();
  return `${cap(e.difficulty)} ${p} exercise using ${e.equipment.join(', ')} targeting ${e.primaryMuscles.join(', ')}.`;
}
function card(e) {
  const fav = S.favs.includes(e.slug);
  const n = logsFor(e.slug).length;
  return `<article class="card" data-slug="${esc(e.slug)}">
    <div class="media">
      <img src="${esc(e.poster)}" alt="${esc(e.name)} 3D exercise poster" loading="lazy" decoding="async">
      <span class="badge l">3D loop</span><span class="badge r">${e.durationSeconds.toFixed(1)}s</span>
      <button class="play" type="button" data-play aria-label="Play preview: ${esc(e.name)}"></button>
      <button class="fav ${fav ? 'on' : ''}" type="button" data-fav aria-label="Favourite" aria-pressed="${fav}">${fav ? '★' : '☆'}</button>
    </div>
    <div class="cbody">
      <h3>${esc(e.name)}</h3>
      <p>${esc(desc(e))}</p>
      <div class="tags">${e.primaryMuscles.map(m => `<span class="tag m">${esc(m)}</span>`).join('')}${e.equipment.map(m => `<span class="tag">${esc(m)}</span>`).join('')}</div>
    </div>
    <div class="cfoot">
      <button class="btn sm" type="button" data-add>+ Workout</button>
      ${n ? `<small>Logged ${n}×</small>` : ''}
      <button class="btn sm ghost" type="button" data-det>Details →</button>
    </div>
  </article>`;
}
let lastList = [];
function renderLibrary() {
  lastList = filtered();
  $('libStats').textContent = `${lastList.length} of ${EX.length} exercises · ${MUSCLES.length} muscles · ${EQUIP.length} equipment types`;
  $('grid').innerHTML = lastList.length ? lastList.slice(0, shown).map(card).join('') :
    `<div class="empty" style="grid-column:1/-1"><h2>No exercises match</h2><p>Try fewer filters or a different word.</p></div>`;
  $('moreBtn').hidden = shown >= lastList.length;
  $('moreBtn').textContent = `Show more (${lastList.length - shown} left)`;
}

/* ---------- video previews ---------- */
let playing = null;
function stopVideo(media) {
  const m = media || playing; if (!m) return;
  m.querySelector('video')?.remove(); m.classList.remove('playing');
  if (m === playing) playing = null;
}
function playVideo(media) {
  if (playing && playing !== media) stopVideo(playing);
  const e = BY.get(media.closest('[data-slug]').dataset.slug);
  if (!media.querySelector('video')) {
    const v = document.createElement('video');
    Object.assign(v, { src: e.preview, muted: true, loop: true, playsInline: true, autoplay: true });
    v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true');
    media.insertBefore(v, media.querySelector('.badge'));
    v.play().catch(() => {});
  }
  media.classList.add('playing'); playing = media;
}
const finePointer = matchMedia('(hover:hover) and (pointer:fine)').matches;
let hoverT;
$('grid').addEventListener('pointerover', ev => {
  if (!finePointer) return;
  const m = ev.target.closest('.media'); if (!m || m === playing) return;
  clearTimeout(hoverT); hoverT = setTimeout(() => playVideo(m), 220);
});
$('grid').addEventListener('pointerout', ev => {
  const m = ev.target.closest('.media'); if (!m || m.contains(ev.relatedTarget)) return;
  clearTimeout(hoverT); if (finePointer && m === playing && !m.dataset.pin) stopVideo(m);
});

$('grid').addEventListener('click', ev => {
  const c = ev.target.closest('[data-slug]'); if (!c) return;
  const slug = c.dataset.slug;
  if (ev.target.closest('[data-play]')) {
    const m = c.querySelector('.media');
    if (m === playing && m.dataset.pin) { delete m.dataset.pin; stopVideo(m); } else { playVideo(m); m.dataset.pin = 1; }
  } else if (ev.target.closest('[data-fav]')) { toggleFav(slug); c.outerHTML = card(BY.get(slug)); }
  else if (ev.target.closest('[data-add]')) addToWorkout([slug]);
  else if (ev.target.closest('[data-det]') || ev.target.closest('h3') || ev.target.matches('.media img, .media video')) openDetail(slug);
});

function toggleFav(slug) {
  const i = S.favs.indexOf(slug); i < 0 ? S.favs.push(slug) : S.favs.splice(i, 1); save();
}

/* ---------- detail dialog ---------- */
function openDetail(slug) {
  const e = BY.get(slug); if (!e) return;
  stopVideo();
  const logs = logsFor(slug), t = isTime(e);
  const best = logs.length ? Math.max(...logs.map(l => bestOf(l.sets, e))) : 0;
  const fav = S.favs.includes(slug);
  const kv = [
    ['Primary', e.primaryMuscles.join(', ')], ['Secondary', (e.secondaryMuscles || []).join(', ') || '—'],
    ['Equipment', e.equipment.join(', ')], ['Pattern', e.movementPattern.join(', ')],
    ['Difficulty', cap(e.difficulty)], ['Mechanic', cap(e.mechanic) || '—'], ['Force', cap(e.forceType) || '—'],
    ['Sides', e.isUnilateral ? 'One side at a time' : 'Both sides'], ['MET', e.met ?? '—'],
  ];
  $('dlgBody').innerHTML = `
    <button class="x" type="button" data-close aria-label="Close">×</button>
    <div class="det">
      <div><video src="${esc(e.preview)}" poster="${esc(e.poster)}" autoplay loop muted playsinline controls></video></div>
      <div style="display:grid;gap:14px;align-content:start">
        <div><h2 style="font-size:26px;padding-right:44px">${esc(e.name)}</h2>
          ${e.aliases?.length ? `<p class="muted" style="margin:6px 0 0;font-size:14px">Also called ${esc(e.aliases.join(', '))}</p>` : ''}</div>
        <div class="mini">
          <div><b>${logs.length}</b><span>Sessions</span></div>
          <div><b>${best ? (t ? best + ' s' : toDisp(best)) : '—'}</b><span>${t ? 'Longest hold' : 'Best est. 1RM (' + U() + ')'}</span></div>
          <div><b>${logs[0] ? new Date(logs[0].date).toLocaleDateString(undefined, { day: 'numeric', month: 'short' }) : '—'}</b><span>Last done</span></div>
        </div>
        <dl class="facts">${kv.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
        <div class="row">
          <button class="btn pri" type="button" data-dadd>+ Add to workout</button>
          <button class="btn" type="button" data-dfav>${fav ? '★ Favourite' : '☆ Favourite'}</button>
          <select id="toRoutine" aria-label="Add to routine"><option value="">Add to routine…</option>${S.routines.map(r => `<option value="${r.id}">${esc(r.name)}</option>`).join('')}</select>
        </div>
      </div>
    </div>
    ${logs.length ? `<div><h3 style="margin-bottom:8px">Your recent sessions</h3><table class="prs"><thead><tr><th>Date</th><th>Sets</th><th>Best set</th></tr></thead><tbody>
      ${logs.slice(0, 6).map(l => {
        const top = t ? l.sets.reduce((a, b) => (b.t || 0) > (a.t || 0) ? b : a) : l.sets.reduce((a, b) => e1rm(b.w, b.r) > e1rm(a.w, a.r) ? b : a);
        return `<tr><td>${new Date(l.date).toLocaleDateString()}</td><td>${l.sets.length}</td><td>${esc(fmtSet(top, e))}</td></tr>`;
      }).join('')}</tbody></table></div>` : ''}
    <p class="muted" style="margin:0;font-size:13px">Preview by MoveKit · <a href="https://movekit.com/exercises/${esc(e.slug)}" target="_blank" rel="noopener">exercise page</a></p>`;
  const d = $('dlg');
  d.dataset.slug = slug;
  if (!d.open) d.showModal();
}
$('dlg').addEventListener('click', ev => {
  const d = $('dlg'), slug = d.dataset.slug;
  if (ev.target === d || ev.target.closest('[data-close]')) return d.close();
  if (ev.target.closest('[data-dadd]')) { d.close(); addToWorkout([slug]); }
  if (ev.target.closest('[data-dfav]')) { toggleFav(slug); openDetail(slug); if (view === 'library') renderLibrary(); }
});
$('dlg').addEventListener('change', ev => {
  if (ev.target.id !== 'toRoutine' || !ev.target.value) return;
  const r = S.routines.find(r => r.id === ev.target.value), slug = $('dlg').dataset.slug;
  r.items.push({ slug, sets: 3, reps: isTime(BY.get(slug)) ? 30 : 10 }); save();
  toast(`Added to ${r.name}`); ev.target.value = '';
});
$('dlg').addEventListener('close', () => { $('dlg').querySelector('video')?.pause(); $('dlgBody').innerHTML = ''; });

/* ---------- picker (multi-select) ---------- */
let pickSel = [], pickCb = null, pickMuscle = '', pickSingle = false;
function openPicker(title, cb, opts = {}) {
  pickSel = []; pickCb = cb; pickMuscle = ''; pickSingle = !!opts.single;
  $('pickTitle').textContent = title; $('pq').value = opts.query || '';
  document.querySelector('#pick .pick-foot').hidden = pickSingle;
  $('pickMuscles').innerHTML = ['All', 'Favourites', 'Recent', ...MUSCLES].map(m => `<button type="button" class="chip" data-m="${esc(m)}">${esc(m)}</button>`).join('');
  renderPick(); $('pick').showModal(); if (finePointer) $('pq').focus();
}
function renderPick() {
  const q = $('pq').value.trim().toLowerCase();
  let list = EX;
  if (pickMuscle === 'Favourites') list = list.filter(e => S.favs.includes(e.slug));
  else if (pickMuscle === 'Recent') { const u = usage(); list = list.filter(e => u.has(e.slug)).sort((a, b) => u.get(b.slug) - u.get(a.slug)); }
  else if (pickMuscle && pickMuscle !== 'All') list = list.filter(e => e.primaryMuscles.includes(pickMuscle));
  if (q) list = list.filter(e => (e.name + ' ' + (e.aliases || []).join(' ') + ' ' + e.equipment.join(' ') + ' ' + e.primaryMuscles.join(' ')).toLowerCase().includes(q));
  document.querySelectorAll('#pickMuscles .chip').forEach(c => c.classList.toggle('on', c.dataset.m === (pickMuscle || 'All')));
  $('plist').innerHTML = list.slice(0, 150).map(e => `<button type="button" class="pitem ${pickSel.includes(e.slug) ? 'on' : ''}" data-slug="${esc(e.slug)}">
      <img src="${esc(e.poster)}" alt="" loading="lazy"><div><b>${esc(e.name)}</b><small>${esc(e.primaryMuscles.join(', '))} · ${esc(e.equipment.join(', '))}</small></div><span class="ck"></span></button>`).join('') +
    (list.length > 150 ? `<p class="muted" style="text-align:center">Showing 150 of ${list.length}. Search to narrow it down.</p>` : '') +
    (!list.length ? `<p class="muted" style="text-align:center">Nothing found.</p>` : '');
  $('pickN').textContent = pickSel.length + ' selected';
  $('pickDone').disabled = !pickSel.length;
}
$('pq').addEventListener('input', renderPick);
$('pickMuscles').addEventListener('click', ev => { const c = ev.target.closest('[data-m]'); if (c) { pickMuscle = c.dataset.m; renderPick(); } });
$('plist').addEventListener('click', ev => {
  const it = ev.target.closest('[data-slug]'); if (!it) return;
  const s = it.dataset.slug, i = pickSel.indexOf(s);
  if (pickSingle) { $('pick').close(); return pickCb?.([s]); }
  i < 0 ? pickSel.push(s) : pickSel.splice(i, 1);
  it.classList.toggle('on', i < 0);
  $('pickN').textContent = pickSel.length + ' selected'; $('pickDone').disabled = !pickSel.length;
});
$('pickDone').addEventListener('click', () => { $('pick').close(); pickCb?.(pickSel.slice()); });
$('pick').addEventListener('click', ev => { if (ev.target === $('pick') || ev.target.closest('[data-close]')) $('pick').close(); });

/* =========================================================
   WORKOUT
   ========================================================= */
function newWorkout(name, items = []) {
  const h = new Date().getHours();
  S.active = {
    id: uid(), name: name || (h < 12 ? 'Morning workout' : h < 17 ? 'Afternoon workout' : 'Evening workout'),
    start: Date.now(), notes: '', ex: items,
  };
  save();
}
function exEntry(slug, n = 3, reps = null, item = null) {
  const e = BY.get(slug), last = logsFor(slug)[0], t = isTime(e);
  const sets = [];
  const work = last?.sets.filter(s => s.kind !== 'w') || [];
  for (let i = 0; i < (item?.warm || 0); i++) sets.push({ w: null, r: null, t: null, done: false, kind: 'w' });
  for (let i = 0; i < n; i++) {
    const p = work[Math.min(i, work.length - 1)];
    sets.push({ w: p?.w ?? null, r: t ? null : (p?.r ?? reps), t: t ? (p?.t ?? reps) : null, done: false, kind: 'n' });
  }
  const target = item ? { sets: n, reps: item.reps, repsHi: item.repsHi, rpe: item.rpe, rest: item.rest, note: item.note } : null;
  return { slug, note: '', sets, target };
}
function targetText(tg, e) {
  if (!tg) return '';
  const u = isTime(e) ? ' s' : ' reps', parts = [];
  if (tg.reps) parts.push(`${tg.sets} × ${tg.reps}${tg.repsHi && tg.repsHi !== tg.reps ? '–' + tg.repsHi : ''}${u}`);
  if (tg.rpe) parts.push('RPE ' + tg.rpe);
  if (tg.rest) parts.push('rest ' + clock(tg.rest * 1000));
  return parts.join(' · ');
}
function addToWorkout(slugs) {
  if (!S.active) newWorkout();
  slugs.forEach(s => S.active.ex.push(exEntry(s)));
  save(); updateLive();
  toast(slugs.length === 1 ? `Added ${BY.get(slugs[0]).name}` : `Added ${slugs.length} exercises`);
  if (view === 'workout') renderWorkout();
}
function startRoutine(r) {
  const go = () => {
    newWorkout(r.name, r.items.filter(i => BY.has(i.slug)).map(i => exEntry(i.slug, i.sets || 3, i.reps, r.id ? i : null)));
    if (r.program && r.id) {
      const days = S.routines.filter(x => x.program === r.program), k = days.indexOf(r);
      S.nextDay[r.program] = days[(k + 1) % days.length]?.id; save();
    }
    updateLive(); location.hash = 'workout'; renderWorkout();
  };
  if (S.active) ask('You have a workout in progress. Discard it and start this routine?', 'Discard and start').then(y => y && go()); else go();
}

function workoutStats(w) {
  let sets = 0, vol = 0, metSum = 0, metN = 0;
  w.ex.forEach(x => {
    const e = BY.get(x.slug);
    x.sets.forEach(s => { if (!s.done) return; sets++; if (!isTime(e)) vol += (s.w || 0) * (s.r || 0); });
    if (x.sets.some(s => s.done) && e?.met) { metSum += e.met; metN++; }
  });
  const hrs = ((w.end || Date.now()) - w.start) / 3600000;
  const kcal = Math.round((metN ? metSum / metN : 5) * (S.settings.bw || 70) * hrs);
  return { sets, vol, kcal, n: w.ex.filter(x => x.sets.some(s => s.done)).length };
}

function setRow(x, s, i, e, prev) {
  const t = isTime(e), num = s.kind === 'w' ? 'W' : x.sets.slice(0, i + 1).filter(z => z.kind !== 'w').length;
  const p = prev?.sets[i];
  return `<tr class="${s.done ? 'done' : ''}" data-i="${i}">
    <td><button type="button" class="setkind" data-kind title="Tap to mark as warm-up">${num}</button></td>
    <td class="prev">${p ? esc(fmtSet(p, e)) : '—'}</td>
    <td><input type="number" inputmode="decimal" step="any" min="0" data-k="w" value="${esc(toDisp(s.w))}" placeholder="${p?.w ? esc(toDisp(p.w)) : '0'}" aria-label="Weight"></td>
    <td><input type="number" inputmode="numeric" min="0" data-k="${t ? 't' : 'r'}" value="${esc(t ? s.t ?? '' : s.r ?? '')}" placeholder="${esc(t ? p?.t ?? x.target?.reps ?? 30 : p?.r ?? x.target?.reps ?? 10)}" aria-label="${t ? 'Seconds' : 'Reps'}"></td>
    <td><button type="button" class="done-btn" data-done aria-label="Mark set done">✓</button></td>
    <td><button type="button" class="icon" data-delset aria-label="Delete set">×</button></td>
  </tr>`;
}
function renderWorkout() {
  const el = $('v-workout'), w = S.active;
  if (!w) return renderStart(el);
  el.innerHTML = `
    <div class="wk-head">
      <input type="text" id="wName" value="${esc(w.name)}" aria-label="Workout name">
      <span class="clock" id="clock">${clock(Date.now() - w.start)}</span>
      <span class="row"><button class="btn danger" type="button" id="wDiscard">Discard</button><button class="btn acc" type="button" id="wFinish">Finish workout</button></span>
    </div>
    <div class="wstats" id="wstats"></div>
    <div id="wlist">${w.ex.map((x, xi) => {
      const e = BY.get(x.slug); if (!e) return '';
      const prev = logsFor(x.slug)[0], t = isTime(e);
      return `<div class="wex" data-xi="${xi}">
        <div class="wex-top">
          <img src="${esc(e.poster)}" alt="" data-open>
          <div><h3 data-open>${esc(e.name)}</h3><small>${esc(e.primaryMuscles.join(', '))} · ${esc(e.equipment.join(', '))}</small>
            ${x.target ? `<span class="target">${esc(targetText(x.target, e))}</span>` : ''}</div>
          <div class="act">
            <button class="icon" type="button" data-mv="-1" aria-label="Move up" ${xi === 0 ? 'disabled' : ''}>↑</button>
            <button class="icon" type="button" data-mv="1" aria-label="Move down" ${xi === w.ex.length - 1 ? 'disabled' : ''}>↓</button>
            <button class="icon" type="button" data-rmx aria-label="Remove exercise">×</button>
          </div>
        </div>
        <table class="sets"><thead><tr><th>Set</th><th>Previous</th><th>${U()}</th><th>${t ? 'Sec' : 'Reps'}</th><th>Done</th><th></th></tr></thead>
          <tbody>${x.sets.map((s, i) => setRow(x, s, i, e, prev)).join('')}</tbody></table>
        ${x.target?.note ? `<p class="coach">${esc(x.target.note)}</p>` : ''}
        <div class="wex-foot">
          <button class="btn sm" type="button" data-addset>+ Add set</button>
          <input type="text" data-note value="${esc(x.note)}" placeholder="Note (seat height, grip, how it felt…)" aria-label="Exercise note">
        </div>
      </div>`;
    }).join('')}</div>
    ${w.ex.length ? '' : `<div class="empty"><h2>Your workout is empty</h2><p>Add exercises from the library or the picker.</p></div>`}
    <div class="row" style="margin:16px 0"><button class="btn pri" type="button" id="wAdd">+ Add exercises</button></div>
    <label style="display:grid;gap:6px;font-weight:500">Workout notes<textarea id="wNotes" placeholder="Energy, sleep, anything worth remembering">${esc(w.notes)}</textarea></label>`;
  renderWStats();
}
function renderWStats() {
  const w = S.active; if (!w || !$('wstats')) return;
  const st = workoutStats(w);
  $('wstats').innerHTML = `<span><b>${w.ex.length}</b> exercises</span><span><b>${st.sets}</b> sets done</span><span><b>${fmtVol(st.vol)}</b> ${U()} volume</span><span><b>~${st.kcal}</b> kcal (est.)</span>`;
}
function renderStart(el) {
  const recent = S.history.slice(-3).reverse();
  const strip = S.routines[0]?.items.slice(0, 4).map(i => BY.get(i.slug)).filter(Boolean) || EX.slice(0, 4);
  el.innerHTML = `
    <div class="start">
      <div class="hero">
        <h1>Ready to train?</h1>
        <p>Start an empty session and add exercises as you go, or pick one of your routines. Sets, rest and progress are tracked for you.</p>
        <button class="btn" type="button" id="startEmpty">Start empty workout</button>
        <div class="strip">${strip.map(e => `<img src="${esc(e.poster)}" alt="${esc(e.name)}">`).join('')}</div>
      </div>
      <div class="panel" style="margin:0">
        <h2>Routines</h2>
        <div class="rlist">${orderedRoutines().map(r => `<div class="ritem"><div><b>${esc(r.name)}</b>${isNext(r) ? ' <span class="next">Up next</span>' : ''}<small>${r.program ? esc(r.program) + ' · ' : ''}${r.items.length} exercises · ${esc(uniq(r.items.flatMap(i => BY.get(i.slug)?.primaryMuscles || [])).slice(0, 3).join(', '))}</small></div><button class="btn sm ${isNext(r) ? 'acc' : 'pri'}" type="button" data-start="${r.id}">Start</button></div>`).join('') || '<p class="muted">No routines yet. Build one in the Routines tab.</p>'}</div>
        ${recent.length ? `<h2 style="margin-top:18px">Repeat a recent one</h2><div class="rlist">${recent.map(w => `<div class="ritem"><div><b>${esc(w.name)}</b><small>${new Date(w.start).toLocaleDateString()} · ${w.ex.length} exercises</small></div><button class="btn sm" type="button" data-repeat="${w.id}">Repeat</button></div>`).join('')}</div>` : ''}
      </div>
    </div>`;
}
function repeatWorkout(id) {
  const w = S.history.find(h => h.id === id); if (!w) return;
  startRoutine({ name: w.name, items: w.ex.map(x => ({ slug: x.slug, sets: Math.max(1, x.sets.filter(s => s.done).length), reps: null })) });
}

$('v-workout').addEventListener('click', async ev => {
  const t = ev.target, w = S.active;
  if (t.id === 'startEmpty') { newWorkout(); updateLive(); renderWorkout(); return openPicker('Add exercises', addToWorkout); }
  if (t.dataset.start) return startRoutine(S.routines.find(r => r.id === t.dataset.start));
  if (t.dataset.repeat) return repeatWorkout(t.dataset.repeat);
  if (!w) return;
  if (t.id === 'wAdd') return openPicker('Add exercises', addToWorkout);
  if (t.id === 'wDiscard') { if (await ask('Discard this workout? Nothing from it will be saved.', 'Discard')) { S.active = null; save(); stopRest(); updateLive(); renderWorkout(); } return; }
  if (t.id === 'wFinish') return finishWorkout();
  const box = t.closest('[data-xi]'); if (!box) return;
  const xi = +box.dataset.xi, x = w.ex[xi], e = BY.get(x.slug);
  if (t.closest('[data-open]')) return openDetail(x.slug);
  if (t.dataset.mv) { const j = xi + +t.dataset.mv; [w.ex[xi], w.ex[j]] = [w.ex[j], w.ex[xi]]; save(); return renderWorkout(); }
  if (t.closest('[data-rmx]')) { if (!x.sets.some(s => s.done) || await ask(`Remove ${e.name} and its logged sets?`, 'Remove')) { w.ex.splice(xi, 1); save(); renderWorkout(); } return; }
  if (t.closest('[data-addset]')) { const l = x.sets[x.sets.length - 1]; x.sets.push({ w: l?.w ?? null, r: l?.r ?? null, t: l?.t ?? null, done: false, kind: 'n' }); save(); return renderWorkout(); }
  const row = t.closest('tr[data-i]'); if (!row) return;
  const i = +row.dataset.i, s = x.sets[i];
  if (t.closest('[data-delset]')) { x.sets.splice(i, 1); save(); return renderWorkout(); }
  if (t.closest('[data-kind]')) { s.kind = s.kind === 'w' ? 'n' : 'w'; save(); return renderWorkout(); }
  if (t.closest('[data-done]')) {
    if (!s.done) { // fill empty fields from the set above, else from last session's placeholder
      const above = x.sets[i - 1];
      row.querySelectorAll('input').forEach(inp => {
        if (inp.value !== '') return;
        const k = inp.dataset.k, fromAbove = above && above[k] != null ? (k === 'w' ? toDisp(above.w) : above[k]) : '';
        const v = fromAbove !== '' ? fromAbove : inp.placeholder !== '0' ? inp.placeholder : '';
        if (v !== '') { inp.value = v; setField(s, inp); }
      });
      const ok = isTime(e) ? s.t > 0 : s.r > 0;
      if (!ok) { toast(isTime(e) ? 'Enter the seconds first' : 'Enter the reps first'); row.querySelector('input[data-k=r],input[data-k=t]')?.focus(); return; }
    }
    s.done = !s.done; save();
    row.classList.toggle('done', s.done); renderWStats();
    const restSec = s.kind === 'w' ? Math.min(60, S.settings.rest) : (x.target?.rest || S.settings.rest);
    if (s.done && restSec > 0) startRest(restSec);
  }
});
function setField(s, inp) {
  const k = inp.dataset.k, v = inp.value;
  if (k === 'w') s.w = fromDisp(v); else s[k] = v === '' ? null : Math.max(0, Math.round(+v));
}
$('v-workout').addEventListener('input', ev => {
  const t = ev.target, w = S.active; if (!w) return;
  if (t.id === 'wName') w.name = t.value;
  else if (t.id === 'wNotes') w.notes = t.value;
  else {
    const box = t.closest('[data-xi]'); if (!box) return;
    const x = w.ex[+box.dataset.xi];
    if (t.dataset.note !== undefined) x.note = t.value;
    else if (t.dataset.k) { setField(x.sets[+t.closest('tr').dataset.i], t); renderWStats(); }
  }
  save();
});

async function finishWorkout() {
  const w = S.active;
  const done = w.ex.map(x => ({ ...x, sets: x.sets.filter(s => s.done) })).filter(x => x.sets.length);
  if (!done.length) {
    if (await ask('No sets are marked done. Discard this workout?', 'Discard')) { S.active = null; save(); stopRest(); updateLive(); renderWorkout(); }
    return;
  }
  const skipped = w.ex.reduce((n, x) => n + x.sets.filter(s => !s.done).length, 0);
  if (skipped && !await ask(`${skipped} unfinished set${skipped > 1 ? 's' : ''} will be dropped. Finish and save?`, 'Finish')) return;
  // PR detection against earlier history
  const prs = done.filter(x => {
    const e = BY.get(x.slug), old = logsFor(x.slug);
    if (!old.length) return false;
    return bestOf(x.sets, e) > Math.max(...old.map(l => bestOf(l.sets, e)));
  }).map(x => x.slug);
  const rec = { ...w, ex: done, end: Date.now(), prs };
  rec.kcal = workoutStats(rec).kcal;
  S.history.push(rec); S.active = null; save(); stopRest(); updateLive();
  toast(prs.length ? `Saved · ${prs.length} new personal record${prs.length > 1 ? 's' : ''}!` : 'Workout saved');
  location.hash = 'history';
}

/* ---------- rest timer ---------- */
let restEnd = 0, restLen = 0, restI, actx;
function beep() {
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    [0, .25, .5].forEach(d => { const o = actx.createOscillator(), g = actx.createGain(); o.frequency.value = 880; g.gain.value = .15; o.connect(g).connect(actx.destination); o.start(actx.currentTime + d); o.stop(actx.currentTime + d + .15); });
  } catch {}
  navigator.vibrate?.([200, 100, 200]);
}
function startRest(sec) {
  try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); actx.resume?.(); } catch {}
  restLen = sec; restEnd = Date.now() + sec * 1000; $('restBar').hidden = false; tickRest();
  clearInterval(restI); restI = setInterval(tickRest, 250);
}
function tickRest() {
  const left = restEnd - Date.now();
  $('restT').textContent = clock(left + 999);
  $('restP').style.width = Math.max(0, Math.min(100, left / (restLen * 1000) * 100)) + '%';
  if (left <= 0) { stopRest(); beep(); toast('Rest over. Next set!'); }
}
function stopRest() { clearInterval(restI); $('restBar').hidden = true; }
$('restMinus').onclick = () => { restEnd -= 15000; tickRest(); };
$('restPlus').onclick = () => { restEnd += 15000; restLen += 15; tickRest(); };
$('restSkip').onclick = stopRest;

/* =========================================================
   HISTORY
   ========================================================= */
function renderHistory() {
  const el = $('v-history');
  if (!S.history.length) {
    el.innerHTML = `<div class="head"><h1>History</h1></div><div class="empty"><h2>No workouts yet</h2><p>Finish your first workout and it will show up here.</p><p><a class="btn pri" href="#workout">Start a workout</a></p></div>`;
    return;
  }
  const list = S.history.slice().sort((a, b) => b.start - a.start);
  let month = '';
  el.innerHTML = `<div class="head"><h1>History</h1><p class="sub">${list.length} workouts logged</p></div>` + list.map(w => {
    const m = new Date(w.start).toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
    const st = workoutStats(w);
    const hdr = m !== month ? `<div class="hday">${m}</div>` : ''; month = m;
    return hdr + `<div class="hw" data-id="${w.id}">
      <div class="hw-top"><h3>${esc(w.name)}</h3>
        <span>${new Date(w.start).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' })}, ${new Date(w.start).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</span>
        <span>${fmtDur(w.end - w.start)}</span><span>${fmtVol(st.vol)} ${U()}</span><span>~${w.kcal ?? st.kcal} kcal</span></div>
      <ul>${w.ex.map(x => {
        const e = BY.get(x.slug); if (!e) return '';
        const work = x.sets.filter(s => s.kind !== 'w');
        const top = (work.length ? work : x.sets).reduce((a, b) => (isTime(e) ? (b.t || 0) > (a.t || 0) : e1rm(b.w, b.r) > e1rm(a.w, a.r)) ? b : a);
        return `<li><b>${esc(e.name)} ${(w.prs || []).includes(x.slug) ? '<span class="pr">PR</span>' : ''}</b><span>${x.sets.length} sets · best ${esc(fmtSet(top, e))}</span></li>`;
      }).join('')}</ul>
      ${w.notes ? `<p class="note">${esc(w.notes)}</p>` : ''}
      <div class="row"><button class="btn sm" type="button" data-h="repeat">Repeat</button><button class="btn sm" type="button" data-h="routine">Save as routine</button><button class="btn sm ghost" type="button" data-h="del">Delete</button></div>
    </div>`;
  }).join('');
}
$('v-history').addEventListener('click', async ev => {
  const b = ev.target.closest('[data-h]'); if (!b) return;
  const id = b.closest('[data-id]').dataset.id, w = S.history.find(h => h.id === id);
  if (b.dataset.h === 'repeat') repeatWorkout(id);
  if (b.dataset.h === 'routine') {
    S.routines.push({ id: uid(), name: w.name, program: '', items: w.ex.map(x => {
      const work = x.sets.filter(s => s.kind !== 'w'), rs = work.map(s => s.r ?? s.t).filter(Boolean);
      return { ...newItem(x.slug), ...(x.target || {}), slug: x.slug, sets: work.length || x.sets.length, warm: x.sets.length - work.length,
        reps: rs.length ? Math.min(...rs) : null, repsHi: rs.length && Math.max(...rs) !== Math.min(...rs) ? Math.max(...rs) : null };
    }) });
    save(); toast(`Saved routine “${w.name}”`);
  }
  if (b.dataset.h === 'del' && await ask(`Delete “${w.name}” from ${new Date(w.start).toLocaleDateString()}? This can't be undone.`, 'Delete')) {
    S.history = S.history.filter(h => h.id !== id); save(); renderHistory();
  }
});

/* =========================================================
   PROGRESS
   ========================================================= */
function renderProgress() {
  const el = $('v-progress'), H = S.history;
  if (!H.length) {
    el.innerHTML = `<div class="head"><h1>Progress</h1></div><div class="empty"><h2>Nothing to chart yet</h2><p>Log a few workouts and your weekly volume, muscle balance and personal records appear here.</p></div>`;
    return;
  }
  const now = Date.now(), wk = weekStart(now), d30 = now - 30 * 864e5;
  const thisWeek = H.filter(w => w.start >= wk).length;
  // streak in weeks with ≥1 workout
  const weeksSet = new Set(H.map(w => weekStart(w.start)));
  let streak = 0, cur = weeksSet.has(wk) ? wk : wk - 7 * 864e5;
  while (weeksSet.has(cur)) { streak++; cur = weekStart(cur - 3 * 864e5); }
  const last30 = H.filter(w => w.start >= d30);
  const vol30 = last30.reduce((a, w) => a + workoutStats(w).vol, 0);
  const min30 = last30.reduce((a, w) => a + (w.end - w.start), 0);

  // 12 weeks
  const weeks = [];
  for (let i = 11; i >= 0; i--) { const s = weekStart(wk - i * 7 * 864e5 + 3600e3); weeks.push({ s, n: H.filter(w => weekStart(w.start) === s).length, vol: H.filter(w => weekStart(w.start) === s).reduce((a, w) => a + workoutStats(w).vol, 0) }); }
  const maxN = Math.max(1, ...weeks.map(w => w.n));

  // muscle sets in last 30 days
  const mus = new Map();
  last30.forEach(w => w.ex.forEach(x => { const e = BY.get(x.slug); if (!e) return; const n = x.sets.filter(s => s.kind !== 'w').length; e.primaryMuscles.forEach(m => mus.set(m, (mus.get(m) || 0) + n)); }));
  const musL = [...mus].sort((a, b) => b[1] - a[1]); const maxM = Math.max(1, ...musL.map(m => m[1]));

  // PRs
  const done = uniq(H.flatMap(w => w.ex.map(x => x.slug))).filter(s => BY.has(s));
  const prs = done.map(slug => {
    const e = BY.get(slug), logs = logsFor(slug);
    let best = null, bestV = -1, bestD = 0;
    logs.forEach(l => l.sets.forEach(s => { const v = isTime(e) ? s.t || 0 : e1rm(s.w, s.r) || s.r || 0; if (v > bestV) { bestV = v; best = s; bestD = l.date; } }));
    return { slug, e, best, bestV, bestD, n: logs.length };
  }).sort((a, b) => b.n - a.n);

  el.innerHTML = `
    <div class="head"><h1>Progress</h1><p class="sub">Last 30 days: ${last30.length} workouts, ${fmtDur(min30)} of training</p></div>
    <div class="kpis">
      <div class="kpi hot"><b>${thisWeek}</b><span>Workouts this week</span></div>
      <div class="kpi"><b>${streak}</b><span>Week streak</span></div>
      <div class="kpi"><b>${fmtVol(vol30)}</b><span>${U()} lifted, 30 days</span></div>
      <div class="kpi"><b>${H.length}</b><span>Workouts all time</span></div>
    </div>
    <div class="two">
      <div class="panel"><h2>Workouts per week</h2>
        <div class="weeks">${weeks.map((w, i) => `<div class="${i === 11 ? 'cur' : ''}" title="${fmtVol(w.vol)} ${U()} volume"><em>${w.n || ''}</em><i style="height:${w.n / maxN * 100}%"></i>${new Date(w.s).toLocaleDateString(undefined, { day: 'numeric', month: 'numeric' })}</div>`).join('')}</div>
      </div>
      <div class="panel"><h2>Working sets by muscle, 30 days</h2>
        <div class="hbars">${musL.length ? musL.map(([m, n]) => `<div class="hbar"><span>${esc(m)}</span><i style="width:${n / maxM * 100}%"></i><span>${n}</span></div>`).join('') : '<p class="muted">No sets in the last 30 days.</p>'}</div>
      </div>
    </div>
    <div class="panel">
      <div class="row" style="justify-content:space-between;margin-bottom:10px"><h2 style="margin:0">Exercise progress</h2>
        <select id="exSel" aria-label="Exercise">${prs.map(p => `<option value="${esc(p.slug)}">${esc(p.e.name)}</option>`).join('')}</select></div>
      <svg id="exChart" role="img" aria-label="Best set per session"></svg>
      <p class="muted" id="exCap" style="margin:6px 0 0;font-size:14px"></p>
    </div>
    <div class="panel"><h2>Personal records</h2>
      <div class="scroll"><table class="prs"><thead><tr><th>Exercise</th><th>Best set</th><th>Est. 1RM</th><th>Sessions</th></tr></thead><tbody>
      ${prs.map(p => `<tr><td><a data-open="${esc(p.slug)}">${esc(p.e.name)}</a></td><td>${p.best ? esc(fmtSet(p.best, p.e)) : '—'}</td><td>${!isTime(p.e) && p.best?.w ? toDisp(p.bestV) + ' ' + U() : '—'}</td><td>${p.n}</td></tr>`).join('')}
      </tbody></table></div></div>`;
  drawChart();
}
function drawChart() {
  const svg = $('exChart'); if (!svg || !$('exSel')) return;
  const slug = $('exSel').value, e = BY.get(slug), t = isTime(e);
  const pts = logsFor(slug).reverse().map(l => ({ d: l.date, v: t ? bestOf(l.sets, e) : (Math.max(...l.sets.map(s => e1rm(s.w, s.r))) || Math.max(...l.sets.map(s => s.r || 0))) }));
  const weighted = !t && logsFor(slug).some(l => l.sets.some(s => s.w));
  const unit = t ? 's' : weighted ? U() : 'reps';
  const conv = v => weighted ? toDisp(v) : v;
  const W = svg.clientWidth || 600, Hh = 220, pl = 44, pr = 16, pt = 14, pb = 28;
  const ink = getComputedStyle(document.body).color;
  if (!pts.length) { svg.innerHTML = ''; return; }
  const vs = pts.map(p => conv(p.v)), lo = Math.min(...vs) * .9, hi = Math.max(...vs) * 1.05 || 1;
  const x = i => pts.length === 1 ? (pl + W - pr) / 2 : pl + i * (W - pl - pr) / (pts.length - 1);
  const y = v => pt + (1 - (v - lo) / ((hi - lo) || 1)) * (Hh - pt - pb);
  const ticks = [lo, (lo + hi) / 2, hi];
  svg.setAttribute('viewBox', `0 0 ${W} ${Hh}`);
  svg.innerHTML =
    ticks.map(v => `<line x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}" stroke="${ink}" stroke-opacity=".1"/><text x="${pl - 6}" y="${y(v) + 4}" text-anchor="end" font-size="12" fill="${ink}" fill-opacity=".6">${Math.round(v)}</text>`).join('') +
    `<polyline fill="none" stroke="#e5484d" stroke-width="2.5" stroke-linejoin="round" points="${vs.map((v, i) => x(i) + ',' + y(v)).join(' ')}"/>` +
    vs.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="4" fill="#e5484d"><title>${new Date(pts[i].d).toLocaleDateString()}: ${Math.round(v * 10) / 10} ${unit}</title></circle>`).join('') +
    [0, pts.length - 1].filter((v, i, a) => a.indexOf(v) === i).map(i => `<text x="${x(i)}" y="${Hh - 8}" text-anchor="${i === 0 && pts.length > 1 ? 'start' : 'end'}" font-size="12" fill="${ink}" fill-opacity=".6">${new Date(pts[i].d).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}</text>`).join('');
  const first = vs[0], last = vs[vs.length - 1];
  $('exCap').textContent = `${t ? 'Longest hold' : weighted ? 'Best estimated 1-rep max' : 'Most reps'} per session, ${unit}. ` +
    (pts.length > 1 ? `${last >= first ? 'Up' : 'Down'} ${Math.abs(Math.round((last - first) * 10) / 10)} ${unit} since ${new Date(pts[0].d).toLocaleDateString()}.` : 'Log it again to see a trend.');
}
$('v-progress').addEventListener('change', ev => { if (ev.target.id === 'exSel') drawChart(); });
$('v-progress').addEventListener('click', ev => { const a = ev.target.closest('[data-open]'); if (a) openDetail(a.dataset.open); });
const chartRO = new ResizeObserver(() => { if (view === 'progress') drawChart(); });
chartRO.observe($('v-progress'));

/* =========================================================
   ROUTINES: program builder, templates, paste-in importer
   ========================================================= */
let rEdit = null, rMode = '', imp = null; // imp = { program, days:[{name, items:[...]}], note }

function orderedRoutines() { // routines grouped by program, "up next" days first
  const next = S.routines.filter(isNext), rest = S.routines.filter(r => !isNext(r));
  return [...next, ...rest];
}
function isNext(r) {
  if (!r.program) return false;
  const days = S.routines.filter(x => x.program === r.program);
  const id = S.nextDay[r.program];
  return days.some(d => d.id === id) ? id === r.id : days[0] === r;
}
const programs = () => uniq(S.routines.map(r => r.program).filter(Boolean));
const newItem = slug => ({ slug, sets: 3, reps: isTime(BY.get(slug)) ? 30 : 8, repsHi: isTime(BY.get(slug)) ? 45 : 12, rpe: '', rest: null, warm: 0, note: '' });
const muscleSummary = r => uniq(r.items.flatMap(i => BY.get(i.slug)?.primaryMuscles || [])).slice(0, 4).join(', ');
const estMinutes = r => Math.round(r.items.reduce((a, i) => a + ((i.sets || 3) + (i.warm || 0)) * (45 + (i.rest || S.settings.rest)), 0) / 60);

function itemEditor(it, i, r) {
  const e = BY.get(it.slug); if (!e) return '';
  const t = isTime(e);
  return `<div class="rt-item" data-i="${i}">
    <div class="rt-top">
      <img src="${esc(e.poster)}" alt="" data-open="${esc(e.slug)}">
      <div><b>${esc(e.name)}</b><small>${esc(e.primaryMuscles.join(', '))} · ${esc(e.equipment.join(', '))}</small></div>
      <div class="act">
        <button class="icon" type="button" data-r="swap" aria-label="Swap exercise" title="Swap exercise">⇄</button>
        <button class="icon" type="button" data-r="up" aria-label="Move up" ${i ? '' : 'disabled'}>↑</button>
        <button class="icon" type="button" data-r="down" aria-label="Move down" ${i < r.items.length - 1 ? '' : 'disabled'}>↓</button>
        <button class="icon" type="button" data-r="rm" aria-label="Remove">×</button>
      </div>
    </div>
    <div class="rt-f">
      <label>Warm-up<input type="number" inputmode="numeric" min="0" max="6" data-rf="warm" value="${it.warm || 0}"></label>
      <label>Sets<input type="number" inputmode="numeric" min="1" max="20" data-rf="sets" value="${it.sets ?? 3}"></label>
      <label>${t ? 'Seconds' : 'Reps'}<input type="number" inputmode="numeric" min="1" max="600" data-rf="reps" value="${it.reps ?? ''}"></label>
      <label>to<input type="number" inputmode="numeric" min="1" max="600" data-rf="repsHi" value="${it.repsHi ?? ''}" placeholder="—"></label>
      <label>RPE<input type="text" inputmode="decimal" data-rf="rpe" value="${esc(it.rpe || '')}" placeholder="e.g. 8" maxlength="7"></label>
      <label>Rest (s)<input type="number" inputmode="numeric" min="0" max="900" step="15" data-rf="rest" value="${it.rest ?? ''}" placeholder="${S.settings.rest}"></label>
      <label class="wide">Coaching note<input type="text" data-rf="note" value="${esc(it.note || '')}" placeholder="Cue, tempo, or substitution"></label>
    </div>
  </div>`;
}

function routineCard(r) {
  const editing = rEdit === r.id;
  const head = `<div class="rt-head">
      <div><h3>${esc(r.name)} ${isNext(r) ? '<span class="next">Up next</span>' : ''}</h3>
        <small>${r.items.length} exercises · about ${estMinutes(r)} min${r.items.length ? ' · ' + esc(muscleSummary(r)) : ''}</small></div>
      <div class="row">
        <button class="btn sm ${isNext(r) ? 'acc' : 'pri'}" type="button" data-r="start" ${r.items.length ? '' : 'disabled'}>Start</button>
        <button class="btn sm" type="button" data-r="edit">${editing ? 'Done' : 'Edit'}</button>
      </div>
    </div>`;
  if (!editing) return `<div class="rt" data-rid="${r.id}">${head}
    <div class="rt-strip scroll">${r.items.map(i => BY.get(i.slug)).filter(Boolean).map(e => `<img src="${esc(e.poster)}" alt="${esc(e.name)}" title="${esc(e.name)}" loading="lazy" data-open="${esc(e.slug)}">`).join('')}</div></div>`;
  return `<div class="rt editing" data-rid="${r.id}">${head}
    <div class="rt-meta">
      <label>Routine name<input type="text" data-rname value="${esc(r.name)}"></label>
      <label>Program (groups days together)<input type="text" data-rprog value="${esc(r.program || '')}" list="progList" placeholder="e.g. My PPL"></label>
    </div>
    ${r.items.map((it, i) => itemEditor(it, i, r)).join('') || '<p class="muted">No exercises yet. Add some below.</p>'}
    <div class="row" style="margin-top:12px">
      <button class="btn pri" type="button" data-r="add">+ Add exercises</button>
      <button class="btn" type="button" data-r="dup">Duplicate</button>
      <button class="btn danger" type="button" data-r="del">Delete routine</button>
    </div>
  </div>`;
}

function renderRoutines() {
  const el = $('v-routines');
  const progs = programs().sort((a, b) => (b === ATHLETIC[0]) - (a === ATHLETIC[0])), loose = S.routines.filter(r => !r.program);
  const hasAthletic = progs.includes(ATHLETIC[0]);
  el.innerHTML = `<div class="head"><h1>Routines</h1>
      <p class="sub">Build your own program day by day: sets, rep ranges, RPE, rest and notes. Starting a day pre-fills your workout with these targets.</p></div>
    <div class="row" style="margin-bottom:18px">
      <button class="btn pri" type="button" id="rNew">+ New routine</button>
      <button class="btn ${rMode === 'import' ? 'on' : ''}" type="button" id="rImport">Paste a program</button>
      <button class="btn ${rMode === 'templates' ? 'on' : ''}" type="button" id="rTpl">Templates</button>
      <label class="btn" for="rFile">Import file</label>
      <input type="file" id="rFile" accept=".json,application/json" hidden>
    </div>
    <datalist id="progList">${progs.map(p => `<option value="${esc(p)}">`).join('')}</datalist>
    ${rMode === 'import' ? importPanel() : ''}
    ${rMode === 'templates' ? templatePanel() : ''}
    ${(window.PROGRAMS || []).filter(p => !progs.some(x => x.startsWith(p.key))).map(programCard).join('')}
    ${hasAthletic ? '' : athleticCard()}
    ${progs.map(p => {
      const days = S.routines.filter(r => r.program === p), nx = days.find(isNext);
      return `<section class="prog" data-prog="${esc(p)}">
        <div class="prog-head"><h2>${esc(p)}</h2><span class="muted">${days.length} day${days.length > 1 ? 's' : ''}</span>
          ${nx ? `<button class="btn sm acc" type="button" data-pstart="${nx.id}">Start ${esc(nx.name)}</button>` : ''}
          <button class="btn sm ghost" type="button" data-pdel>Delete program</button></div>
        ${days.map(routineCard).join('')}</section>`;
    }).join('')}
    ${loose.length ? `<section class="prog">${progs.length ? '<div class="prog-head"><h2>Single routines</h2></div>' : ''}${loose.map(routineCard).join('')}</section>` : ''}
    ${S.routines.length ? '' : `<div class="empty"><h2>No routines yet</h2><p>Start a new one, paste in a program, or add a template.</p></div>`}`;
}

// Built-in multi-phase programs from programs.js
const PHASE_WEEKS = l => { const m = String(l).match(/weeks? (\d+)(?:-(\d+))?/i); return m ? (m[2] ? m[2] - m[1] + 1 : 1) : 1; };
function programCard(p) {
  const total = p.phases.reduce((a, l) => a + PHASE_WEEKS(l), 0);
  const pics = uniq(p.routines.flatMap(r => r.items.map(i => i.slug))).map(s => BY.get(s)).filter(Boolean).slice(0, 6);
  return `<section class="athletic feat" data-feat="${esc(p.key)}">
    <div class="ath-text">
      <span class="ath-tag">${esc(p.tag)}</span>
      <h2>${esc(p.title)}</h2>
      <p>${esc(p.blurb)}</p>
      <div class="phases">${p.phases.map((l, i) => `<div style="flex:${PHASE_WEEKS(l)}" class="ph${i}"><b>${esc(l.replace(/^\d+ /, '').split(' · ')[0])}</b><span>${esc(l.split(' · ')[1] || '')}</span></div>`).join('')}</div>
      <button class="btn acc" type="button" data-addfeat="${esc(p.key)}">Add all ${p.phases.length} phases · ${total} weeks</button>
    </div>
    <div class="ath-pics">${pics.map(e => `<img src="${esc(e.poster)}" alt="${esc(e.name)}" title="${esc(e.name)}" data-open="${esc(e.slug)}" loading="lazy">`).join('')}</div>
  </section>`;
}
function athleticCard() {
  const [name, blurb, days] = ATHLETIC;
  const pics = uniq(days.flatMap(d => d[1].map(i => i[0]))).map(s => BY.get(s)).filter(Boolean).slice(0, 6);
  return `<section class="athletic">
    <div class="ath-text">
      <span class="ath-tag">Athletic build · kettlebells</span>
      <h2>${esc(name)}</h2>
      <p>${esc(blurb)}</p>
      <ul>${days.map(d => `<li><b>${esc(d[0])}</b> · ${d[1].length} exercises</li>`).join('')}</ul>
      <button class="btn acc" type="button" id="addAthletic">Add to my routines</button>
    </div>
    <div class="ath-pics">${pics.map(e => `<img src="${esc(e.poster)}" alt="${esc(e.name)}" title="${esc(e.name)}" data-open="${esc(e.slug)}" loading="lazy">`).join('')}</div>
  </section>`;
}
function templatePanel() {
  return `<div class="panel tool"><div class="row" style="justify-content:space-between"><h2 style="margin:0">Program templates</h2><button class="icon" type="button" id="toolClose" aria-label="Close">×</button></div>
    <p class="muted">Generic starting points. Add one, then edit any day to make it yours.</p>
    <div class="tpls">${TEMPLATES.map((t, i) => `<div class="tpl"><h3>${esc(t[0])}</h3><p class="muted">${esc(t[1])}</p>
      <ul>${t[2].map(d => `<li><b>${esc(d[0])}</b> · ${d[1].length} exercises</li>`).join('')}</ul>
      <button class="btn sm pri" type="button" data-tpl="${i}">Add ${t[2].length} days</button></div>`).join('')}</div></div>`;
}

/* ---------- paste-in importer ---------- */
const STOP = new Set(['the', 'a', 'an', 'with', 'on', 'of', 'and', 'to', 'for', 'in', 'or', 'w']);
const SYN = { db: 'dumbbell', dbs: 'dumbbell', bb: 'barbell', kb: 'kettlebell', ohp: 'overhead press', rdl: 'romanian deadlift', rdls: 'romanian deadlift', sldl: 'stiff leg deadlift', bw: 'bodyweight', ez: 'ez bar', tri: 'triceps', bi: 'biceps', pec: 'chest', 'pecs': 'chest', delt: 'delt', lats: 'lat', ghr: 'glute ham raise', bss: 'bulgarian split squat', mil: 'military' };
function norm(s) {
  return String(s).toLowerCase()
    .replace(/&/g, ' and ').replace(/pull[\s-]?downs?/g, 'pulldown').replace(/push[\s-]?downs?/g, 'pushdown')
    .replace(/pull[\s-]?ups?/g, 'pull up').replace(/push[\s-]?ups?/g, 'push up').replace(/chin[\s-]?ups?/g, 'chin up')
    .replace(/skull[\s-]?crushers?/g, 'skullcrusher').replace(/sit[\s-]?ups?/g, 'sit up').replace(/e-?z[\s-]?bar/g, 'ez bar')
    .replace(/[^a-z0-9]+/g, ' ').trim().split(' ')
    .flatMap(w => (SYN[w] || w).split(' '))
    .map(w => w.replace(/(ss)es$/, '$1').replace(/ies$/, 'y').replace(/yes$/, 'y').replace(/([^s])s$/, '$1'))
    .filter(w => w && !STOP.has(w));
}
let NAMEIDX = null;
// words that define the movement: a mismatch on these matters more than on anything else
const KEYW = new Set(norm('press curl row squat deadlift raise extension fly pulldown pushdown pull push lunge dip crunch thrust bridge shrug plank calf leg chest lateral front rear triceps biceps face hip split romanian incline decline overhead skullcrusher kickback pullover carry swing clean snatch jump step toe preacher hammer upright reverse'));
const EQW = new Set(norm('barbell dumbbell cable machine band kettlebell smith suspension trx plate ez landmine bodyweight'));
const MODW = new Set(norm('single one unilateral arm kneeling seated standing low high alternating half partial isometric hold banded deficit pause tempo wide close narrow'));
const GYM = new Set(['Barbell', 'Dumbbell', 'Cable Machine', 'Machine', 'Bodyweight', 'Pull-up Bar', 'Bench']);
function bestMatch(name) {
  NAMEIDX = NAMEIDX || EX.map(e => ({ e, cands: [e.name, ...(e.aliases || [])].map(n => { const l = norm(n); return Object.assign(new Set(l), { last: l[l.length - 1] }); }) }));
  const ql = norm(name), q = new Set(ql); if (!q.size) return { slug: null, score: 0 };
  const qEquip = [...q].some(w => EQW.has(w));
  let best = null, bs = 0;
  for (const { e, cands } of NAMEIDX) for (const c of cands) {
    let hit = 0; q.forEach(w => c.has(w) && hit++);
    let sc = 2 * hit / (q.size + c.size) + (hit === q.size ? .05 : 0);
    q.forEach(w => { if (KEYW.has(w) && !c.has(w)) sc *= .7; });
    c.forEach(w => { if (KEYW.has(w) && !q.has(w)) sc *= .85; if (MODW.has(w) && !q.has(w)) sc *= .92; });
    if (c.last === ql[ql.length - 1]) sc += .04;
    if (!qEquip && GYM.has(e.equipment[0])) sc += .03;
    if (sc > bs || (sc === bs && best && e.name.length < best.name.length)) { bs = sc; best = e; }
  }
  return { slug: bs >= .45 ? best.slug : null, guess: best?.slug, score: Math.min(1, bs) };
}

const RANGE = '(\\d+(?:\\.\\d+)?)(?:\\s*(?:-|–|to)\\s*(\\d+(?:\\.\\d+)?))?';
const RX = {
  sr: new RegExp('(\\d+)\\s*(?:x|×|\\*)\\s*' + RANGE, 'i'),
  setsOf: new RegExp('(\\d+)\\s*(?:working\\s*)?sets?(?:\\s*(?:of|x|×))?(?:\\s*' + RANGE + ')?', 'i'),
  reps: new RegExp(RANGE + '\\s*reps?\\b', 'i'),
  rpe: new RegExp('rpe\\s*[:@~]?\\s*~?' + RANGE, 'i'),
  rir: /(?:rir\s*[:~]?\s*(\d)|(\d)\s*rir)/i,
  rest: new RegExp('rest\\s*[:~]?\\s*~?' + RANGE + '\\s*(min|mins|minutes?|m|sec|secs|seconds?|s)?\\b', 'i'),
  warm: /(\d+)(?:\s*(?:-|–)\s*(\d+))?\s*warm[\s-]?ups?(?:\s*sets?)?/i,
  note: /notes?\s*:\s*(.+)$/i,
  paren: /\(([^)]{3,})\)/,
};
const restSecs = (v, unit) => { const n = +v; if (!n) return null; return /^s/i.test(unit || '') ? n : /^m/i.test(unit || '') || n <= 10 ? Math.round(n * 60) : n; };
const rangeOf = s => { const m = String(s || '').match(new RegExp(RANGE)); return m ? [Math.round(+m[1]), m[2] ? Math.round(+m[2]) : null] : [null, null]; };

function parseFree(line) {
  const o = { sets: null, reps: null, repsHi: null, rpe: '', rest: null, warm: 0, note: '' };
  let m, cut = line.length;
  const at = re => { const x = line.match(re); if (x) cut = Math.min(cut, x.index); return x; };
  if ((m = at(RX.sr))) { o.sets = +m[1]; o.reps = Math.round(+m[2]); o.repsHi = m[3] ? Math.round(+m[3]) : null; }
  else if ((m = at(RX.setsOf))) { o.sets = +m[1]; if (m[2]) { o.reps = Math.round(+m[2]); o.repsHi = m[3] ? Math.round(+m[3]) : null; } }
  if (o.reps == null && (m = at(RX.reps))) { o.reps = Math.round(+m[1]); o.repsHi = m[2] ? Math.round(+m[2]) : null; }
  if ((m = at(RX.rpe))) o.rpe = m[2] ? m[1] + '-' + m[2] : m[1];
  else if ((m = at(RX.rir))) o.rpe = String(10 - +(m[1] || m[2]));
  if ((m = at(RX.rest))) o.rest = restSecs(m[1], m[3]);
  if ((m = at(RX.warm))) o.warm = +(m[2] || m[1]);
  if ((m = at(RX.note))) o.note = m[1].trim();
  else if ((m = at(RX.paren))) o.note = m[1].trim();
  const sep = line.search(/\s[-–—|]\s|[:,\t]/); if (sep > 0) cut = Math.min(cut, sep);
  if (cut === line.length) { const d = line.search(/\s\d/); if (d > 0) cut = d; }
  o.name = line.slice(0, cut).replace(/[\s\-–—:|,@]+$/, '').trim();
  return o;
}

function parseProgram(text) {
  const lines = text.split(/\r?\n/);
  const days = []; let cur = null, weeks = 0, cols = null, stopped = false;
  const ensure = () => { if (!cur) { cur = { name: 'Day 1', items: [] }; days.push(cur); } return cur; };
  const HEAD = /^(day|week|push|pull|legs?|lower|upper|full|arms?|chest|back|shoulders?|session|workout|torso|limbs)\b/i;
  for (let raw of lines) {
    if (!raw.trim()) continue;
    const tabs = raw.includes('\t');
    let line = raw.replace(/^[\s#>*•\-–]+/, '').replace(/^\d+[.)]\s+/, '').replace(/\*\*/g, '').trim();
    if (!line) continue;
    if (tabs && /exercise/i.test(raw) && !cols) { // spreadsheet header row
      const h = raw.split('\t').map(c => c.trim().toLowerCase());
      const f = re => h.findIndex(c => re.test(c));
      cols = { name: f(/exercise/), warm: f(/warm/), sets: f(/working|^sets?$|sets/), reps: f(/reps?/), rpe: f(/rpe|rir|intensity|effort/), rest: f(/rest/), note: f(/note|cue/) };
      if (cols.sets === cols.warm) cols.sets = h.findIndex((c, i) => /sets?/.test(c) && i !== cols.warm);
      continue;
    }
    const wk = line.match(/^week\s*(\d+)/i);
    if (wk) { weeks++; if (weeks > 1) { stopped = true; break; } continue; }
    if (/rest\s*day/i.test(line) && line.length < 30) continue;
    let o;
    if (tabs && cols) {
      const c = raw.split('\t').map(x => x.trim()), g = k => (cols[k] >= 0 ? c[cols[k]] || '' : '');
      const name = g('name'), others = c.filter((x, i) => i !== cols.name && x);
      if (!name) continue;
      if (!others.length) { o = null; line = name; }
      else {
        const [r1, r2] = rangeOf(g('reps')), [p1, p2] = rangeOf(g('rpe').replace(/~/g, '')), rest = g('rest').match(new RegExp(RANGE + '\\s*(min|mins|minutes?|m|sec|secs|seconds?|s)?', 'i'));
        o = { name, sets: parseInt(g('sets')) || null, reps: r1, repsHi: r2, rpe: p1 ? (p2 ? p1 + '-' + p2 : String(p1)) : '', rest: rest ? restSecs(rest[1], rest[3]) : null, warm: (rangeOf(g('warm'))[1] || rangeOf(g('warm'))[0]) || 0, note: g('note') };
      }
    } else o = parseFree(line.replace(/\t+/g, ' · '));
    const noParams = !o || (o.sets == null && o.reps == null && !o.rpe && o.rest == null);
    if (noParams) {
      const nm = (o?.name || line).replace(/:$/, '');
      const mt = bestMatch(nm);
      if ((HEAD.test(nm) || /:$/.test(line)) && mt.score < .8 && nm.length < 48) { cur = { name: nm, items: [] }; days.push(cur); continue; }
      if (!o) o = { name: nm };
    }
    const mt = bestMatch(o.name);
    if (!o.name || (!mt.guess)) continue;
    ensure().items.push({ raw: line, slug: mt.slug, guess: mt.guess, score: mt.score, sets: o.sets || 3, reps: o.reps, repsHi: o.repsHi, rpe: o.rpe || '', rest: o.rest, warm: o.warm || 0, note: o.note || '' });
  }
  return { days: days.filter(d => d.items.length), stopped };
}

function importPanel() {
  const days = imp?.days || [];
  const n = days.reduce((a, d) => a + d.items.filter(i => i.slug).length, 0);
  return `<div class="panel tool">
    <div class="row" style="justify-content:space-between"><h2 style="margin:0">Paste a program</h2><button class="icon" type="button" id="toolClose" aria-label="Close">×</button></div>
    <p class="muted">Paste or type any program you follow. Put each day's name on its own line, then one exercise per line. Rows copied from a spreadsheet work too, as long as you include its header row (Exercise, Sets, Reps, RPE, Rest, Notes). Each exercise is matched to the 3D library, and you can swap any match before saving.</p>
    <div class="rt-meta"><label>Program name<input type="text" id="impName" value="${esc(imp?.program || '')}" placeholder="e.g. My PPL"></label></div>
    <textarea id="impText" rows="9" spellcheck="false" placeholder="Push day
Barbell bench press 3x6-8 RPE 8 rest 3 min
Incline dumbbell press 3x10, rest 2 min
Lateral raise 3 x 12-15 (slow on the way down)

Pull day
Pull-ups 3 sets of 8
Barbell row 3x8-10 RPE 8">${esc(imp?.text || '')}</textarea>
    <div class="row" style="margin-top:10px"><button class="btn pri" type="button" id="impParse">Match exercises</button>${days.length ? `<span class="muted">${n} matched across ${days.length} day${days.length > 1 ? 's' : ''}</span>` : ''}</div>
    ${imp?.stopped ? '<p class="warn">Only week 1 was imported. Later weeks usually repeat the same exercises; adjust the targets as you progress.</p>' : ''}
    ${imp && !days.length ? '<p class="warn">No exercises found. Check there is one exercise per line.</p>' : ''}
    ${days.map((d, di) => `<div class="imp-day" data-di="${di}">
      <label class="imp-dname">Day name<input type="text" data-dname value="${esc(d.name)}"></label>
      ${d.items.map((it, ii) => { const e = BY.get(it.slug || it.guess); return `<div class="imp-row ${it.slug ? (it.score < .75 ? 'check' : '') : 'miss'}" data-ii="${ii}">
        <img src="${esc(e.poster)}" alt="">
        <div><b>${it.slug ? esc(e.name) : 'No good match'}</b><small>“${esc(it.raw)}”</small>
          <small>${esc([`${it.sets} × ${it.reps ?? '?'}${it.repsHi ? '–' + it.repsHi : ''}`, it.rpe && 'RPE ' + it.rpe, it.rest && 'rest ' + clock(it.rest * 1000), it.warm && it.warm + ' warm-up'].filter(Boolean).join(' · '))}</small>
          ${it.slug && it.score < .75 ? '<span class="flag">Check this match</span>' : ''}${!it.slug ? `<span class="flag">Closest: ${esc(e.name)}. Tap Swap to pick one</span>` : ''}</div>
        <div class="act"><button class="btn sm" type="button" data-imp="swap">Swap</button><button class="icon" type="button" data-imp="rm" aria-label="Remove">×</button></div>
      </div>`; }).join('')}</div>`).join('')}
    ${n ? `<div class="row" style="margin-top:14px"><button class="btn acc" type="button" id="impSave">Save ${days.length} routine${days.length > 1 ? 's' : ''}</button></div>` : ''}
  </div>`;
}

/* ---------- events ---------- */
$('v-routines').addEventListener('click', async ev => {
  const t = ev.target;
  if (t.id === 'rNew') {
    const r = { id: uid(), name: 'New routine', program: '', items: [] };
    S.routines.push(r); rEdit = r.id; save(); renderRoutines();
    const inp = document.querySelector(`[data-rid="${r.id}"] [data-rname]`); inp?.scrollIntoView({ block: 'center' }); inp?.select(); return;
  }
  if (t.id === 'rImport') { rMode = rMode === 'import' ? '' : 'import'; return renderRoutines(); }
  if (t.id === 'rTpl') { rMode = rMode === 'templates' ? '' : 'templates'; return renderRoutines(); }
  const af = t.closest('[data-addfeat]');
  if (af) {
    const p = (window.PROGRAMS || []).find(x => x.key === af.dataset.addfeat);
    p.routines.forEach(r => S.routines.push({ id: uid(), name: r.name, program: r.program, items: r.items.map(i => ({ ...i })) }));
    save(); renderRoutines(); return toast(`Added ${p.title}: ${p.routines.length} routines`);
  }
  if (t.id === 'addAthletic') { fromTemplate(ATHLETIC).forEach(r => S.routines.push(r)); save(); renderRoutines(); return toast('Added Athletic kettlebell'); }
  if (t.closest('#toolClose')) { rMode = ''; return renderRoutines(); }
  if (t.dataset.tpl) {
    const tp = TEMPLATES[+t.dataset.tpl]; let name = tp[0], k = 2;
    while (programs().includes(name)) name = tp[0] + ' ' + k++;
    fromTemplate(tp).forEach(r => { r.program = name; S.routines.push(r); });
    save(); rMode = ''; renderRoutines(); return toast(`Added ${name}`);
  }
  if (t.id === 'impParse') {
    const text = $('impText').value, program = $('impName').value.trim();
    imp = { text, program, ...parseProgram(text) };
    if (!program && imp.days.length > 1) imp.program = 'Imported program';
    return renderRoutines();
  }
  if (t.id === 'impSave') {
    const program = $('impName').value.trim() || (imp.days.length > 1 ? 'Imported program' : '');
    imp.days.forEach(d => {
      const items = d.items.filter(i => i.slug).map(({ slug, sets, reps, repsHi, rpe, rest, warm, note }) => ({ slug, sets, reps, repsHi, rpe, rest, warm, note }));
      if (items.length) S.routines.push({ id: uid(), name: d.name, program, items });
    });
    save(); toast(`Saved ${imp.days.length} routine${imp.days.length > 1 ? 's' : ''}`); imp = null; rMode = ''; return renderRoutines();
  }
  const ib = t.closest('[data-imp]');
  if (ib) {
    const d = imp.days[+ib.closest('[data-di]').dataset.di], ii = +ib.closest('[data-ii]').dataset.ii, it = d.items[ii];
    if (ib.dataset.imp === 'rm') { d.items.splice(ii, 1); if (!d.items.length) imp.days.splice(imp.days.indexOf(d), 1); return renderRoutines(); }
    return openPicker('Swap exercise', ([s]) => { Object.assign(it, { slug: s, guess: s, score: 1 }); renderRoutines(); }, { single: true, query: norm(it.raw.split(/\d/)[0]).slice(0, 2).join(' ') });
  }
  if (t.dataset.pstart) return startRoutine(S.routines.find(r => r.id === t.dataset.pstart));
  if (t.closest('[data-pdel]')) {
    const p = t.closest('[data-prog]').dataset.prog, n = S.routines.filter(r => r.program === p).length;
    if (await ask(`Delete the program “${p}” and its ${n} routine${n > 1 ? 's' : ''}? Your workout history is kept.`, 'Delete')) { S.routines = S.routines.filter(r => r.program !== p); delete S.nextDay[p]; save(); renderRoutines(); }
    return;
  }
  const op = t.closest('[data-open]'); if (op) return openDetail(op.dataset.open);
  const b = t.closest('[data-r]'); if (!b) return;
  const r = S.routines.find(x => x.id === b.closest('[data-rid]').dataset.rid), i = +b.closest('[data-i]')?.dataset.i;
  const act = b.dataset.r, re = () => { delete r.starter; save(); renderRoutines(); };
  if (act === 'start') return startRoutine(r);
  if (act === 'edit') { rEdit = rEdit === r.id ? null : r.id; return renderRoutines(); }
  if (act === 'add') return openPicker('Add to ' + r.name, slugs => { slugs.forEach(s => r.items.push(newItem(s))); re(); });
  if (act === 'swap') return openPicker('Swap ' + BY.get(r.items[i].slug).name, ([s]) => { r.items[i].slug = s; re(); }, { single: true });
  if (act === 'dup') { const c = JSON.parse(JSON.stringify(r)); c.id = uid(); c.name = r.name + ' (copy)'; S.routines.splice(S.routines.indexOf(r) + 1, 0, c); rEdit = c.id; return re(); }
  if (act === 'del' && await ask(`Delete routine “${r.name}”?`, 'Delete')) { S.routines = S.routines.filter(x => x !== r); rEdit = null; save(); return renderRoutines(); }
  if (act === 'rm') { r.items.splice(i, 1); return re(); }
  if (act === 'up' || act === 'down') { const j = act === 'up' ? i - 1 : i + 1; [r.items[i], r.items[j]] = [r.items[j], r.items[i]]; return re(); }
});
$('v-routines').addEventListener('input', ev => {
  const t = ev.target;
  if (imp && (t.id === 'impText' || t.id === 'impName')) { imp[t.id === 'impText' ? 'text' : 'program'] = t.value; return; }
  if (t.dataset.dname !== undefined && imp) { imp.days[+t.closest('[data-di]').dataset.di].name = t.value; return; }
  const box = t.closest('[data-rid]'); if (!box) return;
  const r = S.routines.find(x => x.id === box.dataset.rid);
  if (t.dataset.rname !== undefined) r.name = t.value;
  if (t.dataset.rprog !== undefined) r.program = t.value.trim();
  if (t.dataset.rf) {
    const it = r.items[+t.closest('[data-i]').dataset.i], k = t.dataset.rf;
    it[k] = k === 'rpe' || k === 'note' ? t.value : t.value === '' ? null : Math.max(0, Math.round(+t.value));
  }
  delete r.starter; save();
});
// re-group when the program field loses focus, so typing isn't interrupted
$('v-routines').addEventListener('change', ev => {
  if (ev.target.id === 'rFile') return importRoutineFile(ev.target);
  if (ev.target.dataset.rprog !== undefined || ev.target.dataset.rname !== undefined) renderRoutines();
});

// Merge routines from a file (a program file, or the routines inside a full backup). Workout history is untouched.
async function importRoutineFile(input) {
  const f = input.files[0]; input.value = ''; if (!f) return;
  let d;
  try { d = JSON.parse(await f.text()); if (!Array.isArray(d.routines)) throw 0; }
  catch { return toast('That file has no Lift log routines in it'); }
  let dropped = 0;
  const incoming = d.routines.map(r => ({
    id: uid(), name: String(r.name || 'Routine').slice(0, 80), program: String(r.program || '').slice(0, 80),
    items: (r.items || []).filter(i => BY.has(i.slug) || (dropped++, false)).map(i => ({
      slug: i.slug, sets: +i.sets || 3, reps: i.reps ?? null, repsHi: i.repsHi ?? null, rpe: String(i.rpe || ''), rest: i.rest ?? null, warm: +i.warm || 0, note: String(i.note || ''),
    })),
  })).filter(r => r.items.length);
  if (!incoming.length) return toast('No routines found in that file');
  const progs = uniq(incoming.map(r => r.program).filter(Boolean)), clash = progs.filter(p => programs().includes(p));
  const msg = `Add ${incoming.length} routine${incoming.length > 1 ? 's' : ''}${progs.length ? ` in ${progs.length} program${progs.length > 1 ? 's' : ''}` : ''}?` +
    (clash.length ? ` This replaces your existing ${clash.map(p => '“' + p + '”').join(', ')}.` : '') + ' Your workout history is kept.';
  if (!await ask(msg, 'Import')) return;
  S.routines = S.routines.filter(r => !clash.includes(r.program)).concat(incoming);
  clash.forEach(p => delete S.nextDay[p]);
  save(); rMode = ''; renderRoutines();
  toast(`Imported ${incoming.length} routines` + (dropped ? ` (${dropped} unknown exercises skipped)` : ''));
}

/* =========================================================
   SETTINGS
   ========================================================= */
function renderSettings() {
  $('unit').value = S.settings.unit; $('bw').value = toDisp(S.settings.bw); $('rest').value = S.settings.rest;
  $('dataMsg').textContent = `${S.history.length} workouts, ${S.routines.length} routines, ${S.favs.length} favourites stored.`;
}
$('unit').onchange = e => { S.settings.unit = e.target.value; save(); renderSettings(); };
$('bw').oninput = e => { const v = fromDisp(e.target.value); if (v > 0) { S.settings.bw = v; save(); } };
$('rest').oninput = e => { S.settings.rest = Math.max(0, +e.target.value || 0); save(); };
$('exportBtn').onclick = () => {
  const blob = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' });
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: `lift-log-backup-${new Date().toLocaleDateString('en-CA')}.json` });
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  toast('Backup downloaded');
};
$('importFile').onchange = async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  try {
    const d = JSON.parse(await f.text());
    if (!Array.isArray(d.history) || !Array.isArray(d.routines)) throw 0;
    if (!await ask(`Replace your current data with this backup (${d.history.length} workouts, ${d.routines.length} routines)?`, 'Replace')) return;
    S = Object.assign(fresh(), d); save(); updateLive(); renderSettings(); toast('Backup imported');
  } catch { toast('That file is not a Lift log backup'); }
};
$('wipeBtn').onclick = async () => {
  if (!await ask('Erase all workouts, routines and favourites from this browser? Export a backup first if you might want them. This can\'t be undone.', 'Erase everything')) return;
  S = fresh(); save(); stopRest(); updateLive(); renderSettings(); toast('All data erased');
};

/* =========================================================
   ROUTER + boot
   ========================================================= */
const VIEWS = ['library', 'workout', 'history', 'progress', 'routines', 'settings'];
const RENDER = { library: renderLibrary, workout: renderWorkout, history: renderHistory, progress: renderProgress, routines: renderRoutines, settings: renderSettings };
let view = '';
function route() {
  const v = VIEWS.includes(location.hash.slice(1)) ? location.hash.slice(1) : (S.active ? 'workout' : 'library');
  view = v; stopVideo();
  VIEWS.forEach(x => $('v-' + x).hidden = x !== v);
  document.querySelectorAll('#tabs a').forEach(a => a.classList.toggle('on', a.dataset.v === v));
  RENDER[v]();
  scrollTo(0, 0);
}
// keep the phone screen on while a workout is running
let wake = null;
async function syncWake() {
  try {
    if (S.active && document.visibilityState === 'visible' && 'wakeLock' in navigator) { if (!wake) { wake = await navigator.wakeLock.request('screen'); wake.addEventListener('release', () => { wake = null; }); } }
    else if (wake) { await wake.release(); wake = null; }
  } catch { wake = null; }
}
document.addEventListener('visibilitychange', () => { syncWake(); if (document.visibilityState === 'visible' && restEnd > Date.now()) tickRest(); });
function updateLive() { $('liveDot').hidden = !S.active; syncWake(); }

buildFilters(); syncChips();
let qT;
$('q').addEventListener('input', () => { clearTimeout(qT); qT = setTimeout(() => { shown = 36; renderLibrary(); }, 120); });
$('sort').addEventListener('change', () => { shown = 36; renderLibrary(); });
$('filtBtn').addEventListener('click', () => { $('filters').hidden = !$('filters').hidden; });
$('filters').addEventListener('click', ev => { const c = ev.target.closest('[data-f]'); if (c) toggleFilter(c.dataset.f, c.dataset.v); });
$('activeChips').addEventListener('click', ev => {
  if (ev.target.id === 'clearF') { ['muscle', 'equip', 'pattern', 'level'].forEach(k => F[k].clear()); F.favs = false; shown = 36; syncChips(); return renderLibrary(); }
  const c = ev.target.closest('[data-f]'); if (c) toggleFilter(c.dataset.f, c.dataset.v);
});
$('moreBtn').addEventListener('click', () => { shown += 36; renderLibrary(); });
addEventListener('hashchange', route);
setInterval(() => { if (S.active && $('clock')) $('clock').textContent = clock(Date.now() - S.active.start); }, 1000);
addEventListener('storage', e => { if (e.key === KEY) { try { S = JSON.parse(e.newValue) || S; } catch {} updateLive(); } });

if (!EX.length) document.querySelector('main').innerHTML = '<div class="empty"><h2>Exercise data missing</h2><p>Keep data.js in the same folder as index.html.</p></div>';
else { updateLive(); route(); }
}
