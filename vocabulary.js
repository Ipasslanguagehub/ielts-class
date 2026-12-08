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
    topic: (cur.unit ? cur.unit + ' – ' : 'Lesson – ') + cur.title, added: Date.now(), box: 1, due: Date.now(), right: 0, wrong: 0});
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
let cur = LESSONS.find(l => l.id === location.hash.slice(1)) || LESSONS[0];

function voices(){ return (window.speechSynthesis ? speechSynthesis.getVoices() : []).filter(v => /^en[-_]/i.test(v.lang)); }
function best(pref){ const q = v => (/natural|neural/i.test(v.name)?10:/online|enhanced|premium/i.test(v.name)?7:/google/i.test(v.name)?5:0) + (pref && pref(v) ? 3 : 0); return voices().sort((a,b)=>q(b)-q(a))[0] || null; }
function utter(t, v, rate){ const u = new SpeechSynthesisUtterance(t); if(v){u.voice=v;u.lang=v.lang;} else u.lang='en-GB'; u.rate = rate||.9; return u; }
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

function lessonList(){
  $('lessons').innerHTML = LESSONS.map(l => `<button type="button" class="lcard" data-lesson="${esc(l.id)}" aria-pressed="${l===cur}"><span class="ico">🧩</span><span><span class="note">${esc(l.unit)}</span><b>${esc(l.title)}</b></span></button>`).join('');
}
const sayB = t => `<button type="button" class="say" data-say="${esc(t)}" aria-label="Listen">🔊</button>`;

function exHTML(ex, i){
  const id = 'ex' + i;
  let h = `<section class="vbox" data-ex="${i}"><h3>${esc(ex.title)}</h3>`;
  if(ex.type === 'gap'){
    h += ex.items.map(([a, ans, b], k) => `<div class="gapl">${k+1}. ${esc(a)} <input class="gin" data-ans="${esc(ans)}" aria-label="Gap ${k+1}" autocomplete="off" autocapitalize="off"> ${esc(b)}</div>`).join('');
  } else if(ex.type === 'match'){
    h += `<div class="article">${ex.text}</div>` + ex.items.map(([m, ans], k) => `<div class="mrow"><span>${k+1}. ${esc(m)}</span><select class="msel" data-ans="${esc(ans)}" aria-label="Meaning ${k+1}"><option value="">– choose –</option>${ex.options.map(o=>`<option>${esc(o)}</option>`).join('')}</select></div>`).join('');
  } else if(ex.type === 'pick'){
    h += ex.groups.map((g, k) => `<div class="pk" data-ans="${esc(g.answer.join('|'))}"><p style="margin:8px 0 2px"><b>${esc(g.q)}</b></p>${g.options.map(o=>`<label><input type="checkbox" value="${esc(o)}"><span>${esc(o)}</span></label>`).join('')}</div>`).join('');
  } else if(ex.type === 'dialogue'){
    let n = 0;
    h += `<div class="dl">${ex.lines.map(([who, text]) => `<b>${esc(who)}:</b><span>${esc(text).replace(/\{([^}]+)\}/g, (m, ans) => { const cont = ans[0] === '+'; if(cont) ans = ans.slice(1); else n++; return `<span style="white-space:nowrap">${cont ? '' : `(${n}) `}<input class="gin" data-ans="${ans}" aria-label="Gap ${n}" autocomplete="off" autocapitalize="off"></span>`; })}</span>`).join('')}</div>`;
  } else if(ex.type === 'mcq'){
    if(ex.advice) h += `<div class="advice"><b>${esc(ex.adviceTitle || 'Exam advice')}</b><ul>${ex.advice.map(a => `<li>${esc(a)}</li>`).join('')}</ul></div>`;
    if(ex.intro) h += `<p style="margin:0 0 8px"><b>${esc(ex.intro)}</b></p>`;
    h += `<div class="listen">${ex.audio ? `${playerHTML(ex.audio)}` : ex.script ? `<button class="btn coral" type="button" data-play="${i}">🔊 Listen</button><button class="btn ghost" type="button" data-stop="1">⏹ Stop</button><span class="note">Computer voice for now.</span>` : ''}</div>`;
    h += ex.questions.map((q, k) => `<div class="mq" data-ans="${q.answer}"><p><b>${k+1}. ${esc(q.q)}</b></p>${q.options.map((o, j) => `<label><input type="radio" name="mq${i}_${k}" value="${j}"><span class="lt">${'ABC'[j]}</span><span>${esc(o)}</span></label>`).join('')}</div>`).join('');
  } else if(ex.type === 'speak'){
    const key = 'vnotes_' + cur.id + '_' + (ex.notesKey || i) + '_' + (student ? student.user : '');
    h += `<ul>${ex.prompts.map(p=>`<li>${esc(p)} ${sayB(p)}</li>`).join('')}</ul><p class="note" style="margin:6px 0">Make notes first, then tell your partner. Your notes stay on this device.</p><textarea class="notes" data-key="${esc(key)}" placeholder="My activity: …">${esc(store.get(key)||'')}</textarea>`;
    return h + '</section>';
  }
  h += `<div class="acts"><button class="btn" type="button" data-check="${i}">Check answers</button><button class="btn ghost" type="button" data-show="${i}">Show answers</button><button class="btn ghost" type="button" data-reset="${i}">Try again</button>${ex.type==='dialogue' && ex.listen && !ex.audio ? `<button class="btn coral" type="button" data-listen="${i}">🔊 Listen and check</button>` : ''}<span class="score" id="sc${i}"></span></div>${ex.script ? `<details class="script"><summary>📄 Audioscript – read it after you check your answers</summary>${ex.script.map(([w, t]) => `<p><b>${esc(w)}:</b> ${esc(t)}</p>`).join('')}</details>` : ''}</section>`;
  if(ex.audio) h += `<section class="vbox"><h3>${esc(ex.audioTitle || 'Listen and check')}</h3><p class="note" style="margin:0 0 8px">Listen to the dialogue and check your answers in Exercise 4.</p>${playerHTML(ex.audio)}</section>`;
  return h;
}

// ---- Audio player: play / pause, back and forward 5 s, a bar to move to any point, speed, and marked spots to listen to again ----
const fmt = t => isFinite(t) ? Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0') : '0:00';
function playerHTML(src){
  return `<div class="ap"><audio preload="metadata" src="${esc(src)}"></audio>
  <div class="ap-row"><button type="button" class="ap-b" data-ap="back" title="Back 5 seconds">⏪ 5s</button><button type="button" class="ap-b ap-play" data-ap="play">▶ Play</button><button type="button" class="ap-b" data-ap="fwd" title="Forward 5 seconds">5s ⏩</button>
  <button type="button" class="ap-b" data-ap="speed" title="Speed">1×</button><button type="button" class="ap-b" data-ap="mark" title="Remember this spot">📍 Mark this spot</button></div>
  <div class="ap-row"><span class="ap-t">0:00</span><input type="range" class="ap-bar" min="0" max="100" step="0.1" value="0" aria-label="Move to a point in the recording"><span class="ap-d">0:00</span></div>
  <div class="ap-marks"></div><p class="note ap-help">Pause any time. Drag the bar or press ⏪ to listen again. Press 📍 to mark a spot, then press the mark to go back to it.</p></div>`;
}
const apOf = el => el.closest('.ap'), apAudio = ap => ap.querySelector('audio');
function apSync(ap){
  const a = apAudio(ap); ap.querySelector('.ap-t').textContent = fmt(a.currentTime); ap.querySelector('.ap-d').textContent = fmt(a.duration);
  if(!ap.dragging && a.duration) ap.querySelector('.ap-bar').value = a.currentTime / a.duration * 100;
  ap.querySelector('.ap-play').textContent = a.paused ? '▶ Play' : '⏸ Pause';
}
['timeupdate', 'loadedmetadata', 'play', 'pause', 'ended'].forEach(t => document.addEventListener(t, e => { if(e.target.tagName === 'AUDIO' && apOf(e.target)) apSync(apOf(e.target)); }, true));
document.addEventListener('play', e => { if(e.target.tagName === 'AUDIO'){ document.querySelectorAll('audio').forEach(a => { if(a !== e.target) a.pause(); }); if(window.speechSynthesis) speechSynthesis.cancel(); } }, true);
document.addEventListener('input', e => { if(!e.target.matches('.ap-bar')) return; const ap = apOf(e.target), a = apAudio(ap); ap.dragging = true;
  if(a.duration){ a.currentTime = e.target.value / 100 * a.duration; ap.querySelector('.ap-t').textContent = fmt(a.currentTime); } });
document.addEventListener('change', e => { if(e.target.matches('.ap-bar')) apOf(e.target).dragging = false; });
function apClick(b){
  const ap = apOf(b), a = apAudio(ap), k = b.dataset.ap;
  if(k === 'play'){ if(a.paused) a.play(); else a.pause(); }
  else if(k === 'back') a.currentTime = Math.max(0, a.currentTime - 5);
  else if(k === 'fwd') a.currentTime = Math.min(a.duration || 0, a.currentTime + 5);
  else if(k === 'speed'){ const r = a.playbackRate === 1 ? .75 : a.playbackRate === .75 ? 1.25 : 1; a.playbackRate = r; b.textContent = r + '×'; }
  else if(k === 'mark'){ const t = a.currentTime; const d = document.createElement('button'); d.type = 'button'; d.className = 'ap-m'; d.dataset.ap = 'go'; d.dataset.t = t; d.textContent = '📍 ' + fmt(t); ap.querySelector('.ap-marks').appendChild(d); }
  else if(k === 'go'){ a.currentTime = +b.dataset.t; a.play(); }
  apSync(ap);
}

let revealed = {};
function wordsTable(words, from){
  return `<p class="note" style="margin:0 0 6px">Press <b>+ Save</b> to keep a word in My word bank. Press 📖 to open it in the Cambridge Dictionary.</p>
  <table class="wtable"><tbody>${words.map(([w, m, vi], k) => `<tr><td>${esc(w)} ${sayB(w)}<a class="say" href="${cambridge(w)}" target="_blank" rel="noopener" title="Cambridge Dictionary">📖</a></td><td>${esc(m)}<div class="vi">${esc(vi)}</div></td><td style="text-align:right">${inBank(w) ? '<span class="saved">✓ Saved</span>' : `<button type="button" class="btn sm" data-save="${from + k}">+ Save</button>`}</td></tr>`).join('')}</tbody></table>`;
}
function saveBox(){
  return `<div class="acts"><button type="button" class="btn ghost" data-saveall="1">⭐ Save all key words</button><a class="btn ghost" href="words.html" style="text-decoration:none">Open My word bank ›</a></div>
  <form class="addw" id="addOwn"><input id="ownW" placeholder="Save a word of your choice from this lesson" required><input id="ownVi" placeholder="Meaning (Vietnamese)"><button class="btn" type="submit">+ Save</button></form>
  <p class="note" id="ownMsg" style="margin:6px 0 0"></p>`;
}
function fullList(l){
  if(!revealed[l.id]) return `<section class="vbox intro" id="fullList"><h3>📋 All the phrasal verbs in this lesson</h3><p class="note" style="margin:0 0 10px">Finish the exercises above first. Then open the whole list to check and save the words.</p><button type="button" class="btn" data-reveal="1">Show the whole list</button></section>`;
  return `<section class="vbox" id="fullList"><h3>📋 All the phrasal verbs in this lesson</h3>${wordsTable(l.words, 0)}${saveBox()}</section>`;
}
// mark saved words without redrawing, so answers typed in the exercises stay
function markSaved(){ document.querySelectorAll('[data-save]').forEach(b => { if(inBank(cur.words[+b.dataset.save][0])) b.outerHTML = '<span class="saved">✓ Saved</span>'; }); count(); }
function draw(){
  lessonList(); count();
  const l = cur; if(!l){ $('lesson').innerHTML = '<p>No lessons yet.</p>'; return; }
  $('lesson').innerHTML = `<p class="lesson-tip">💡 Want to keep a word or phrase? <b>Select it</b> anywhere in the lesson (drag across it, or long-press on a phone), then press <b>⭐ Save</b>. The Vietnamese meaning is added for you.</p>${l.ref ? `<p class="note" style="margin:0 0 4px"><i>${esc(l.ref)}</i></p>` : ''}
  <section class="vbox intro"><p style="margin:0">${l.intro}</p></section>
  <section class="vbox"><h3>⭐ ${l.examples ? 'Examples' : 'Words to learn'}</h3>${wordsTable(l.examples ? l.words.slice(0, l.examples) : l.words, 0)}${l.examples ? '' : saveBox()}</section>
  ${l.exercises.map((ex, i) => (l.examples && ex.type === 'speak' ? fullList(l) : '') + exHTML(ex, i)).join('')}${l.examples && !l.exercises.some(ex => ex.type === 'speak') ? fullList(l) : ''}`;
}

function check(i, show){
  const sec = document.querySelector(`[data-ex="${i}"]`); let right = 0, total = 0;
  sec.querySelectorAll('.gin, .msel').forEach(el => {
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
  $('sc' + i).textContent = show ? '' : (right === total ? `🎉 ${right} / ${total} – excellent!` : `${right} / ${total} correct`);
}
function reset(i){
  const sec = document.querySelector(`[data-ex="${i}"]`);
  sec.querySelectorAll('.gin, .msel').forEach(el => { el.value = ''; el.classList.remove('ok','no'); });
  sec.querySelectorAll('.pk input').forEach(c => { c.checked = false; c.nextElementSibling.className = ''; });
  sec.querySelectorAll('.mq input').forEach(c => { c.checked = false; c.closest('label').className = ''; });
  $('sc' + i).textContent = '';
}

document.addEventListener('click', e => {
  const b = e.target.closest('button'); if(!b) return;
  if(b.dataset.ap){ apClick(b); return; }
  if(b.dataset.lesson){ cur = LESSONS.find(l => l.id === b.dataset.lesson); history.replaceState(null, '', '#' + cur.id); draw(); return; }
  if(b.dataset.say){ speak(b.dataset.say); return; }
  if(b.dataset.save){ const [w, m, vi] = cur.words[+b.dataset.save]; addWord(w, vi, m); markSaved(); return; }
  if(b.dataset.reveal){ revealed[cur.id] = true; $('fullList').outerHTML = fullList(cur); return; }
  if(b.dataset.saveall){ let n = 0; cur.words.forEach(([w, m, vi]) => { if(addWord(w, vi, m)) n++; }); markSaved(); $('ownMsg').textContent = n ? `✓ ${n} word${n>1?'s':''} saved to My word bank.` : 'All key words are already in My word bank.'; return; }
  if(b.dataset.check){ check(+b.dataset.check, false); return; }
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
document.addEventListener('input', e => { const t = e.target; if(t.matches('textarea.notes')){ clearTimeout(saveT); saveT = setTimeout(() => store.set(t.dataset.key, t.value), 400); } });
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
draw();
if(window.WordSync){ WordSync.watch(() => { count(); }); WordSync.schedule(100); }
}
