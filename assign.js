// Assignments (student side): loads the class's current assignments, shows "My assignments",
// and sends a result to the teacher's report when an assigned exercise is finished.
// Data is kept in the Google Sheet through the Worker (/class). See teacher.html for the teacher side.
(function(){
  const URL_ = ((window.ROLL_SPEAK_CONFIG && window.ROLL_SPEAK_CONFIG.aiUrl) || 'https://ielts-l19-l20.dothithanhdung.workers.dev').replace(/\/+$/, '') + '/class';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  // The student who was logged in when this page opened. Never read again later: on a shared device another student may have logged in
  // on another tab, and the work on this page would go under the wrong name.
  const ME = (() => { try{ const s = JSON.parse(localStorage.getItem('rs_student')||'null'); return s && s.name && s.cls && s.user !== 'teacher' ? s : null; }catch(e){ return null; } })();   // the teacher's preview sends nothing
  const student = () => ME;
  const CACHE = 'asg_cache_v1';

  // ---------- catalogue of everything that can be assigned ----------
  function catalogue(){
    const list = [];
    (window.GRAMMAR || []).forEach(sec => sec.topics.forEach(t => t.exercises.forEach((ex,i) => list.push({
      id: `grammar:${t.id}:${i}`, group: 'Grammar', label: `${t.title} – Exercise ${i+1}`, link: `index.html#grammar/${t.id}/${i}` }))));
    (window.PRON_SOUNDS || []).forEach(s => list.push({
      id: `pron:${s.ipa}`, group: 'Pronunciation', label: `Pronunciation /${s.ipa}/ as in “${s.key}”`, link: `index.html#pron/${encodeURIComponent(s.ipa)}` }));
    (window.LISTENING || []).forEach(p => list.push({
      id: `listening:${p.id}`, group: 'Listening', label: `Listening · ${p.title}`, link: `index.html#listening/${p.id}` }));
    [['reading','Reading'],['listening','Listening'],['speaking','Speaking']].forEach(([k,n]) => list.push({
      id: `lesson2:${k}`, group: 'Lesson 2 – Technology', label: `Lesson 2 · ${n}`, link: `lesson2-technology.html#${k}` }));
    [[1, window.SPEAK_P1], [2, window.SPEAK_P2]].forEach(([p, topics]) => (topics || []).forEach(t => list.push({
      id: `speak:p${p}:${t.id}`, group: `Speaking Part ${p}`, label: `Speaking Part ${p} · ${t.name}`, link: `speaking.html#p${p}/${t.id}` })));
    return list;
  }
  // labels known even on pages that don't load grammar / pronunciation data
  const FALLBACK = id => {
    const m = id.match(/^lesson2:(\w+)/); if(m) return {label: 'Lesson 2 · ' + m[1][0].toUpperCase() + m[1].slice(1), link: 'lesson2-technology.html#' + m[1]};
    const g = id.match(/^grammar:([\w-]+):(\d+)/); if(g) return {label: 'Grammar – Exercise ' + (+g[2]+1), link: `index.html#grammar/${g[1]}/${g[2]}`};
    const cd = id.match(/^speak:p2:([\w-]+):c(\d+)$/); if(cd){ const t = (window.SPEAK_P2 || []).find(x => x.id === cd[1]);   // one cue card (3 parts: ideas, words, test)
      return {label: 'Speaking Part 2 · ' + (t ? t.name : cd[1]) + ' · Cue card ' + cd[2] + ' (parts done)', link: `speaking.html#p2/${cd[1]}/${cd[2]}`}; }
    const sp = id.match(/^speak:p([12]):([\w-]+)/); if(sp) return {label: 'Speaking Part ' + sp[1] + ' · ' + sp[2].replace(/-p\d$/, '').replace(/-/g, ' ').replace(/^./, c => c.toUpperCase()), link: `speaking.html#p${sp[1]}/${sp[2]}`};
    const li = id.match(/^listening:(.+)/); if(li) return {label: 'Listening · ' + li[1].replace(/practice(\d+)/, 'Practice $1'), link: 'index.html#listening/' + li[1]};
    const p = id.match(/^pron:(.+)/); if(p) return {label: 'Pronunciation /' + p[1] + '/', link: 'index.html#pron/' + encodeURIComponent(p[1])};
    return {label: id, link: 'index.html'};
  };
  // Offline exercises (not on the site, e.g. "Workbook p. 42") are items "task:<code>:<text>". The student ticks them when done.
  const isTask = id => /^task:/.test(id);
  const taskText = id => String(id).replace(/^task:[^:]*:/, '');
  // Chosen questions: "speak:p1:hometown~0.2.4" = only questions 1, 3 and 5 of that topic (no "~" = all questions).
  const baseOf = id => String(id).split('~')[0];
  const qsOf = id => { const m = String(id).match(/~([\d.]+)$/); return m ? m[1].split('.').map(Number) : null; };
  function info(id){
    if(isTask(id)) return {id, group: 'Offline', label: '📝 ' + taskText(id), link: '', offline: true};
    const qs = qsOf(id), base = baseOf(id);
    const x = catalogue().find(x => x.id === base) || FALLBACK(base);
    if(!qs) return x;
    const p2 = /^speak:p2:/.test(base);
    return {...x, id, label: x.label + ` · ${p2 ? 'card' : 'Q'}${qs.length > 1 ? (p2 ? 's ' : '') : (p2 ? ' ' : '')}${qs.map(n => n + 1).join(', ')}`};
  }

  async function call(body){
    const r = await fetch(URL_, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body), keepalive: body.type === 'res_add' && JSON.stringify(body).length < 20000});   // a result is still sent when the student leaves the page
    const j = await r.json().catch(() => ({}));
    if(!j.ok){
      const err = new Error(j.error || ('HTTP ' + r.status));
      err.why = j.why || ''; err.sheet = j.sheet || ''; err.version = j.version || 0;
      throw err;
    }
    // An old sheet script answers {ok:true} to everything without doing anything – catch that.
    const need = {asg_list: 'assignments', asg_all: 'assignments', asg_save: 'id', asg_report: 'assignment'}[body.type];
    if(need && !(need in j)) throw new Error('OLD_SCRIPT');
    return j;
  }

  // ---------- load ----------
  let state = (() => { try{ return JSON.parse(localStorage.getItem(CACHE)||'null'); }catch(e){ return null; } })() || {assignments: [], results: []};
  let loaded = null, lastError = '', everLoaded = false;
  function load(){
    const st = student(); if(!st) return Promise.resolve(state);
    if(state.who && state.who !== st.name + '|' + st.cls){ state = {assignments: [], results: []}; render(); }   // another student signed in here
    loaded = call({type:'asg_list', name: st.name, cls: st.cls}).then(j => {
      state = {assignments: j.assignments || [], results: j.results || [], who: st.name + '|' + st.cls}; everLoaded = true; lastError = '';
      try{ localStorage.setItem(CACHE, JSON.stringify(state)); }catch(e){}
      render(); return state;
    }).catch(e => { lastError = e.message; render(true); return state; });
    return loaded;
  }
  const active = () => state.assignments;   // started assignments; past ones stay visible (marked late) until the teacher deletes them
  const assignedIds = () => new Set(active().flatMap(a => a.items));
  // the assigned item for an exercise (an exercise page reports "speak:p1:hometown"; the homework may say "speak:p1:hometown~0.2")
  // L19/L20 site: every exercise's result and recording goes to the teacher, assigned or not (DD, 2026-12-08)
  const resolve = item => { const ids = [...assignedIds()]; return ids.includes(item) ? item : ids.find(i => baseOf(i) === item) || item || null; };
  // chosen(item): the question numbers (from 0) the teacher chose for this exercise, or null = all questions
  const chosen = item => { const ids = [...assignedIds()].filter(i => baseOf(i) === item); if(!ids.length || ids.some(i => !qsOf(i))) return null;
    return [...new Set(ids.flatMap(qsOf))].sort((a,b) => a - b); };
  const ready = () => { if(!loaded) load(); return loaded || Promise.resolve(state); };
  function best(item){ const r = state.results.filter(x => x.item === item); return r.length ? r.reduce((b,x) => (x.score/x.total) > (b.score/b.total) ? x : b) : null; }

  // ---------- report a result (only for assigned exercises) ----------
  // answers (optional) = [{q: number, s: question, a: student's answer, ok: true/false, c: correct answer}] – shown to the teacher
  async function report(item, score, total, answers, saved, label){
    const st = student(); if(!st || !total) return;
    if(!loaded) load(); try{ await loaded; }catch(e){}
    item = resolve(item); if(!item) return;
    const prev = best(item);
    state.results.push({t: new Date().toISOString(), item, score, total}); render();
    // every check is sent when it carries answers (the teacher sees each try); otherwise only the first try or a better score
    if(!answers && prev && score / total <= prev.score / prev.total) return;
    const clip = v => String(v == null ? '' : v).slice(0, 400);
    const ans = answers ? answers.slice(0, 60).map(x => ({q: clip(x.q), s: clip(x.s), a: clip(x.a), ok: !!x.ok, c: clip(x.c)})) : undefined;
    try{ await call({type:'res_add', name: st.name, cls: st.cls, item, label: label || info(item).label, score, total, answers: ans, state: saved}); return true; }catch(e){ return false; }
  }

  // ---------- students' voice recordings → the teacher's Google Drive (only for assigned speaking exercises) ----------
  // wants(item): is this exercise assigned to the student who is signed in? (then we record the voice)
  const wants = item => !!student() && !!resolve(item);
  // recStart(): records the microphone next to the speech-to-text. Returns {stop() → Promise<Blob|null>, cancel()}.
  let noVoiceRec = false;
  function recStart(){
    if(noVoiceRec || !navigator.mediaDevices || !window.MediaRecorder) return null;
    let stream = null, mr = null, chunks = [], done = null, resolve;
    const p = new Promise(r => resolve = r);
    navigator.mediaDevices.getUserMedia({audio: true}).then(st => {
      stream = st; mr = new MediaRecorder(st); mr.ondataavailable = e => e.data.size && chunks.push(e.data);
      mr.onstop = () => { st.getTracks().forEach(t => t.stop()); resolve(chunks.length ? new Blob(chunks, {type: mr.mimeType || 'audio/webm'}) : null); };
      mr.start(); if(done) stop();
    }).catch(() => resolve(null));
    function stop(){ done = true; if(mr && mr.state !== 'inactive') mr.stop(); else if(!mr && stream) stream.getTracks().forEach(t => t.stop()); return p; }
    return {stop, cancel: () => { stop(); }, disable: () => { noVoiceRec = true; }};
  }
  // voice(item, q, text, blob, heard): sends one recording (heard = what the computer heard, read a moment later)
  async function voice(item, q, text, blob, heard){
    try{
      const st = student(); if(!st || !blob || !blob.size) return false;
      if(blob.size > 2000000 && window.shrinkAudio) blob = await shrinkAudio(blob);   // long phone recordings
      if(blob.size > 2000000) return false;
      if(!loaded) load(); try{ await loaded; }catch(e){}
      item = resolve(item); if(!item) return;
      await new Promise(r => setTimeout(r, 800));
      const data = await new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(String(fr.result).split(',')[1]); fr.onerror = rej; fr.readAsDataURL(blob); });
      let h = ''; try{ h = heard ? String(heard() || '') : ''; }catch(e){}
      const msg = {type:'voice_add', name: st.name, cls: st.cls, item, q: String(q), text: String(text || '').slice(0, 400), heard: h.slice(0, 2000),
        mime: (blob.type || 'audio/webm').split(';')[0], data};
      for(let k = 0; ; k++){   // the internet or the class sheet can fail for a moment: try 3 times
        try{ return !!(await call(msg)); }catch(e){ if(k >= 2 || /too big|empty/.test(e.message)) return false; await new Promise(r => setTimeout(r, k ? 10000 : 3000)); }
      }
    }catch(e){ return false; }
  }

  // ---------- "My assignments" panel (homepage) ----------
  function fmt(d){ return new Date(d).toLocaleString('en-GB', {weekday:'short', day:'numeric', month:'short', hour:'2-digit', minute:'2-digit'}); }
  function left(d){
    const ms = new Date(d) - Date.now(); if(ms <= 0) return '⏰ Deadline passed';
    const h = Math.floor(ms/3600000), dd = Math.floor(h/24);
    return dd >= 1 ? `${dd} day${dd>1?'s':''} ${h%24} h left` : h >= 1 ? `${h} h ${Math.floor(ms/60000)%60} min left` : `${Math.max(1,Math.floor(ms/60000))} min left`;
  }
  // tasks are shown in groups (Grammar, Listening, Speaking…); a group opens when the student taps it
  const GICON = {'Grammar':'✏️','Pronunciation':'👄','Listening':'🎧','Speaking':'🗣','Lesson 2':'💻','Word games':'🎮','Offline exercises':'📝'};
  function groupOf(id){
    const t = String(id).split(':')[0];
    return {grammar:'Grammar', pron:'Pronunciation', listening:'Listening', speak:'Speaking', lesson2:'Lesson 2', game:'Word games', task:'Offline exercises'}[t] || 'Other';
  }
  function groups(items){ const m = new Map(); items.forEach(i => { const g = groupOf(i); if(!m.has(g)) m.set(g, []); m.get(g).push(i); }); return [...m]; }
  const openGrp = new Set();
  document.addEventListener('toggle', e => { const d = e.target; if(d.classList && d.classList.contains('asg-grp')) d.open ? openGrp.add(d.dataset.k) : openGrp.delete(d.dataset.k); }, true);
  function item(i){ const b = best(i), x = info(i);
    if(x.offline) return b ? `<span class="asg-item asg-task ok" title="You ticked this ${esc(fmt(b.t))}">✓ ${esc(taskText(i))} <span class="asg-score">done</span></span>`
      : `<button type="button" class="asg-item asg-task" data-task="${esc(i)}" title="Not on the website. Do it, then tap here.">☐ ${esc(taskText(i))} <span class="asg-tap">tap when done</span></button>`;
    return `<a class="asg-item${b?' ok':''}" href="${esc(x.link)}">${b ? '✓' : '○'} ${esc(x.label)}${b ? ` <span class="asg-score">${b.score}/${b.total}</span>` : ''}</a>`;
  }
  function render(offline){
    const box = document.getElementById('myAsg'); if(!box) return;
    const st = student(); const list = active();
    if(!st){ box.hidden = true; return; }
    box.hidden = false;
    if(!list.length){
      box.innerHTML = `<h2 class="colh">📌 My assignments</h2><div class="asg asg-empty">${
        offline && !everLoaded ? `⚠ Couldn't load your assignments right now. Check the internet and reload the page.<span class="asg-err">${esc(lastError)}</span>`
        : everLoaded ? '🎉 No assignments right now. When your teacher gives you homework, it will appear here.' : 'Loading your assignments…'}</div>`;
      return;
    }
    const sorted = list.slice().sort((a,b) => new Date(a.due||8e15) - new Date(b.due||8e15));
    box.innerHTML = `<h2 class="colh">📌 My assignments</h2><div class="asg-list">${sorted.map(a => {
      const done = a.items.filter(i => best(i)).length, late = a.due && new Date(a.due) < Date.now();
      return `<div class="asg${done===a.items.length?' asg-done':''}${late?' asg-late':''}"><div class="asg-top"><b>${esc(a.title)}</b>
        <span class="asg-due">${a.due ? `Due ${esc(fmt(a.due))} · <span class="asg-left">${esc(left(a.due))}</span>` : 'No deadline'}</span></div>
        ${a.note ? `<p class="asg-note">${esc(a.note)}</p>` : ''}
        <div class="asg-groups">${groups(a.items).map(([g, its]) => { const n = its.filter(i => best(i)).length, k = a.id + '|' + g;
          return `<details class="asg-grp${n===its.length?' ok':''}" data-k="${esc(k)}"${openGrp.has(k)?' open':''}><summary><span>${GICON[g]||'📘'} ${esc(g)}</span><span class="asg-gn">${n===its.length?'✓ ':''}${n} / ${its.length}</span></summary>
          <div class="asg-items">${its.map(item).join('')}</div></details>`; }).join('')}</div>
        <p class="asg-prog">${done} / ${a.items.length} done${offline ? ' · ⚠ offline' : ''}</p></div>`; }).join('')}</div>`;
  }

  // ---------- tick an offline exercise as done (sent to the teacher's report as 1/1) ----------
  async function tick(item){
    const st = student(); if(!st || best(item)) return;
    if(!confirm(`Mark "${taskText(item)}" as done?\n\nYour teacher will see the tick in the report.`)) return;
    const r = {t: new Date().toISOString(), item, score: 1, total: 1};
    state.results.push(r); render();
    try{ await call({type:'res_add', name: st.name, cls: st.cls, item, label: taskText(item), score: 1, total: 1}); }
    catch(e){ state.results = state.results.filter(x => x !== r); render(); alert("⚠ Couldn't save your tick. Check the internet and try again."); return; }
    try{ localStorage.setItem(CACHE, JSON.stringify(state)); }catch(e){}
  }
  document.addEventListener('click', e => { const b = e.target.closest('[data-task]'); if(b && b.closest('#myAsg')) tick(b.dataset.task); });

  window.Assign = {load, ready, chosen, baseOf, qsOf, isTask, taskText, report, catalogue, info, call, wants, recStart, voice, get state(){ return state; }};
  document.addEventListener('DOMContentLoaded', () => { render(); load(); });
  // back to this tab (maybe after working on another device): get the latest scores
  let lastLoad = Date.now();
  document.addEventListener('visibilitychange', () => { if(document.visibilityState === 'visible' && Date.now() - lastLoad > 20000){ lastLoad = Date.now(); load(); } });
  setInterval(() => render(), 60000);     // keep the countdown fresh
})();
