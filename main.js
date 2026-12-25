{
const $ = id => document.getElementById(id), $app = $('app'), KEY = 'text-back.v1', GAPS = [1, 3, 7, 14, 30];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const day = () => { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const PHRASES = CHATS.flatMap(c => c.lines.map((l, i) => l.m && { key: hanzi(l.m), line: l, before: c.lines[i - 1] }).filter(Boolean));

/* ---------- saving ---------- */
let S = { due: {}, done: {}, sent: {} }, canSave = true;
const obj = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {};
function load() {
  try {
    const r = obj(JSON.parse(localStorage.getItem(KEY) || '{}')), n = { due: {}, done: {}, sent: {} };
    for (const p of PHRASES) { const d = obj(obj(r.due)[p.key]); if (Number.isInteger(d.at) && Number.isInteger(d.step)) n.due[p.key] = { at: d.at, step: Math.min(GAPS.length - 1, Math.max(0, d.step)) }; }
    for (const c of CHATS) for (const k of ['done', 'sent']) if (Number.isInteger(obj(r[k])[c.id])) n[k][c.id] = r[k][c.id];
    S = n;
  } catch (e) {}
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); canSave = true; } catch (e) { canSave = false; } }
const ready = () => PHRASES.filter(p => S.due[p.key] && S.due[p.key].at <= day()).sort((a, b) => S.due[a.key].at - S.due[b.key].at);
function grade(key, ok) {
  const d = S.due[key], early = d && d.at > day();
  if (!ok) S.due[key] = { step: 0, at: day() + 1 };
  else if (!d) S.due[key] = { step: 1, at: day() + GAPS[1] };
  else if (!early) { const step = Math.min(GAPS.length - 1, d.step + 1); S.due[key] = { step, at: day() + GAPS[step] }; } // replaying a chat early changes nothing
  save();
}

/* ---------- voice ---------- */
let voice = null, looked = false;
function pick() { const vs = speechSynthesis.getVoices(); if (vs.length) looked = true; voice = vs.find(v => /zh[-_]CN/i.test(v.lang)) || vs.find(v => /^zh/i.test(v.lang) && !/HK|TW/i.test(v.lang)) || null; }
if ('speechSynthesis' in window) { pick(); speechSynthesis.onvoiceschanged = () => { const had = looked; pick(); if (!had && $app.dataset.at === 'home') home(); }; }
// Recorded neural clips (audio/manifest.json, made by generate_audio.py): your friend and you have different voices.
// Any missing, blocked or failed clip falls back to the device voice. Opened as a file, the page skips the clips.
let clips = null, take = 0, last = null;
const player = typeof Audio === 'function' ? new Audio() : null;
if (player && location.protocol !== 'file:') fetch('audio/manifest.json').then(r => r.json()).then(j => { if (j && obj(j.clips) === j.clips) clips = j.clips; }).catch(() => {});
function hush() { take++; if (player) try { player.pause(); } catch (e) {} try { speechSynthesis.cancel(); } catch (e) {} }
function speak(text, slow) { if (!('speechSynthesis' in window)) return; const u = new SpeechSynthesisUtterance(text); u.lang = 'zh-CN'; if (voice) u.voice = voice; u.rate = slow ? .55 : .8; speechSynthesis.speak(u); }
// who: 'f' = your friend, 'm' = you.
function say(l, who = 'f', slow = false) {
  hush(); last = { l, who }; const text = hanzi(l), c = clips && clips[who + '|' + text], id = take;
  if (!Array.isArray(c) || !player) return speak(text, slow);
  const fall = () => { if (id === take) { take++; speak(text, slow); } };
  player.onerror = fall; player.src = c[slow ? 1 : 0];
  try { const p = player.play(); if (p && p.catch) p.catch(e => { if (!e || e.name !== 'AbortError') fall(); }); } catch (e) { fall(); }
}
const slowly = () => { if (last) say(last.l, last.who, true); };

/* ---------- copying a message ---------- */
async function copy(text, box) {
  try { await navigator.clipboard.writeText(text); box.innerHTML = '<p class="note">Copied. Paste it into Instagram or Messages.</p>'; }
  catch (e) { box.innerHTML = '<p class="note">Copying was blocked. Select the text below instead.</p><textarea rows="2" readonly></textarea>'; const a = box.querySelector('textarea'); a.value = text; a.focus(); a.select(); }
}
const text3 = (l, en) => `<span class="py" lang="zh-Latn">${esc(pinyin(l))}</span><span class="hz" lang="zh-CN">${esc(hanzi(l))}</span>${en ? `<span class="en">${esc(en)}</span>` : ''}`;
const card = p => `<div class="phrase"><div>${text3(p.l, p.en)}</div><div class="row"><button data-hear="${esc(p.l)}">Hear it</button><button data-slow="${esc(p.l)}">Slow</button><button data-copy="${esc(hanzi(p.l))}">Copy</button>${navigator.share ? `<button data-share="${esc(hanzi(p.l))}">Share</button>` : ''}</div><div class="out" role="status"></div></div>`;
function wire() {
  const all = (a, fn) => $app.querySelectorAll(`[${a}]`).forEach(b => b.onclick = () => fn(b, b.getAttribute(a)));
  all('data-hear', (b, l) => say(l, 'm')); all('data-slow', (b, l) => say(l, 'm', true)); all('data-copy', (b, t) => copy(t, b.closest('.phrase').querySelector('.out')));
  all('data-share', (b, t) => navigator.share({ text: t }).catch(e => { if (e.name !== 'AbortError') copy(t, b.closest('.phrase').querySelector('.out')); }));
  all('data-go', (b, v) => { if (v === 'home') home(); else if (v === 'phrases') phrases(); else if (v === 'review') review(); else chat(CHATS.find(c => c.id === v)); });
}
function page(html, at) { hush(); $app.className = ''; $app.dataset.at = at; $app.innerHTML = html; wire(); scrollTo(0, 0); }

/* ---------- pages ---------- */
function home() {
  const r = ready().length, next = CHATS.find(c => !S.done[c.id]), sent = Object.values(S.sent).reduce((a, b) => a + b, 0);
  const big = r ? ['review', `Practise ${r} ${r === 1 ? 'reply' : 'replies'} again`] : next ? [next.id, `${next === CHATS[0] ? 'Start' : 'Next'}: ${next.title}`] : null;
  page(`${SITE.back ? `<a href="${SITE.back}">All games</a>` : ''}<h1>Text Back</h1>
  <p>Practise a short chat in Mandarin, then send one message to a real friend.</p>
  ${looked && !voice ? '<p class="note">No Mandarin voice found on this device. You can still play by reading.</p>' : ''}${canSave ? '' : '<p class="note">This browser is not saving progress. Private browsing can cause that.</p>'}
  ${big ? `<button class="main" data-go="${big[0]}">${big[1]}</button>` : '<p class="note">Nothing to repeat today. Send your friend a message instead.</p>'}
  <button class="pick" data-go="phrases">Phrases to copy and send<small>${sent ? `${sent} sent` : ''}</small></button>
  ${GROUPS.map(g => `<section class="card"><h2>${g}</h2>${g === 'Grammar Traps' ? '<p class="soft">Each reply hides one tile that English speakers often pick by mistake.</p>' : ''}${CHATS.filter(c => c.group === g).map(c => `<button class="pick" data-go="${c.id}">${esc(c.title)}<small>${S.sent[c.id] ? 'Sent for real' : S.done[c.id] ? 'Practised' : ''}</small></button>`).join('')}</section>`).join('')}`, 'home');
}
function phrases() {
  page(`<button data-go="home" style="align-self:flex-start">Back</button><h1>Phrases to send</h1>
  <section class="card"><h2>Ask your friend first</h2><div class="phrase"><p>${ASK}</p><div class="row"><button data-copy="${esc(ASK)}">Copy</button>${navigator.share ? `<button data-share="${esc(ASK)}">Share</button>` : ''}</div><div class="out" role="status"></div></div></section>
  <section class="card"><h2>When you’re stuck</h2>${STUCK.map(card).join('')}</section>
  <section class="card"><h2>Start a chat</h2>${CHATS.map(c => card(c.send)).join('')}</section>
  <section class="card"><h2>Good to know</h2><p>To type Chinese on iPhone, add a keyboard in Settings, General, Keyboard: Chinese (Simplified), Pinyin. Type <b>nihao</b> and pick 你好.</p><p>These use simplified characters and Mandarin. Ask which your friend uses, as some people read traditional characters or speak Cantonese.</p></section>`, 'phrases');
}

/* ---------- a chat ---------- */
let R = null;
const chat = c => begin({ title: c.title, lines: c.lines, chat: c });
const review = () => begin({ title: 'Practise again', lines: ready().slice(0, 8).flatMap(p => [p.before, p.line]) });
function begin(o) {
  R = { ...o, i: 0, clean: 0, total: o.lines.filter(l => l.m).length, n: 0 };
  hush(); $app.className = 'chat'; $app.dataset.at = 'chat';
  $app.innerHTML = '<div class="top"><button id="leave">Leave</button><button id="slow" aria-label="Play the last message slowly">Slow</button><b id="count"></b></div><div id="thread"></div><section id="say"></section>';
  $('leave').onclick = home; $('slow').onclick = slowly; step();
}
function bubble(l) {
  const t = $('thread'), b = document.createElement('button'), mine = !!l.m; b.className = `b ${mine ? 'm' : 'f'}`; b.innerHTML = text3(l.f || l.m, mine ? l.en : ''); b.onclick = () => say(l.f || l.m, mine ? 'm' : 'f'); t.append(b);
  if (!mine) { const e = document.createElement('button'); e.className = 'link'; e.textContent = 'Show English'; e.onclick = () => { b.insertAdjacentHTML('beforeend', `<span class="en">${esc(l.en)}${l.tip ? ` (${esc(l.tip)})` : ''}</span>`); e.remove(); down(); }; t.append(e); }
  down();
}
const down = () => { const t = $('thread'); if (t) t.scrollTop = t.scrollHeight; };
function step() {
  let heard = null;
  while (R.i < R.lines.length && R.lines[R.i].f) { bubble(R.lines[R.i]); heard = R.lines[R.i].f; R.i++; }
  if (heard) say(heard, 'f');
  if (R.i >= R.lines.length) return finish();
  const l = R.lines[R.i], w = words(l.m).map(x => ({ hz: bare(x.hz), py: x.py.replace(/[,.!?“”]/g, '') }));
  R.n++; $('count').textContent = `Reply ${R.n} of ${R.total}`;
  R.q = { l, w, tray: shuffle([...w, ...(l.no ? words(l.no) : [])]).map((x, id) => ({ ...x, id })), line: [], misses: 0, msg: '', shown: false, need: w.length, noted: new Set() };
  compose();
}
function compose() {
  const q = R.q, tile = x => `<button data-t="${x.id}">${esc(x.py)}<small lang="zh-CN">${esc(x.hz)}</small>${q.misses ? `<i>${esc(MEANS[x.hz])}</i>` : ''}</button>`;
  $('say').innerHTML = `<p class="goal">Reply: ${esc(q.l.en)}</p><div class="tiles" id="line" aria-label="Your reply">${q.line.map(tile).join('')}</div>
  ${q.msg ? `<p class="bad" role="status">${q.msg}</p>` : ''}${q.misses && q.l.tip ? `<p class="soft">Tip: ${esc(q.l.tip)}</p>` : ''}${q.shown ? `<p>${text3(q.l.m, q.l.en)}</p>` : ''}
  <div class="tiles" id="tray" aria-label="Words">${q.tray.filter(x => !q.line.includes(x)).map(tile).join('')}</div>
  <button class="main" id="send" ${q.line.length ? '' : 'disabled'}>Send</button>${q.misses > 1 && !q.shown ? '<button id="show">Show me the answer</button>' : ''}`;
  $('tray').querySelectorAll('button').forEach(b => b.onclick = () => { q.line.push(q.tray.find(x => x.id === +b.dataset.t)); q.msg = ''; compose(); });
  $('line').querySelectorAll('button').forEach(b => b.onclick = () => { q.line = q.line.filter(x => x.id !== +b.dataset.t); q.msg = ''; compose(); });
  $('send').onclick = check; if ($('show')) $('show').onclick = () => { q.shown = true; q.line = []; q.msg = ''; say(q.l.m, 'm'); compose(); };
  down();
}
// Tell the other Mandarin games which word was missed: the next word of the answer the kept tiles begin.
const share = (x, ok) => { if (MEANS[x.hz]) try { Shared.note('text-back', { hz: x.hz, py: x.py, en: MEANS[x.hz] }, ok); } catch (e) {} };
function missed(q, keep) {
  const s = q.line.slice(0, keep).map(x => x.hz).join(''), right = [bare(hanzi(q.l.m)), ...(q.l.alt || [])], r = right.find(a => a.startsWith(s)) || right[0], rest = r.slice(s.length);
  const used = q.line.slice(0, keep).map(x => x.hz), left = q.w.filter(x => { const i = used.indexOf(x.hz); if (i < 0) return true; used.splice(i, 1); return false; }), x = left.filter(x => rest.startsWith(x.hz)).sort((a, b) => b.hz.length - a.hz.length)[0];
  if (x && !q.noted.has(x.hz)) { q.noted.add(x.hz); share(x, false); }
}
function check() {
  const q = R.q, got = q.line.map(x => x.hz).join(''), right = [bare(hanzi(q.l.m)), ...(q.l.alt || [])];
  if (!right.includes(got)) {
    // Keep the words that start a correct reply and return the rest.
    let keep = 0; q.line.reduce((s, x, i) => { s += x.hz; if (keep === i && right.some(r => r.startsWith(s))) keep = i + 1; return s; }, '');
    const short = keep === q.line.length; q.misses++; missed(q, keep); q.line = q.line.slice(0, keep);
    q.msg = short ? 'Good so far, but something is missing.' : keep ? 'The start is right. Try the rest again.' : 'Not quite. Try a different first word.'; compose(); return;
  }
  const ok = !q.misses; if (ok) { R.clean++; q.w.forEach(x => share(x, true)); } grade(hanzi(q.l.m), ok); bubble(q.l); say(q.l.m, 'm'); R.i++;
  $('say').innerHTML = '<p class="goal">Now say it aloud.</p><div class="row"><button id="again">Hear it again</button><button id="again-slow">Slow</button></div><button class="main" id="next">Continue</button>';
  $('again').onclick = () => say(q.l.m, 'm'); $('again-slow').onclick = () => say(q.l.m, 'm', true); $('next').onclick = step; $('live').textContent = 'Right.'; down();
}
function finish() {
  const c = R.chat; if (c) { S.done[c.id] = (S.done[c.id] || 0) + 1; save(); }
  try { Shared.done('text-back'); } catch (e) {}
  const end = `<button class="main" id="end">${c ? 'Now send one for real' : 'Finish'}</button>`;
  $('say').innerHTML = `<p class="goal">${R.clean} of ${R.total} right on the first try.</p><p class="soft">Missed replies come back tomorrow. The rest come back later.</p>${end}`; $('end').onclick = c ? () => real(c) : home; down();
}
function real(c) {
  const first = !Object.keys(S.sent).length;
  page(`<h1>Send one for real</h1><p>Copy this and send it to your friend. This app never sends anything itself.</p><section class="card">${card(c.send)}</section>
  <button class="main" id="sent">I sent it</button><button data-go="home">Not today</button>${first ? '<button data-go="phrases">Ask your friend first, in English</button>' : ''}
  <p class="soft">If the answer is hard to read on iPhone, press and hold the message to look for Translate. Try reading it yourself first.</p>`, 'real');
  $('sent').onclick = () => { S.sent[c.id] = (S.sent[c.id] || 0) + 1; save(); home(); };
}
document.addEventListener('visibilitychange', () => { if (document.hidden) hush(); else if ($app.dataset.at === 'home') { load(); home(); } });
addEventListener('pagehide', hush);
load(); save(); home();
}
