// Lessons page (vocabulary.html): lesson list + interactive exercises from vocab-lessons.js.
{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store = {get(k){try{return localStorage.getItem(k)}catch(e){return null}}, set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const norm = s => String(s).toLowerCase().replace(/[’‘]/g,"'").replace(/[.,!?]/g,'').replace(/\s+/g,' ').trim();
const okAns = (val, ans) => String(ans).split('|').some(a => norm(a) === norm(val));
let student = null;
try{ const s = JSON.parse(store.get('rs_student')||'null'); if(s && s.name && ['L19','L20'].includes(String(s.cls))) student = s; }catch(e){}
if(!student) location.replace('index.html');
else $('whoName').textContent = '👤 ' + student.name;

const LESSONS = window.VOCAB_LESSONS || [];
// ---- My word bank (same store as Speaking and words.html) ----
const bankKey = () => 'rs_vocab_' + (student.name + '|' + student.cls).toLowerCase();
const wnorm = s => String(s).toLowerCase().replace(/\s+/g, ' ').trim();
function getBank(){ try{ return JSON.parse(store.get(bankKey()) || '[]'); }catch(e){ return []; } }
function putBank(b){ if(window.WordSync) WordSync.commit(student, b); else store.set(bankKey(), JSON.stringify(b)); }
const inBank = w => getBank().some(x => wnorm(x.word) === wnorm(w));
function addWord(word, vi, note, example){
  const b = getBank(); if(b.some(x => wnorm(x.word) === wnorm(word))) return false;
  b.unshift({id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), word, vi: vi || '', note: note || '', example: example || '',
    topic: cur ? (cur.unit ? cur.unit + ' – ' : 'Lesson – ') + cur.title : 'My own words', added: Date.now(), box: 1, due: Date.now(), right: 0, wrong: 0});
  putBank(b); return true;
}
const cambridge = w => 'https://dictionary.cambridge.org/dictionary/english/' + encodeURIComponent(w.toLowerCase().trim().replace(/\s+/g, '-'));
// Vietnamese meaning, found automatically (MyMemory free translation). Empty if it can't be reached.
async function toVi(t){
  try{ const ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), 6000);
    const r = await fetch('https://api.mymemory.translated.net/get?langpair=en|vi&q=' + encodeURIComponent(t), {signal: ctl.signal}); clearTimeout(tm);
    const j = await r.json(); let v = (j && j.responseData && j.responseData.translatedText) || '';
    if(/MYMEMORY|INVALID|QUERY LENGTH/i.test(v) || wnorm(v) === wnorm(t)) v = ''; return v.trim();
  }catch(e){ return ''; }
}
function count(){ const n = $('wcount'); if(n) n.textContent = getBank().length; }
const hashId = location.hash.slice(1).split('/')[0];
const hashPart = (location.hash.slice(1).split('/')[1] || '').replace(/^hw=.*/, '');
// a lesson can have parts (tabs), e.g. Favourite subjects: Literature / Maths / Biology. cur = the part shown, merged with its lesson.
function pick(l, partId){
  if(!l || !l.parts) return l;
  const p = l.parts.find(x => x.id === partId) || l.parts[0];
  return Object.assign({}, l, p, {id: l.id + '-' + p.id, base: l.id, partId: p.id, title: l.title + ' – ' + p.name});
}
const hashOf = c => c.base ? c.base + '/' + c.partId : c.id;
// no lesson in the address = show the list of lessons only; a lesson opens when the student presses it
let cur = hashId ? pick(LESSONS.find(l => l.id === hashId), hashPart) || null : null;
// homework link from the home page: #<lesson>/hw=4,5 = the activities to do (positions in the exercises list)
let hw = (location.hash.match(/hw=([\d,]+)/) || [])[1]; hw = hw ? hw.split(',').map(Number) : [];
if(!cur || (cur.base || cur.id) !== hashId) hw = [];
const exName = ex => { const t = /^\d/.test(ex.title) ? ex.title : ex.title.split('. ')[0]; return t.length > 60 ? t.slice(0, 57) + '…' : t; };
function hwBanner(){
  if(!hw.length) return '';
  return `<section class="vbox hwbox"><h3>📝 Your homework in this lesson</h3><p class="note" style="margin:0 0 8px">Do these activities. Press one to go to it.</p><div class="acts" style="margin:0">${hw.filter(i => cur.exercises[i]).map(i => `<button type="button" class="btn" data-goex="${i}">${esc(exName(cur.exercises[i]))}</button>`).join('')}</div></section>`;
}
function hwMark(){ hw.forEach(i => { const sec = document.querySelector(`[data-ex="${i}"]`); if(sec) sec.classList.add('hw'); }); }

function voices(){ return (window.speechSynthesis ? speechSynthesis.getVoices() : []).filter(v => /^en[-_]/i.test(v.lang)); }
function best(pref){ const q = v => (/natural|neural/i.test(v.name)?10:/online|enhanced|premium/i.test(v.name)?7:/google/i.test(v.name)?5:0) + (pref && pref(v) ? 3 : 0); return voices().sort((a,b)=>q(b)-q(a))[0] || null; }
function utter(t, v, rate){ const u = new SpeechSynthesisUtterance(t); if(v){u.voice=v;u.lang=v.lang;} else u.lang='en-GB'; u.rate = rate||.9; return u; }
// long text: one sentence at a time (some browsers stop long speech after about 15 seconds)
function speakLong(t){ if(!window.speechSynthesis) return; speechSynthesis.cancel(); const v = best(v => /en[-_]gb/i.test(v.lang)); (t.match(/[^.!?]+[.!?]+["']?\s*|[^.!?]+$/g) || [t]).forEach(x => speechSynthesis.speak(utter(x.trim(), v, .9))); }
function speak(t){ if(!window.speechSynthesis) return; speechSynthesis.cancel(); speechSynthesis.speak(utter(t, best(v=>/en[-_]gb/i.test(v.lang)))); }
// two voices for a dialogue
function speakDialogue(lines){
  if(!window.speechSynthesis) return; speechSynthesis.cancel();
  const vs = voices(), names = [...new Set(lines.map(l=>l[0]))];
  const male = vs.find(v => /male|daniel|george|ryan|guy|david|arthur/i.test(v.name) && !/female/i.test(v.name));
  const female = vs.find(v => /female|samantha|sonia|libby|jenny|aria|kate|serena|karen|moira/i.test(v.name));
  const m = male || best(), f = female || vs.find(v => v !== m) || best();
  const narr = vs.find(v => v !== m && v !== f && /en[-_]gb/i.test(v.lang)) || vs.find(v => v !== m && v !== f) || m;
  // women's names get the female voice; the narrator gets a third voice; with only two speakers, the second is female
  const voiceOf = who => /narrator/i.test(who) ? narr : /^(ava|amy|megan|girl|woman|sarah|emma|anna)/i.test(who) ? f : /^(chris|ryan|boy|man|presenter)/i.test(who) ? m : (names.indexOf(who) % 2 ? f : m);
  lines.forEach(([who, text]) => speechSynthesis.speak(utter(text, voiceOf(who), .95)));
}

function doneIn(l){   // "✅ 3 of 7 activities done" on the lesson list
  const ids = (l.parts ? l.parts.map(p => [l.id + '-' + p.id, p.exercises]) : [[l.id, l.exercises]]);
  let n = 0, all = 0; ids.forEach(([id, exs]) => exs.forEach((ex, i) => { all++; if(WORK['lesson:' + id + ':' + i]?.done) n++; }));
  return n ? `<span class="ldone">✅ ${n} of ${all} activities done</span>` : '';
}
function lessonList(){
  if(cur){ $('lessons').innerHTML = `<button type="button" class="btn ghost" data-alllessons="1" style="width:auto">‹ All lessons</button><h2 class="lhead"><span class="note">${esc(cur.unit || '')}</span> ${esc(cur.base ? LESSONS.find(l => l.id === cur.base).title : cur.title)}</h2>`; return; }
  $('lessons').innerHTML = `<p class="note" style="margin:0">Choose a lesson.</p>` + LESSONS.map(l => `<button type="button" class="lcard" data-lesson="${esc(l.id)}"><span class="ico">🧩</span><span><span class="note">${esc(l.unit)}</span><b>${esc(l.title)}</b>${l.parts ? `<span class="note">${l.parts.map(p => esc(p.name)).join(' · ')}</span>` : ''}${doneIn(l)}</span></button>`).join('');
}
const sayB = t => `<button type="button" class="say" data-say="${esc(t)}" aria-label="Listen">🔊</button>`;

function exHTML(ex, i){
  const id = 'ex' + i;
  let h = `<section class="vbox" data-ex="${i}"><h3>${esc(ex.title)}</h3>`;
  if(ex.type === 'gap'){
    // word list beside the sentences (on top and sticky on phones); tap a word to put it in the gap you are on
    // word list beside the sentences (A–Z, in two columns when it is long); students type the words
    const bank = (ex.bank || (cur.examples ? cur.words.slice(0, cur.examples) : cur.words).map(w => w[0])).slice().sort((x, y) => x.localeCompare(y, 'en', {sensitivity: 'base'}));
    h += `<div class="gapwrap${bank.length > 10 ? ' long' : ''}"><aside class="wbank"><b>Word list (A–Z)</b><ul>${bank.map(w => `<li>${esc(w)}</li>`).join('')}</ul></aside><div class="gaps">`;
    h += ex.items.map(([a, ans, b], k) => `<div class="gapl">${k+1}. ${esc(a)} <input class="gin" data-ans="${esc(ans)}" aria-label="Gap ${k+1}" autocomplete="off" autocapitalize="off"> ${esc(b)}</div>`).join('');
    h += `</div></div>`;
  } else if(ex.type === 'match'){
    // the "match" exercise is played as Word Rush (the 60-second game from Roll & Speak)
    return `<section class="vbox" data-ex="${i}"><h3>${esc(ex.rushTitle || (String(i + 1) + '. 🎮 Word Rush'))}</h3>${ex.keepText ? `<div class="article">${ex.text}</div>` : ''}<div class="rush" data-rush="${i}"></div></section>`;
    h += `<div class="article">${ex.text}</div>` + ex.items.map(([m, ans], k) => `<div class="mrow"><span>${k+1}. ${esc(m)}</span><select class="msel" data-ans="${esc(ans)}" aria-label="Meaning ${k+1}"><option value="">– choose –</option>${ex.options.map(o=>`<option>${esc(o)}</option>`).join('')}</select></div>`).join('');
  } else if(ex.type === 'guess'){
    return h + `<p style="margin:0 0 6px">A game for the whole class on the big screen. Half of the class sees a word and explains it in English. The other half can't see the screen and guesses.</p>
      <p class="note" style="margin:0 0 12px">${cur.words.length} cards · an object = 1 point, an adjective = 2 points</p><button type="button" class="btn coral" data-guess="1">▶ Open the game</button></section>`;
  } else if(ex.type === 'pick'){
    h += ex.groups.map((g, k) => `<div class="pk" data-ans="${esc(g.answer.join('|'))}"><p style="margin:8px 0 2px"><b>${esc(g.q)}</b></p>${g.options.map(o=>`<label><input type="checkbox" value="${esc(o)}"><span>${esc(o)}</span></label>`).join('')}</div>`).join('');
  } else if(ex.type === 'dialogue'){
    let n = 0;
    h += `<div class="dl">${ex.lines.map(([who, text]) => `<b>${esc(who)}:</b><span>${esc(text).replace(/\{([^}]+)\}/g, (m, ans) => { const cont = ans[0] === '+'; if(cont) ans = ans.slice(1); else n++; return `<span style="white-space:nowrap">${cont ? '' : `(${n}) `}<input class="gin" data-ans="${ans}" aria-label="Gap ${n}" autocomplete="off" autocapitalize="off"></span>`; })}</span>`).join('')}</div>`;
  } else if(ex.type === 'cloze'){
    // listen and fill in: paragraphs with {answer} gaps ("{?}" = answer not set yet, so it isn't checked)
    if(ex.cue) h += `<div class="advice"><b>${esc(ex.cue.task)}</b><ul>${ex.cue.points.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`;
    if(ex.audio) h += `<div class="listen"><p class="note" style="margin:0 0 6px"><b>🎧 ${esc(ex.audioTitle || 'Listen')}</b> – listen and fill in the gaps.</p>${playerHTML(ex.audio)}</div>`;
    else if(ex.tts) h += `<div class="listen"><p class="note" style="margin:0 0 6px"><b>🎧 ${esc(ex.audioTitle || 'Listen')}</b> – listen and fill in the gaps.</p><div class="ap-row"><button type="button" class="btn coral" data-clozesay="${i}">🔊 Listen</button><button type="button" class="btn ghost" data-stop="1">⏹ Stop</button></div></div>`;
    let n = 0;
    h += `<div class="cloze">${ex.paras.map(pa => `<p>${esc(pa).replace(/\{([^}]+)\}/g, (m, ans) => { n++; ans = ans === '?' ? '' : ans; return `<span style="white-space:nowrap">(${n}) <input class="gin" data-ans="${ans}" aria-label="Gap ${n}" autocomplete="off" autocapitalize="off"></span>`; })}</p>`).join('')}</div>`;
  } else if(ex.type === 'mcq'){
    if(ex.advice) h += `<div class="advice"><b>${esc(ex.adviceTitle || 'Exam advice')}</b><ul>${ex.advice.map(a => `<li>${esc(a)}</li>`).join('')}</ul></div>`;
    if(ex.intro) h += `<p style="margin:0 0 8px"><b>${esc(ex.intro)}</b></p>`;
    h += `<div class="listen">${ex.audio ? `${playerHTML(ex.audio)}` : ex.script ? `<button class="btn coral" type="button" data-play="${i}">🔊 Listen</button><button class="btn ghost" type="button" data-stop="1">⏹ Stop</button><span class="note">Computer voice for now.</span>` : ''}</div>${ex.script ? `<div class="scriptwrap" data-sw="${i}">${scriptHTML(ex, i)}</div>` : ''}`;
    // questions sit in a grid; when the audioscript is open it goes on the left and the questions on the right
    h += `<div class="lgrid" data-lg="${i}"><div class="lscript"></div><div class="lqs">`;
    h += ex.questions.map((q, k) => `<div class="mq" data-ans="${q.answer}"><p><b>${k+1}. ${esc(q.q)}</b></p>${q.options.map((o, j) => `<label><input type="radio" name="mq${i}_${k}" value="${j}"><span class="lt">${'ABC'[j]}</span><span>${esc(o)}</span></label>`).join('')}</div>`).join('');
  } else if(ex.type === 'speak'){
    const key = 'vnotes_' + cur.id + '_' + (ex.notesKey || i) + '_' + (student ? student.user : '');
    h += `<ul>${ex.prompts.map(p=>`<li>${esc(p)} ${sayB(p)}</li>`).join('')}</ul><p class="note" style="margin:6px 0">Make notes first, then tell your partner. Your notes stay on this device.</p><textarea class="notes" data-key="${esc(key)}" placeholder="My activity: …">${esc(store.get(key)||'')}</textarea>`;
    if(ex.record) h += `<div class="rec" data-rec="${i}" data-max="${ex.record}"><h4>🎙️ Record your answer <span class="note">(up to ${Math.round(ex.record / 60)} minutes)</span></h4><p class="note" data-recwho style="margin:0 0 6px"></p>
      <div class="ap-row"><button type="button" class="btn coral" data-recgo="${i}">● Start recording</button><span class="rec-t">0:00 / ${fmt(ex.record)}</span></div>
      <div class="rec-out"></div><p class="note" style="margin:6px 0 0">When you press ■ Stop, your recording is sent to your teacher automatically. Listen to yourself and try again as many times as you like.</p></div>`;
    h += upHTML(ex, i);
    if(ex.sample){ let t = esc(ex.sample.text); (ex.sample.phrasal || []).forEach(p => { t = t.replace(new RegExp('\\b' + esc(p).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i'), m => `<mark>${m}</mark>`); });
      h += `<details class="script sample"><summary>💬 ${esc(ex.sample.title || 'Sample answer')} – look after you try</summary><p>${t}</p>${ex.sample.phrasal ? `<p class="note">${esc(ex.sample.label || 'Phrasal verbs used')}: ${ex.sample.phrasal.map(esc).join(', ')}</p>` : ''}<button type="button" class="btn ghost" data-say="${esc(ex.sample.text)}">🔊 Listen</button></details>`; }
    return h + '</section>';
  }
  h += `<div class="acts"><button class="btn" type="button" data-check="${i}">Check answers</button>${['mcq','cloze'].includes(ex.type) ? '' : `<button class="btn ghost" type="button" data-show="${i}">Show answers</button>`}<button class="btn ghost" type="button" data-reset="${i}">Try again</button>${ex.type==='dialogue' && ex.listen && !ex.audio ? `<button class="btn coral" type="button" data-listen="${i}">🔊 Listen and check</button>` : ''}<span class="score" id="sc${i}"></span></div>${ex.type === 'mcq' ? '</div></div>' : ''}</section>`;
  if(ex.audio) h += `<section class="vbox"><h3>${esc(ex.audioTitle || 'Listen and check')}</h3><p class="note" style="margin:0 0 8px">Listen to the dialogue and check your answers in Exercise 4.</p>${playerHTML(ex.audio)}</section>`;
  return h;
}

// ---- Audio player: play / pause, back and forward 5 s, a bar to move to any point, speed, and marked spots to listen to again ----
const fmt = t => isFinite(t) ? Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0') : '0:00';
function playerHTML(src, dur){
  return `<div class="ap"${dur ? ` data-dur="${dur}"` : ''}><audio preload="metadata" src="${esc(src)}"></audio>
  <div class="ap-row"><button type="button" class="ap-b" data-ap="back" title="Back 5 seconds">⏪ 5s</button><button type="button" class="ap-b ap-play" data-ap="play">▶ Play</button><button type="button" class="ap-b" data-ap="fwd" title="Forward 5 seconds">5s ⏩</button>
  <button type="button" class="ap-b" data-ap="speed" title="Speed">1×</button><button type="button" class="ap-b" data-ap="mark" title="Remember this spot">📍 Mark this spot</button></div>
  <div class="ap-row"><span class="ap-t">0:00</span><input type="range" class="ap-bar" min="0" max="100" step="0.1" value="0" aria-label="Move to a point in the recording"><span class="ap-d">0:00</span></div>
  <div class="ap-marks"></div><p class="note ap-help">Pause any time. Drag the bar or press ⏪ to listen again. Press 📍 to mark a spot, then press the mark to go back to it.</p></div>`;
}
const apOf = el => el.closest('.ap'), apAudio = ap => ap.querySelector('audio');
// recordings from the browser may not know their length: use the time we recorded
const apDur = ap => { const d = apAudio(ap).duration; return isFinite(d) && d > 0 ? d : +(ap.dataset.dur || 0); };
function apSync(ap){
  const a = apAudio(ap), d = apDur(ap); ap.querySelector('.ap-t').textContent = fmt(a.currentTime); ap.querySelector('.ap-d').textContent = fmt(d);
  if(!ap.dragging && d) ap.querySelector('.ap-bar').value = Math.min(100, a.currentTime / d * 100);
  ap.querySelector('.ap-play').textContent = a.paused ? '▶ Play' : '⏸ Pause';
}
// ---- Listening: the audioscript opens only after the recording has been heard NEED times (time really played, not skipped) ----
const NEED = 2;
// the recording's file name is part of the key, so a new recording starts the count again
const lkey = i => 'listen_' + cur.id + '_' + i + '_' + String((cur.exercises[i] || {}).audio || '').split('/').pop() + '_' + (student ? student.user : '');
const listens = i => +(store.get(lkey(i)) || 0);
function scriptHTML(ex, i){
  const n = ex.audio ? listens(i) : NEED;
  if(n < NEED) return `<div class="sbox locked"><span class="sico">🔒</span><div><b>AUDIOSCRIPT</b><div>Listen to the whole recording <b>${NEED} times</b> to open the audioscript.</div>
    <div class="sdots">${Array.from({length: NEED}, (_, k) => `<span class="${k < n ? 'on' : ''}">🎧 ${k + 1}</span>`).join('')}<span class="note">Listened: ${n} / ${NEED}</span></div></div></div>`;
  const on = !!splitOpen[i];
  return `<button type="button" class="sbox open${on ? ' shown' : ''}" data-sopen="${i}"><span class="sico">📄</span><span><b>${on ? 'AUDIOSCRIPT – SHOWN BELOW' : 'AUDIOSCRIPT – OPEN NOW'}</b><br><span class="note">${on ? 'The audioscript is next to the questions (above them on a phone). Press here to hide it.' : `You listened ${n} times. Press here to read the audioscript next to the questions.`}</span></span></button>`;
}
const splitOpen = {};
function scriptBody(ex){ return `<h4>📄 Audioscript</h4>${ex.script.map(([w, t]) => `<p><b>${esc(w)}:</b> ${esc(t)}</p>`).join('')}`; }
function toggleSplit(i){
  const ex = cur.exercises[i], g = document.querySelector(`[data-lg="${i}"]`); if(!g) return;
  splitOpen[i] = !splitOpen[i]; g.classList.toggle('split', splitOpen[i]); g.querySelector('.lscript').innerHTML = splitOpen[i] ? scriptBody(ex) : '';
  const w = document.querySelector(`[data-sw="${i}"]`); if(w) w.innerHTML = scriptHTML(ex, i);
  if(splitOpen[i]) g.closest('.vbox').scrollIntoView({behavior: 'smooth', block: 'start'});
}
document.addEventListener('timeupdate', e => {
  const a = e.target; if(a.tagName !== 'AUDIO') return; const sec = a.closest('[data-ex]'); if(!sec) return;
  const i = +sec.dataset.ex, ex = cur.exercises[i]; if(!ex || !ex.script || !ex.audio) return;
  const dt = a.currentTime - (a._last || 0); a._last = a.currentTime;
  if(dt > 0 && dt < 1.5) a._heard = (a._heard || 0) + dt;   // count only normal playing, not jumps
  const d = a.duration; if(isFinite(d) && d > 0 && a._heard >= d * 0.85){ a._heard = 0; store.set(lkey(i), String(listens(i) + 1)); const w = document.querySelector(`[data-sw="${i}"]`); if(w) w.innerHTML = scriptHTML(ex, i); }
}, true);
document.addEventListener('seeked', e => { if(e.target.tagName === 'AUDIO') e.target._last = e.target.currentTime; }, true);
['timeupdate', 'loadedmetadata', 'play', 'pause', 'ended'].forEach(t => document.addEventListener(t, e => { if(e.target.tagName === 'AUDIO' && apOf(e.target)) apSync(apOf(e.target)); }, true));
document.addEventListener('play', e => { if(e.target.tagName === 'AUDIO'){ document.querySelectorAll('audio').forEach(a => { if(a !== e.target) a.pause(); }); if(window.speechSynthesis) speechSynthesis.cancel(); } }, true);
document.addEventListener('input', e => { if(!e.target.matches('.ap-bar')) return; const ap = apOf(e.target), a = apAudio(ap); ap.dragging = true;
  if(apDur(ap)){ a.currentTime = e.target.value / 100 * apDur(ap); ap.querySelector('.ap-t').textContent = fmt(a.currentTime); } });
document.addEventListener('change', e => { if(e.target.matches('.ap-bar')) apOf(e.target).dragging = false; });
// ---- Recorder (Activity 6) ----
let rec = null;
async function recStart(i){
  const box = document.querySelector(`[data-rec="${i}"]`), max = +box.dataset.max, btn = box.querySelector('[data-recgo]'), tEl = box.querySelector('.rec-t');
  if(rec){ rec.stop(); return; }
  if(!navigator.mediaDevices || !window.MediaRecorder){ box.querySelector('.rec-out').innerHTML = '<p class="note">This browser can\'t record. Try Chrome or Safari.</p>'; return; }
  let stream; try{ stream = await navigator.mediaDevices.getUserMedia({audio: true}); }
  catch(e){ box.querySelector('.rec-out').innerHTML = '<p class="note">Please allow the microphone (press the 🔒 or 🎙️ next to the web address), then try again.</p>'; return; }
  document.querySelectorAll('audio').forEach(a => a.pause()); if(window.speechSynthesis) speechSynthesis.cancel();
  let mr; try{ mr = new MediaRecorder(stream, {audioBitsPerSecond: 32000}); }catch(e){ mr = new MediaRecorder(stream); }
  const chunks = [], t0 = Date.now(); rec = mr;
  mr.ondataavailable = e => { if(e.data.size) chunks.push(e.data); };
  const tick = setInterval(() => { const s = (Date.now() - t0) / 1000; tEl.textContent = fmt(s) + ' / ' + fmt(max); if(s >= max) mr.stop(); }, 250);
  mr.onstop = () => { clearInterval(tick); const secs = Math.round((Date.now() - t0) / 100) / 10; stream.getTracks().forEach(t => t.stop()); rec = null;
    btn.textContent = '● Record again'; btn.classList.remove('recording');
    const blob = new Blob(chunks, {type: mr.mimeType || 'audio/webm'}), url = URL.createObjectURL(blob), ext = /mp4|aac/.test(blob.type) ? 'm4a' : /ogg/.test(blob.type) ? 'ogg' : 'webm';
    const name = 'Lesson-' + (cur.unit || '').replace(/\D/g, '') + '-speaking-' + (student.user || 'me') + '.' + ext;
    box.querySelector('.rec-out').innerHTML = playerHTML(url, secs) + `<div class="acts"><a class="btn ghost" href="${url}" download="${esc(name)}" style="text-decoration:none">⬇ Save my recording</a><span class="note rec-sent"></span></div>`;
    if(secs >= 3 && window.RecStore) RecStore.put(recKey(i), blob, secs);
    if(secs >= 3) sendVoice(i, blob, Math.round(secs), box.querySelector('.rec-sent'));
    recBlobs[i] = {blob, secs}; const uv = document.querySelector(`[data-up="${i}"] .up-voice`);
    if(uv && secs >= VOICE_MIN) uv.innerHTML = upVoiceHTML(i); else if(uv) uv.innerHTML = `<p class="note" style="margin:0 0 6px">Your recording was ${Math.round(secs)} seconds. Speak for at least ${VOICE_MIN} seconds so the AI can upgrade what you said – or write your answer here.</p>`; };
  mr.start(1000); btn.textContent = '■ Stop'; btn.classList.add('recording'); box.querySelector('.rec-out').innerHTML = '<p class="note">🔴 Recording… speak now. It stops by itself after ' + Math.round(max / 60) + ' minutes.</p>';
}
// ---- Send results and recordings to the teacher (Google Sheet + Drive, through the Worker /class) ----
const CLASS_URL = ((window.ROLL_SPEAK_CONFIG && window.ROLL_SPEAK_CONFIG.aiUrl) || 'https://ielts-l19-l20.dothithanhdung.workers.dev').replace(/\/+$/, '') + '/class';
const noSend = () => !student || student.user === 'teacher';
async function sendWork(body){
  if(noSend()) return {ok: false};
  try{ const r = await fetch(CLASS_URL, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({...body, name: student.name, cls: student.cls}), keepalive: body.type !== 'voice_add'});
    return await r.json(); }catch(e){ return {ok: false, error: e.message}; }
}
const itemOf = i => 'lesson:' + cur.id + ':' + i;
const labelOf = (i, what) => `${cur.unit || 'Lesson'} · ${cur.title} · ${what || exName(cur.exercises[i])}`;
function report(i, score, total, answers, what, state){ if(!total) return; sendWork({type: 'res_add', item: itemOf(i), label: labelOf(i, what), score, total, answers, state}); }
// ---- Saved work: each student's answers stay after they log out (this device + the class Google Sheet, so any device) ----
// WORK[item] = {s: answers, score, total, t, done}. s = {g: typed/selected gaps, p: ticked boxes per group, m: chosen A/B/C}
const WORK_KEY = () => 'lwork_v1_' + (student ? student.user : '');
let WORK = {}; try{ WORK = JSON.parse(store.get(WORK_KEY()) || '{}') || {}; }catch(e){}
const saveWork = () => store.set(WORK_KEY(), JSON.stringify(WORK));
const secOf = i => document.querySelector(`[data-ex="${i}"]`);
function stateOf(sec){
  return {g: [...sec.querySelectorAll('.gin, .msel')].map(e => e.value), p: [...sec.querySelectorAll('.pk')].map(g => [...g.querySelectorAll('input')].map(c => c.checked ? 1 : 0).join('')),
    m: [...sec.querySelectorAll('.mq')].map(g => { const c = g.querySelector('input:checked'); return c ? c.value : ''; })};
}
const hasAns = st => st && ((st.g || []).some(Boolean) || (st.p || []).some(x => /1/.test(x)) || (st.m || []).some(Boolean));
function applyState(sec, st){
  if(!st) return;
  sec.querySelectorAll('.gin, .msel').forEach((e, k) => { e.value = (st.g || [])[k] || ''; });
  sec.querySelectorAll('.pk').forEach((g, k) => g.querySelectorAll('input').forEach((c, j) => { c.checked = String((st.p || [])[k] || '')[j] === '1'; }));
  sec.querySelectorAll('.mq').forEach((g, k) => g.querySelectorAll('input').forEach(c => { c.checked = c.value === String((st.m || [])[k] || ''); }));
}
const dayOf = t => { try{ return new Date(t).toLocaleDateString('en-GB', {day: 'numeric', month: 'short'}); }catch(e){ return ''; } };
// w.open = when the student started changing or redoing a finished activity (their new answers are not marked until they press Check)
const recKey = i => (student ? student.user : '') + '|' + itemOf(i) + '|1';
function doneBar(i){
  const w = WORK[itemOf(i)]; if(!w || !w.done) return '';
  const ex = cur.exercises[i], scored = ['gap','pick','dialogue','mcq','cloze'].includes(ex.type), has = scored && hasAns(w.s);
  const score = w.total && ex.type !== 'speak' ? (ex.type === 'match' ? `${w.score} of ${w.total} right` : `${w.score} / ${w.total}`) : '';
  if(scored && w.open) return `<div class="donebar" data-db="${i}"><span>🔁 You are doing this again. Last time (${esc(dayOf(w.t))}): <b>${score}</b>.</span></div>`;
  return `<div class="donebar" data-db="${i}"><span>✅ <b>Done</b> on ${esc(dayOf(w.t))}${score ? ` – ${score}` : ''}.${has ? ' Your answers are below.' : ''}</span>
    ${scored ? `<span class="acts" style="margin:0">${has ? `<button type="button" class="btn ghost sm" data-keep="${i}">✏️ Keep my answers and change them</button>` : ''}<button type="button" class="btn ghost sm" data-redo="${i}">🔁 Redo from the beginning</button></span>` : ''}</div>`;
}
// put saved answers back into one activity (finished ones show their marks again and ask: keep or redo?)
function restore(i){
  const sec = secOf(i), w = WORK[itemOf(i)]; if(!sec || !w) return;
  sec.querySelector('.donebar')?.remove();
  if(w.s) applyState(sec, w.s);
  if(w.done){ const h = sec.querySelector('h3'); if(h) h.insertAdjacentHTML('afterend', doneBar(i));
    if(!w.open && w.s && hasAns(w.s) && sec.querySelector('[data-check]')) check(i, false, true); }
}
// the last recording of a speaking activity (kept on this device)
async function restoreRec(i){
  const item = itemOf(i), box = document.querySelector(`[data-rec="${i}"]`); if(!box || !window.RecStore) return;
  const r = await RecStore.get(recKey(i)); if(!r || !box.isConnected || !cur || itemOf(i) !== item || rec || box.querySelector('.rec-out').innerHTML) return;
  box.querySelector('.rec-out').innerHTML = `<p class="note" style="margin:6px 0">🎧 Your last recording (${esc(dayOf(r.t))}). To redo it, press Record again.</p>` + playerHTML(URL.createObjectURL(r.blob), r.secs);
  box.querySelector('[data-recgo]').textContent = '● Record again';
  recBlobs[i] = {blob: r.blob, secs: r.secs}; const uv = document.querySelector(`[data-up="${i}"] .up-voice`); if(uv && r.secs >= VOICE_MIN) uv.innerHTML = upVoiceHTML(i);
}
function restoreAll(){ Object.keys(recBlobs).forEach(k => delete recBlobs[k]); cur.exercises.forEach((ex, i) => { restore(i); if(ex.record) restoreRec(i); }); }
// answers from other devices (the class sheet): the newest copy wins
async function pullWork(){
  if(noSend()) return;
  try{ const r = await fetch(CLASS_URL, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({type: 'asg_list', mine: true, name: student.name, cls: student.cls})});
    const j = await r.json(); if(!j || !Array.isArray(j.mine)) return;
    const changed = [];
    j.mine.forEach(x => { if(!/^lesson:/.test(x.item)) return; const w = WORK[x.item];
      if(!w || !w.done || new Date(x.t) > new Date(w.open || w.t || 0)){ WORK[x.item] = {s: x.state || (w && w.s) || null, score: x.score, total: x.total, t: x.t, done: 1}; changed.push(x.item); } });
    if(!changed.length) return; saveWork();
    if(cur) cur.exercises.forEach((ex, i) => { if(changed.includes(itemOf(i))){ const a = document.activeElement; if(!(a && secOf(i)?.contains(a))) restore(i); } });
    lessonList();
  }catch(e){}
}
async function sendVoice(i, blob, secs, statusEl){
  if(noSend() || !blob || !blob.size) return;
  if(blob.size > 2000000 && window.shrinkAudio){ if(statusEl) statusEl.textContent = '⏳ Making your recording smaller to send…'; blob = await shrinkAudio(blob); }
  if(blob.size > 2000000){ if(statusEl) statusEl.textContent = 'This recording is too long to send. Your teacher can hear recordings up to about 3 minutes.'; return; }
  if(statusEl) statusEl.textContent = '⏳ Sending your recording to your teacher…';
  const data = await new Promise(res => { const fr = new FileReader(); fr.onload = () => res(String(fr.result).split(',')[1]); fr.onerror = () => res(''); fr.readAsDataURL(blob); });
  const ex = cur.exercises[i];
  const j = await sendWork({type: 'voice_add', item: itemOf(i), q: '1', text: (ex.title + ' – ' + (ex.prompts || []).join(' / ')).slice(0, 400), heard: '', mime: (blob.type || 'audio/webm').split(';')[0], data});
  if(j && j.ok){ report(i, 1, 1, [{q: 1, s: 'Recorded answer', a: secs + ' seconds', ok: true, c: ''}], 'Speaking (recorded)'); if(statusEl) statusEl.textContent = '✓ Sent to your teacher.'; }
  else if(statusEl) statusEl.textContent = '⚠ Could not send the recording to your teacher. Press ⬇ to save it and send it another way.';
}
function apClick(b){
  const ap = apOf(b), a = apAudio(ap), k = b.dataset.ap;
  if(k === 'play'){ if(a.paused) a.play(); else a.pause(); }
  else if(k === 'back') a.currentTime = Math.max(0, a.currentTime - 5);
  else if(k === 'fwd') a.currentTime = Math.min(apDur(ap) || 0, a.currentTime + 5);
  else if(k === 'speed'){ const r = a.playbackRate === 1 ? .75 : a.playbackRate === .75 ? 1.25 : 1; a.playbackRate = r; b.textContent = r + '×'; }
  else if(k === 'mark'){ const t = a.currentTime; const d = document.createElement('button'); d.type = 'button'; d.className = 'ap-m'; d.dataset.ap = 'go'; d.dataset.t = t; d.textContent = '📍 ' + fmt(t); ap.querySelector('.ap-marks').appendChild(d); }
  else if(k === 'go'){ a.currentTime = +b.dataset.t; a.play(); }
  apSync(ap);
}

// ---- ✨ Upgrade my answer (AI, Gemini Flash-Lite through the class Worker; the key stays in the Worker) ----
const AI_URL = ((window.ROLL_SPEAK_CONFIG && window.ROLL_SPEAK_CONFIG.aiUrl) || '').trim().replace(/\/+$/, '');
const UP_MAX = 11, UP_MIN = 15;   // upgrades per student per day: the free Flash-Lite key allows about 500 AI requests a day, shared by 43 students (L19 + L20) and the Speaking page; fewest words
const isTeacher = () => student && student.user === 'teacher';
const upDayKey = () => 'rs_aiup_' + (student ? student.user : '') + '_' + new Date().toLocaleDateString('en-CA');
const upUsed = () => +(store.get(upDayKey()) || 0);
const upKey = (ex, i) => 'vup_' + cur.id + '_' + (ex.notesKey || i) + '_' + (student ? student.user : '');
const wc = t => String(t).trim().split(/\s+/).filter(Boolean).length;
function upLeft(){ return isTeacher() ? '' : `You can upgrade ${Math.max(0, UP_MAX - upUsed())} more answer${UP_MAX - upUsed() === 1 ? '' : 's'} today.`; }
function upHTML(ex, i){
  if(!AI_URL) return '';
  let saved = null; try{ saved = JSON.parse(store.get(upKey(ex, i)) || 'null'); }catch(e){}
  return `<div class="upbox" data-up="${i}"><h4>✨ Upgrade my answer</h4>
    <div class="up-voice">${recBlobs[i] && recBlobs[i].secs >= VOICE_MIN ? upVoiceHTML(i) : `<p class="note" style="margin:0 0 6px">🎙️ Record your answer above for at least ${VOICE_MIN} seconds and the AI can upgrade what you <b>said</b> – no typing. Or write it here (at least ${UP_MIN} words).</p>`}</div>
    <textarea class="notes upin" data-key="${esc(upKey(ex, i))}_text" placeholder="I'd like to talk about …">${esc(store.get(upKey(ex, i) + '_text') || '')}</textarea>
    <div class="ap-row"><button type="button" class="btn" data-upgo="${i}">✨ Upgrade my answer</button><span class="note up-wc">${wc(store.get(upKey(ex, i) + '_text') || '')} words</span></div>
    <p class="note up-left" style="margin:4px 0 0">${upLeft()}</p>
    <div class="up-out">${saved ? upResult(saved) : ''}</div></div>`;
}
// ---- Upgrade from the recording (30 s or more): the audio goes to the AI as a small WAV file, the AI writes what the student said and upgrades it ----
const VOICE_MIN = 30, recBlobs = {};
function upVoiceHTML(i){ return `<p class="note" style="margin:0 0 6px">You spoke for <b>${Math.round(recBlobs[i].secs)} seconds</b>. Press the button and the AI will write what you said and upgrade it – no typing.</p><div class="ap-row"><button type="button" class="btn coral" data-upvoice="${i}">✨ Upgrade my spoken answer</button></div><p class="note" style="margin:6px 0">Or write your answer below:</p>`; }
async function toWav16k(blob){
  const AC = window.AudioContext || window.webkitAudioContext; const ac = new AC();
  const buf = await new Promise((ok, bad) => blob.arrayBuffer().then(ab => ac.decodeAudioData(ab, ok, bad)).catch(bad)); try{ ac.close(); }catch(e){}
  const rate = 16000, len = Math.ceil(buf.duration * rate), off = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(1, len, rate);
  const src = off.createBufferSource(); src.buffer = buf; src.connect(off.destination); src.start(0);
  const pcm = (await off.startRendering()).getChannelData(0), out = new DataView(new ArrayBuffer(44 + pcm.length * 2));
  const w = (o, t) => { for(let k = 0; k < t.length; k++) out.setUint8(o + k, t.charCodeAt(k)); };
  w(0, 'RIFF'); out.setUint32(4, 36 + pcm.length * 2, true); w(8, 'WAVE'); w(12, 'fmt '); out.setUint32(16, 16, true); out.setUint16(20, 1, true); out.setUint16(22, 1, true);
  out.setUint32(24, rate, true); out.setUint32(28, rate * 2, true); out.setUint16(32, 2, true); out.setUint16(34, 16, true); w(36, 'data'); out.setUint32(40, pcm.length * 2, true);
  for(let k = 0; k < pcm.length; k++){ const v = Math.max(-1, Math.min(1, pcm[k])); out.setInt16(44 + k * 2, v < 0 ? v * 0x8000 : v * 0x7fff, true); }
  const bytes = new Uint8Array(out.buffer); let bin = ''; for(let k = 0; k < bytes.length; k += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(k, k + 0x8000));
  return btoa(bin);
}
async function upVoiceGo(i){
  const ex = cur.exercises[i], box = document.querySelector(`[data-up="${i}"]`), out = box.querySelector('.up-out'), btn = box.querySelector('[data-upvoice]'), rb = recBlobs[i];
  if(!rb) return;
  if(!isTeacher() && upUsed() >= UP_MAX){ out.innerHTML = `<p class="up-msg">You have used your ${UP_MAX} upgrades for today. Come back tomorrow!</p>`; return; }
  btn.disabled = true; out.innerHTML = '<p class="note">🎧 The AI is listening to your answer…</p>';
  let audio; try{ audio = await toWav16k(rb.blob); }catch(e){ btn.disabled = false; out.innerHTML = '<p class="up-msg">This browser could not prepare the recording. Please write your answer instead.</p>'; return; }
  const question = ex.title.replace(/^\d+\.\s*/, '') + (ex.prompts ? ' ' + ex.prompts.join(' ') : '');
  const res = await upAsk({question, part: 0, answer: '', audio, mime: 'audio/wav', secs: Math.round(rb.secs), level: 'IELTS Speaking, target band 6-6.5 (B2)'},
    ms => { out.innerHTML = `<p class="note">⏳ Lots of students are using the AI right now. Trying again in ${Math.round(ms / 1000)} seconds…</p>`; });
  btn.disabled = false;
  if(!res.data){ out.innerHTML = `<p class="up-msg">${res.msg}${/setup|could not answer/i.test(res.msg) ? ' (If this keeps happening, your teacher needs to update the class Worker.)' : ''}</p>`; return; }
  if(!isTeacher()) store.set(upDayKey(), String(upUsed() + 1));
  const said = String(res.data.transcript || '').trim();
  if(said){ const ta = box.querySelector('.upin'); ta.value = said; store.set(ta.dataset.key, said); const n = box.querySelector('.up-wc'); if(n) n.textContent = wc(said) + ' words'; }
  store.set(upKey(ex, i), JSON.stringify(res.data));
  out.innerHTML = (said ? `<p class="note">📝 What you said is in the box above.</p>` : '') + upResult(res.data); box.querySelector('.up-left').textContent = upLeft();
  if(!isTeacher()) fetch(AI_URL + '/log', {method: 'POST', headers: {'Content-Type': 'text/plain'}, body: JSON.stringify({type: 'attempt',
    id: Date.now().toString(36), name: student.name, cls: student.cls, topic: cur.unit || 'Lesson', group: cur.title, question,
    speakSecs: Math.round(rb.secs), words: wc(said), answer: said || '(spoken)', upgraded: res.data.upgraded})}).catch(() => {});
}
function upResult(d){
  const words = (d.words || []).filter(w => w && w.word);
  return `${d.praise ? `<p class="up-praise">👏 ${esc(d.praise)}</p>` : ''}
  <div class="up-ans"><b>Your upgraded answer</b><p>${esc(d.upgraded || '')}</p><button type="button" class="btn ghost sm" data-say="${esc(d.upgraded || '')}">🔊 Listen</button></div>
  ${(d.changes || []).length ? `<b>Changes</b><ul class="up-ch">${d.changes.map(c => `<li><s>${esc(c.from || '')}</s> → <b>${esc(c.to || '')}</b>${c.why ? ` <span class="note">(${esc(c.why)})</span>` : ''}</li>`).join('')}</ul>` : ''}
  ${words.length ? `<b>New words</b><table class="wtable"><tbody>${words.map(w => `<tr><td><b>${esc(w.word)}</b> ${sayB(w.word)}<a class="say" href="${cambridge(w.word)}" target="_blank" rel="noopener" title="Cambridge Dictionary">📖</a> ${inBank(w.word) ? '<span class="saved">✓ Saved</span>' : `<button type="button" class="btn sm" data-upsave="${esc(w.word)}" data-vi="${esc(w.vi || '')}">+ Save</button>`}</td><td><div class="vi">${esc(w.vi || '')}</div></td></tr>`).join('')}</tbody></table>` : ''}
  ${d.tip ? `<p class="up-tip">💡 ${esc(d.tip)}</p>` : ''}`;
}
async function upAsk(payload, onWait){
  for(let waits = 0, busy = 0;;){
    let r; try{ r = await fetch(AI_URL, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(payload)}); }
    catch(e){ return {msg: 'Could not reach the AI. Check your internet and try again.'}; }
    let j = null; try{ j = await r.json(); }catch(e){}
    if(r.ok && j && j.upgraded) return {data: j};
    if(r.status === 429 && j && j.kind === 'minute' && waits < 4){ waits++; const ms = (Math.min(60, Math.max(10, +j.retryAfter || 20)) + Math.floor(Math.random() * 8)) * 1000; onWait(ms); await new Promise(res => setTimeout(res, ms)); continue; }
    if((r.status === 503 || r.status === 504) && busy < 1){ busy++; onWait(5000); await new Promise(res => setTimeout(res, 5000)); continue; }
    if(r.status === 429 && j && j.kind === 'day') return {msg: 'The class AI has used up today\'s free limit. Please try again tomorrow.'};
    if(r.status === 429 || r.status === 503) return {msg: 'Lots of students are using the AI right now. Please try again in a minute.'};
    return {msg: 'The AI could not answer this time. Please try again later.' + (isTeacher() && j ? ` (Teacher info: ${esc(j.error || '')} ${esc(j.detail || '')})` : '')};
  }
}
async function upGo(i){
  const ex = cur.exercises[i], box = document.querySelector(`[data-up="${i}"]`), out = box.querySelector('.up-out'), btn = box.querySelector('[data-upgo]');
  const answer = box.querySelector('.upin').value.trim();
  if(wc(answer) < UP_MIN){ out.innerHTML = `<p class="up-msg">Please write at least ${UP_MIN} words first (you have ${wc(answer)}).</p>`; return; }
  if(!isTeacher() && upUsed() >= UP_MAX){ out.innerHTML = `<p class="up-msg">You have used your ${UP_MAX} upgrades for today. Come back tomorrow! Try the sample answer below in the meantime.</p>`; return; }
  btn.disabled = true; out.innerHTML = '<p class="note">✨ The AI is reading your answer…</p>';
  const question = ex.title.replace(/^\d+\.\s*/, '') + (ex.prompts ? ' ' + ex.prompts.join(' ') : '');
  const res = await upAsk({question, part: 0, answer, secs: 120, level: 'IELTS Speaking, target band 6-6.5 (B2)'},
    ms => { out.innerHTML = `<p class="note">⏳ Lots of students are using the AI right now. Trying again in ${Math.round(ms / 1000)} seconds…</p>`; });
  btn.disabled = false;
  if(!res.data){ out.innerHTML = `<p class="up-msg">${res.msg}</p>`; return; }
  if(!isTeacher()) store.set(upDayKey(), String(upUsed() + 1));
  store.set(upKey(ex, i), JSON.stringify(res.data));
  out.innerHTML = upResult(res.data); box.querySelector('.up-left').textContent = upLeft();
  // a copy for the teacher in the class Google Sheet (same sheet as Speaking answers); fine if it fails
  if(!isTeacher()) fetch(AI_URL + '/log', {method: 'POST', headers: {'Content-Type': 'text/plain'}, body: JSON.stringify({type: 'attempt',
    id: Date.now().toString(36), name: student.name, cls: student.cls, topic: cur.unit || 'Lesson', group: cur.title, question,
    words: wc(answer), answer, upgraded: res.data.upgraded})}).catch(() => {});
}

let revealed = {};

function wordsTable(words, from){
  return `<p class="note" style="margin:0 0 6px">Press <b>+ Save</b> to keep a word in My word bank. Press 📖 to open it in the Cambridge Dictionary.</p>
  <table class="wtable"><tbody>${words.map(([w, m, vi, ipa, ex], k) => `<tr><td><div class="wl"><b class="ww">${esc(w)}</b>${ipa ? ` <span class="ipa">${esc(ipa)}</span>` : ''} ${sayB(w)}<a class="say" href="${cambridge(w)}" target="_blank" rel="noopener" title="Cambridge Dictionary">📖</a> ${inBank(w) ? '<span class="saved">✓ Saved</span>' : `<button type="button" class="btn sm" data-save="${from + k}">+ Save</button>`}</div>${ex ? `<div class="wex"><i>${esc(ex)}</i> ${sayB(ex)}</div>` : ''}<div class="wm">${esc(m)}<span class="vi">${esc(vi)}</span></div></td></tr>`).join('')}</tbody></table>`;
}
function saveBox(){
  return `<div class="acts"><button type="button" class="btn ghost" data-saveall="1">⭐ Save all key words</button><a class="btn ghost" href="words.html" style="text-decoration:none">Open My word bank ›</a></div>
  <form class="addw" id="addOwn"><input id="ownW" placeholder="Save a word of your choice from this lesson" required><input id="ownVi" placeholder="Meaning (Vietnamese)"><button class="btn" type="submit">+ Save</button></form>
  <p class="note" id="ownMsg" style="margin:6px 0 0"></p>`;
}
// ---- Flashcard deck: tap the deck, a word appears; "Yes, I know it" or "Not yet" (comes back later) ----
const fcState = {};
const fcKey = () => 'fc_known_' + cur.id + '_' + (student ? student.user : '');
function fcWords(){ return (cur.examples || cur.wordsAfter) && !revealed[cur.id] ? [] : cur.words; }
function fcInit(){
  const known = new Set(JSON.parse(store.get(fcKey()) || '[]')), all = fcWords().map((w, i) => i);
  const left = all.filter(i => !known.has(cur.words[i][0])).sort(() => Math.random() - .5);
  return fcState[cur.id] = {queue: left, card: null, flipped: false, known};
}
function fcHTML(){
  const W = fcWords(); if(!W.length) return '';
  const st = fcState[cur.id] || fcInit(), total = W.length, nk = W.filter(w => st.known.has(w[0])).length;
  let body;
  if(st.card === null && !st.queue.length) body = `<div class="fc-done">🎉 You know all ${total} words!</div><div class="acts" style="justify-content:center"><button type="button" class="btn" data-fc="restart">↺ Start again</button></div>`;
  else if(st.card === null) body = `<button type="button" class="fc-deck" data-fc="draw"><span class="fc-stack"></span><span>🃏 Tap the deck<br><small>${st.queue.length} card${st.queue.length > 1 ? 's' : ''} left</small></span></button>`;
  else { const [w, m, vi, ipa, exm] = cur.words[st.card];
    body = `<button type="button" class="fc-card${st.flipped ? ' flip' : ''}" data-fc="flip"><span class="fc-w">${esc(w)}</span>${ipa ? `<span class="fc-ipa">${esc(ipa)}</span>` : ''}
      ${st.flipped ? `<span class="fc-m">${esc(m)}</span><span class="fc-vi">${esc(vi || '')}</span>${exm ? `<span class="fc-ex">“${esc(exm)}”</span>` : ''}` : `<span class="note">Do you remember it? Tap the card to check.</span>`}</button>
      <div class="acts" style="justify-content:center">${sayB(w)}<button type="button" class="btn green" data-fc="yes">✓ Yes, I know it</button><button type="button" class="btn coral" data-fc="no">✗ Not yet</button></div>`; }
  return `<section class="vbox" id="fcBox"><h3>🃏 Flashcards</h3><p class="note" style="margin:0 0 8px">Known: <b>${nk} / ${total}</b>. Words you don't know yet come back again.</p><div class="fc-bar"><span style="width:${Math.round(nk / total * 100)}%"></span></div>${body}</section>`;
}
function fcDo(k){
  const st = fcState[cur.id] || fcInit();
  if(k === 'draw'){ st.card = st.queue.shift(); st.flipped = false; }
  else if(k === 'flip') st.flipped = !st.flipped;
  else if(k === 'yes'){ st.known.add(cur.words[st.card][0]); store.set(fcKey(), JSON.stringify([...st.known])); st.card = st.queue.length ? st.queue.shift() : null; st.flipped = false;
    if(st.card === null){ const W = fcWords(), n = W.filter(w => st.known.has(w[0])).length; WORK[itemOf('fc')] = {score: n, total: W.length, t: new Date().toISOString(), done: 1}; saveWork(); report('fc', n, W.length, null, 'Flashcards'); } }
  else if(k === 'no'){ const pos = Math.min(st.queue.length, 3); st.queue.splice(pos, 0, st.card); st.card = st.queue.shift(); if(st.queue.length === 0 && st.card === undefined) st.card = null; st.flipped = false; }
  else if(k === 'restart'){ store.set(fcKey(), '[]'); fcInit(); }
  const box = $('fcBox'); if(box) box.outerHTML = fcHTML();
}
// ---- 🎮 Word Rush, copied from Roll & Speak (speaking.html): 60 seconds, a clue each round, pick the word ----
const shuffle = a => { a = [...a]; for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const RUSH_SECS = 60, rushes = {};
const rushBest = () => 'ls_rush_best_' + cur.id + '_' + (student ? student.user : '');
function stopRush(i){ const r = rushes[i]; if(r && r.timer){ clearInterval(r.timer); r.timer = null; } }
function rushBox(i){ return document.querySelector(`[data-rush="${i}"]`); }
function renderRushStart(i){
  const box = rushBox(i); if(!box) return;
  if(cur.words.length < 4){ box.innerHTML = '<p class="act-intro">There are not enough words for this game yet.</p>'; return; }
  const best = +store.get(rushBest()) || 0;
  box.innerHTML = `<p class="act-intro">You have <b>${RUSH_SECS} seconds</b>. Each round gives you a clue – <b>🔊 listen</b>, <b>🇻🇳 the meaning</b> or <b>✏️ a sentence with a gap</b>. Pick the right word as fast as you can. Answer in a row for bonus points!</p>
    <div class="rush-q"><div><div class="big">🎮 Word Rush</div><div class="note">${best ? 'Your best score: <b>' + best + '</b>' : 'Set your first high score!'}</div></div></div>
    <div class="acts"><button class="btn coral" type="button" data-rushgo="${i}">▶ Start the game</button></div>`;
}
function startRush(i){
  stopRush(i);
  const r = rushes[i] = {words: cur.words, score: 0, right: 0, asked: 0, streak: 0, end: Date.now() + RUSH_SECS * 1000, timer: null, last: ''};
  r.timer = setInterval(() => { const box = rushBox(i); if(!box){ stopRush(i); return; } const left = Math.max(0, r.end - Date.now());
    const bar = box.querySelector('.rushBar'), num = box.querySelector('.rushLeft'); if(bar) bar.style.width = (100 * left / (RUSH_SECS * 1000)) + '%'; if(num) num.textContent = Math.ceil(left / 1000) + 's';
    if(!left) endRush(i); }, 250);
  nextRush(i);
}
function gapSentence(ex, w){
  if(!ex) return null; const k = ex.toLowerCase().indexOf(w.toLowerCase());
  return k < 0 ? null : esc(ex.slice(0, k)) + '<b>______</b>' + esc(ex.slice(k + w.length));
}
function nextRush(i){
  const r = rushes[i], box = rushBox(i); if(!r || !r.timer || !box) return;
  const words = r.words;   // [word, meaning, vi, ipa, example]
  let x; do{ x = words[Math.floor(Math.random() * words.length)]; } while(words.length > 1 && x[0] === r.last);
  r.last = x[0];
  const kinds = ['say', 'vi', 'gap'].filter(k => k !== 'gap' || gapSentence(x[4], x[0])).filter(k => k !== 'vi' || x[2]).filter(k => k !== 'say' || window.speechSynthesis);
  const kind = kinds[Math.floor(Math.random() * kinds.length)] || 'vi';
  const opts = shuffle([x, ...shuffle(words.filter(y => y[0] !== x[0])).slice(0, 3)]);
  const clue = kind === 'say' ? `<div class="kind">🔊 Listen</div><button class="btn" type="button" data-say="${esc(x[0])}">🔊 Play again</button>`
    : kind === 'vi' ? `<div class="kind">🇻🇳 Which word means…</div><div class="big">${esc(x[2] || x[1])}</div>`
    : `<div class="kind">✏️ Complete the sentence</div><div class="gapline">${gapSentence(x[4], x[0])}</div>`;
  box.innerHTML = `<div class="act-top"><span>⭐ ${r.score} points</span><span class="combo">${r.streak >= 2 ? '🔥 ' + r.streak + ' in a row' : ''}</span><span class="rushLeft">${Math.ceil(Math.max(0, r.end - Date.now()) / 1000)}s</span></div>
    <div class="timebar" aria-hidden="true"><i class="rushBar" style="width:${100 * Math.max(0, r.end - Date.now()) / (RUSH_SECS * 1000)}%"></i></div>
    <div class="rush-q" aria-live="polite"><div>${clue}</div></div>
    <div class="rush-opts">${opts.map(o => `<button type="button" data-rw="${esc(o[0])}">${esc(o[0])}</button>`).join('')}</div>`;
  if(kind === 'say') speak(x[0]);
  box.querySelectorAll('.rush-opts button').forEach(b => b.onclick = () => {
    if(!r.timer) return;
    const ok = b.dataset.rw === x[0]; r.asked++;
    box.querySelectorAll('.rush-opts button').forEach(o => { o.disabled = true; if(o.dataset.rw === x[0]) o.classList.add('right'); });
    if(ok){ r.right++; r.streak++; r.score += 10 + Math.min(r.streak - 1, 5) * 2; }
    else { b.classList.add('wrong'); r.streak = 0; }
    setTimeout(() => nextRush(i), ok ? 450 : 1200);
  });
}
function endRush(i){
  const r = rushes[i], box = rushBox(i); if(!r) return; stopRush(i); if(!box) return;
  const best = +store.get(rushBest()) || 0, isBest = r.score > best;
  if(isBest) store.set(rushBest(), r.score);
  if(r.asked){ WORK[itemOf(i)] = {score: r.right, total: r.asked, t: new Date().toISOString(), done: 1}; saveWork(); }
  if(r.asked) report(i, r.right, r.asked, [{q: 1, s: 'Word Rush points', a: String(r.score), ok: true, c: ''}], 'Word Rush');
  box.innerHTML = `<div class="donebox"><b>${isBest ? '🏆 New high score!' : '⏱ Time is up!'}</b>
    <span><b style="font-size:28px">${r.score}</b> points · ${r.right} of ${r.asked} right${isBest ? '' : ' · best: ' + best}</span>
    <div class="acts" style="margin:0"><button class="btn coral" type="button" data-rushgo="${i}">Play again</button></div></div>`;
}
function rushInitAll(){ Object.keys(rushes).forEach(stopRush); document.querySelectorAll('[data-rush]').forEach(b => renderRushStart(+b.dataset.rush)); }
function fullList(l){
  const title = '📋 ' + (l.wordsAfter ? esc(l.wordsAfter) : 'All the phrasal verbs in this lesson');
  if(!revealed[l.id]) return `<section class="vbox intro" id="fullList"><h3>${title}</h3><p class="note" style="margin:0 0 10px">${l.wordsAfter ? 'Play the game first. Then open the list to learn the words with flashcards and save them.' : 'Finish the exercises above first. Then open the whole list to check and save the words.'}</p><button type="button" class="btn" data-reveal="1">Show the whole list</button></section>`;
  return `<section class="vbox" id="fullList"><h3>${title}</h3>${wordsTable(l.words, 0)}${saveBox()}</section>${fcHTML()}`;
}
// mark saved words without redrawing, so answers typed in the exercises stay
function markSaved(){ document.querySelectorAll('[data-save]').forEach(b => { if(inBank(cur.words[+b.dataset.save][0])) b.outerHTML = '<span class="saved">✓ Saved</span>'; }); count(); }
function draw(){
  lessonList(); count();
  Object.keys(splitOpen).forEach(k => delete splitOpen[k]);
  const l = cur; if(!l){ $('lesson').innerHTML = LESSONS.length ? '' : '<p>No lessons yet.</p>'; return; }
  const tabs = cur.parts ? `<div class="ptabs" role="tablist">${cur.parts.map(p => `<button type="button" role="tab" data-part="${esc(p.id)}" aria-selected="${p.id === cur.partId}">${esc(p.name)}</button>`).join('')}</div>` : '';
  $('lesson').innerHTML = tabs + hwBanner() + `<p class="lesson-tip">💡 Want to keep a word or phrase? <b>Select it</b> anywhere in the lesson (drag across it, or long-press on a phone), then press <b>⭐ Save</b>. The Vietnamese meaning is added for you.</p>${l.ref ? `<p class="note" style="margin:0 0 4px"><i>${esc(l.ref)}</i></p>` : ''}
  ${l.intro ? `<section class="vbox intro"><p style="margin:0">${l.intro}</p></section>` : ''}
  ${l.wordsAfter ? '' : `<section class="vbox"><h3>⭐ ${l.examples ? 'Examples' : 'Words to learn'}</h3>${wordsTable(l.examples ? l.words.slice(0, l.examples) : l.words, 0)}${l.examples ? '' : saveBox()}</section>${l.examples ? '' : fcHTML()}`}
  ${l.exercises.map((ex, i) => (l.examples && ex.type === 'speak' ? fullList(l) : '') + exHTML(ex, i)).join('')}${l.wordsAfter || (l.examples && !l.exercises.some(ex => ex.type === 'speak')) ? fullList(l) : ''}`;
  hwMark(); rushInitAll(); restoreAll();
}

function check(i, show, silent){
  const sec = document.querySelector(`[data-ex="${i}"]`); let right = 0, total = 0;
  sec.querySelectorAll('.gin, .msel').forEach(el => {
    if(!el.dataset.ans) return;
    total++;
    const ans = el.dataset.ans, good = okAns(el.value, ans);
    if(show && !good) el.value = ans.split('|')[0];
    const g2 = show || good; el.classList.toggle('ok', g2); el.classList.toggle('no', !g2); if(good) right++;
  });
  sec.querySelectorAll('.pk').forEach(g => {
    const ans = g.dataset.ans.split('|'); total++;
    let good = true;
    g.querySelectorAll('input').forEach(c => { const should = ans.includes(c.value); if(show) c.checked = should; if(c.checked !== should) good = false;
      c.nextElementSibling.className = !show && !c.checked ? '' : should ? 'ok' : 'no'; });
    if(good) right++;
  });
  sec.querySelectorAll('.mq').forEach(g => {
    total++; const ans = g.dataset.ans, sel = g.querySelector('input:checked');
    if(show) g.querySelector(`input[value="${ans}"]`).checked = true;
    const picked = g.querySelector('input:checked'); if(picked && picked.value === ans && !show) right++;
    g.querySelectorAll('label').forEach(lb => { const c = lb.querySelector('input'); lb.className = c.value === ans && (c.checked || show) ? 'ok' : c.checked ? 'no' : ''; });
    if(show && sel && sel.value !== ans) sel.closest('label').className = 'no';
  });
  if(!show && !silent){ clearTimeout(draftT); const st = stateOf(sec); WORK[itemOf(i)] = {s: st, score: right, total, t: new Date().toISOString(), done: 1}; saveWork(); report(i, right, total, null, null, st);
    sec.querySelector('.donebar')?.remove(); }
  $('sc' + i).textContent = show ? '' : (right === total ? `🎉 ${right} / ${total} – excellent!` : `${right} / ${total} correct`);
}
function reset(i){
  clearTimeout(draftT);
  const sec = document.querySelector(`[data-ex="${i}"]`);
  sec.querySelectorAll('.gin, .msel').forEach(el => { el.value = ''; el.classList.remove('ok','no'); });
  sec.querySelectorAll('.pk input').forEach(c => { c.checked = false; c.nextElementSibling.className = ''; });
  sec.querySelectorAll('.mq input').forEach(c => { c.checked = false; c.closest('label').className = ''; });
  $('sc' + i).textContent = '';
  const w = WORK[itemOf(i)]; if(w){ if(w.done){ w.s = null; w.open = new Date().toISOString(); } else delete WORK[itemOf(i)]; saveWork(); }
  sec.querySelector('.donebar')?.remove();
}

document.addEventListener('click', e => {
  const b = e.target.closest('button'); if(!b) return;
  if(b.dataset.ap){ apClick(b); return; }
  if(b.dataset.sopen){ toggleSplit(+b.dataset.sopen); return; }
  if(b.dataset.guess){ GuessGame.open(cur.id, cur.words); return; }
  if(b.dataset.rushgo){ startRush(+b.dataset.rushgo); return; }
  if(b.dataset.fc){ fcDo(b.dataset.fc); return; }
  if(b.dataset.upvoice){ upVoiceGo(+b.dataset.upvoice); return; }
  if(b.dataset.recgo){ recStart(+b.dataset.recgo); return; }
  if(b.dataset.upgo){ upGo(+b.dataset.upgo); return; }
  if(b.dataset.upsave){ addWord(b.dataset.upsave, b.dataset.vi, ''); b.outerHTML = '<span class="saved">✓ Saved</span>'; count(); return; }
  if(b.dataset.lesson){ cur = pick(LESSONS.find(l => l.id === b.dataset.lesson)); hw = []; history.pushState(null, '', '#' + hashOf(cur)); draw(); scrollTo(0, 0); return; }
  if(b.dataset.alllessons){ if(window.speechSynthesis) speechSynthesis.cancel(); cur = null; hw = []; history.pushState(null, '', location.pathname); draw(); scrollTo(0, 0); return; }
  if(b.dataset.part){ cur = pick(LESSONS.find(l => l.id === cur.base), b.dataset.part); hw = []; history.replaceState(null, '', '#' + hashOf(cur)); if(window.speechSynthesis) speechSynthesis.cancel(); draw(); $('lesson').scrollIntoView({block: 'start'}); return; }
  if(b.dataset.clozesay){ const ex = cur.exercises[+b.dataset.clozesay]; speakLong(ex.paras.map(p => p.replace(/\{([^}]+)\}/g, (m, a) => a.split('|')[0])).join(' ')); return; }
  if(b.dataset.goex){ const sec = document.querySelector(`[data-ex="${b.dataset.goex}"]`); if(sec) sec.scrollIntoView({behavior: 'smooth', block: 'start'}); return; }
  if(b.dataset.say){ speak(b.dataset.say); return; }
  if(b.dataset.save){ const [w, m, vi, , ex] = cur.words[+b.dataset.save]; addWord(w, vi, m, ex); markSaved(); return; }
  if(b.dataset.reveal){ revealed[cur.id] = true; $('fullList').outerHTML = fullList(cur); return; }
  if(b.dataset.saveall){ let n = 0; cur.words.forEach(([w, m, vi, , ex]) => { if(addWord(w, vi, m, ex)) n++; }); markSaved(); $('ownMsg').textContent = n ? `✓ ${n} word${n>1?'s':''} saved to My word bank.` : 'All key words are already in My word bank.'; return; }
  if(b.dataset.check){ check(+b.dataset.check, false); return; }
  if(b.dataset.keep){ const i = +b.dataset.keep, sec = secOf(i); sec.querySelector('.donebar')?.remove(); sec.querySelectorAll('.ok, .no').forEach(x => x.classList.remove('ok', 'no')); sec.querySelectorAll('.pk span, .mq label').forEach(x => x.className = x.classList.contains('lt') ? 'lt' : ''); $('sc' + i).textContent = ''; sec.querySelector('.gin:not([value=""]), .gin')?.focus(); return; }
  if(b.dataset.redo){ const i = +b.dataset.redo; if(!confirm('Redo this activity from the beginning? Your answers here will be cleared.')) return; reset(i); secOf(i).scrollIntoView({behavior: 'smooth', block: 'start'}); return; }
  if(b.dataset.show){ check(+b.dataset.show, true); return; }
  if(b.dataset.reset){ reset(+b.dataset.reset); return; }
  if(b.dataset.play){ speakDialogue(cur.exercises[+b.dataset.play].script); return; }
  if(b.dataset.stop){ if(window.speechSynthesis) speechSynthesis.cancel(); return; }
  if(b.dataset.listen){ const ex = cur.exercises[+b.dataset.listen]; speakDialogue(ex.lines.map(([w, t]) => [w, t.replace(/\{([^}]+)\}/g, (m, a) => a.replace(/^\+/, '').split('|')[0])])); return; }
});
document.addEventListener('submit', async e => {
  if(e.target.id !== 'addOwn') return; e.preventDefault();
  const w = $('ownW').value.trim(); let vi = $('ownVi').value.trim(); if(!w) return;
  if(inBank(w)){ $('ownMsg').textContent = `“${w}” is already in My word bank.`; return; }
  if(!vi){ $('ownMsg').textContent = 'Finding the Vietnamese meaning…'; vi = await toVi(w); }
  const ok = addWord(w, vi, ''); count(); if(ok){ $('ownW').value = ''; $('ownVi').value = ''; }
  $('ownMsg').innerHTML = ok ? `✓ “${esc(w)}”${vi ? ' – ' + esc(vi) : ''} saved. <a href="${cambridge(w)}" target="_blank" rel="noopener">Look it up in Cambridge ↗</a>` : `“${esc(w)}” is already in My word bank.`;
});
let saveT;
// unfinished answers are kept on this device as the student types
let draftT;
function draft(e){ const sec = e.target.closest && e.target.closest('[data-ex]'); if(!sec || !cur || !e.target.matches('.gin, .msel, .pk input, .mq input')) return;
  clearTimeout(draftT); draftT = setTimeout(() => { const it = itemOf(+sec.dataset.ex), w = WORK[it] || {}; WORK[it] = {...w, s: stateOf(sec), t: w.done ? w.t : new Date().toISOString(), ...(w.done ? {open: new Date().toISOString()} : {})}; saveWork(); }, 400); }
document.addEventListener('change', draft);
document.addEventListener('input', e => { draft(e); const t = e.target; if(t.matches('textarea.notes')){ clearTimeout(saveT); saveT = setTimeout(() => store.set(t.dataset.key, t.value), 400); }
  if(t.matches('.upin')){ const n = t.closest('.upbox').querySelector('.up-wc'); if(n) n.textContent = wc(t.value) + ' words'; } });
// ---- ＋ Add a word: always on screen, for any word or phrase the student wants to keep ----
const fab = document.createElement('div'); fab.className = 'fab';
fab.innerHTML = `<button type="button" class="fab-btn" aria-expanded="false">＋ Add a word</button>
  <form class="fab-form" hidden><b>Save any word or phrase</b><input name="w" placeholder="Word or phrase" required autocomplete="off"><input name="vi" placeholder="Meaning (optional – added for you)" autocomplete="off">
  <div class="acts" style="margin:0"><button class="btn" type="submit">⭐ Save</button><button class="btn ghost" type="button" data-fabclose="1">Close</button></div><p class="note fab-msg" style="margin:0"></p></form>`;
document.body.appendChild(fab);
fab.querySelector('.fab-btn').onclick = () => { const f = fab.querySelector('.fab-form'), open = f.hidden; f.hidden = !open; fab.querySelector('.fab-btn').setAttribute('aria-expanded', open); if(open){ const sel = String(window.getSelection() || '').trim(); if(sel && sel.length < 60) f.w.value = sel; f.w.focus(); } };
fab.addEventListener('click', e => { if(e.target.closest('[data-fabclose]')){ fab.querySelector('.fab-form').hidden = true; fab.querySelector('.fab-btn').setAttribute('aria-expanded', false); } });
fab.querySelector('.fab-form').addEventListener('submit', async e => {
  e.preventDefault(); const f = e.target, msg = f.querySelector('.fab-msg'), w = f.w.value.trim().replace(/\s+/g, ' '); let vi = f.vi.value.trim(); if(!w) return;
  if(inBank(w)){ msg.textContent = `“${w}” is already in My word bank.`; return; }
  if(!vi){ msg.textContent = 'Finding the Vietnamese meaning…'; vi = await toVi(w); }
  addWord(w, vi, ''); if(cur) markSaved(); else count(); f.w.value = ''; f.vi.value = '';
  msg.innerHTML = `✓ “${esc(w)}”${vi ? ' – ' + esc(vi) : ''} saved. <a href="${cambridge(w)}" target="_blank" rel="noopener">Cambridge ↗</a>`;
});
// ---- Select any word or phrase in the lesson → save it ----
const selBar = document.createElement('div'); selBar.className = 'selbar'; selBar.hidden = true; document.body.appendChild(selBar);
let selText = '', selExample = '', selT;
function sentenceOf(node, phrase){
  const el = node && (node.nodeType === 1 ? node : node.parentElement); const block = el && el.closest('p, .gapl, .dl span, td, li, .article, .mq label');
  const txt = (block ? block.textContent : '').replace(/\s+/g, ' ');
  return (txt.split(/(?<=[.!?])\s+/).find(x => x.toLowerCase().includes(phrase.toLowerCase())) || '').trim();
}
document.addEventListener('selectionchange', () => { clearTimeout(selT); selT = setTimeout(() => {
  const sel = window.getSelection(); const t = sel ? sel.toString().replace(/\s+/g, ' ').trim().replace(/^[^\w']+|[^\w']+$/g, '') : '';
  const inLesson = sel && sel.rangeCount && $('lesson').contains(sel.anchorNode) && !(document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName));
  if(!inLesson || !t || t.length > 60 || t.split(' ').length > 6){ selBar.hidden = true; return; }
  selText = t; selExample = sentenceOf(sel.anchorNode, t);
  selBar.innerHTML = inBank(t) ? `<span>“${esc(t)}” is in My word bank ✓</span>` : `<span>“${esc(t)}”</span><button type="button" class="btn" id="selSave">⭐ Save to My word bank</button>`;
  selBar.hidden = false;
}, 250); });
selBar.addEventListener('click', async e => {
  if(!e.target.closest('#selSave')) return;
  const t = selText, ex = selExample; selBar.innerHTML = `<span>Saving “${esc(t)}”…</span>`;
  const vi = await toVi(t); addWord(t, vi, '', ex); markSaved();
  selBar.innerHTML = `<span>✓ “${esc(t)}”${vi ? ' – ' + esc(vi) : ''} saved</span><a class="btn ghost sm" href="${cambridge(t)}" target="_blank" rel="noopener">📖 Cambridge</a>`;
  setTimeout(() => { selBar.hidden = true; }, 4000);
});
if(window.speechSynthesis) speechSynthesis.getVoices();
draw(); pullWork();
// browser Back / Forward between the list and a lesson
addEventListener('popstate', () => { GuessGame.close(); const seg = location.hash.slice(1).split('/'); if(window.speechSynthesis) speechSynthesis.cancel();
  cur = seg[0] ? pick(LESSONS.find(l => l.id === seg[0]), (seg[1] || '').replace(/^hw=.*/, '')) || null : null; const m = location.hash.match(/hw=([\d,]+)/); hw = cur && m ? m[1].split(',').map(Number) : []; draw(); });
if(hw.length) setTimeout(() => { const b = document.querySelector('.hwbox'); if(b) b.scrollIntoView({block: 'start'}); }, 50);
if(window.WordSync){ WordSync.watch(() => { count(); }); WordSync.schedule(100); }
}
