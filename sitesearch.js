// 🔎 Search the whole site: Lessons (titles, parts, words, activities), Pronunciation (sounds, words, phrases, sentences,
// minimal pairs), Listening (test names), Speaking (topics, Part 1 questions, Part 2 cue cards and their words, topic words, sample-answer phrases) and My word bank.
// Used on every page (and the teacher page). A round 🔎 button (bottom left, or press "/") opens the search.
// Results link to the page; "?find=<text>" makes the page scroll to that text and flash it.
// Pages that have their own search box (speaking.html) set window.SITESEARCH_NO_BUTTON = true and call SiteSearch.search().
(function(){
  const DATA = {
    lessons: ['vocab-lessons.js', () => window.VOCAB_LESSONS],
    pron: ['pron-data.js', () => window.PRON_SOUNDS],
    pairs: ['minpairs.js', () => window.MIN_PAIRS],
    speak: ['speaking-data.js', () => window.SPEAK_P1],
    samples: ['speaking-samples.js', () => window.SAMPLES],
    reviews: ['speaking-reviews.js', () => window.REVIEWS],
    cards: ['speaking-cards.js', () => window.CARD_LESSONS],
  };
  const isTeacherPage = /teacher\.html$/.test(location.pathname);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const fold = t => String(t || '').toLowerCase().replace(/đ/g, 'd').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘]/g, "'");
  const strip = t => String(t || '').replace(/<[^>]*>/g, '').replace(/\{[^}]*\}/g, '…');
  function loadScript(src){ return new Promise(ok => { const s = document.createElement('script'); s.src = src; s.onload = s.onerror = () => ok(); document.head.appendChild(s); }); }
  let ready = null, index = [];
  function load(){
    if(ready) return ready;
    ready = (async () => {
      // speaking-samples.js / speaking-reviews.js need speaking-data.js first
      for(const k of Object.keys(DATA)){ const [src, get] = DATA[k]; if(!get()) await loadScript(src); }
      index = build();
    })();
    return ready;
  }
  const url = (page, hash, find) => page + (find ? '?find=' + encodeURIComponent(find) : '') + (hash ? '#' + hash : '');
  function build(){
    const out = [], add = (sec, k, t, s, u, hay) => out.push({sec, k, t, s, url: u, f: fold([t, s, hay].join(' ')), ft: fold(t)});
    // Lessons
    (window.VOCAB_LESSONS || []).forEach(l => {
      const lt = (l.unit ? l.unit + ' · ' : '') + l.title;
      add('Lessons', '📘 Lesson', lt, 'Lessons', url('vocabulary.html', l.id));
      const one = (words, exs, hash, where) => {
        (words || []).forEach(([w, m, vi, ipa, ex]) => add('Lessons', '📚 Word', w + (vi ? ' – ' + vi : ''), where + (m ? ' · ' + m : ''), url('vocabulary.html', hash, w), [m, ex].join(' ')));
        (exs || []).forEach(e => { const t = strip(e.title || ''); if(t) add('Lessons', '✍️ Activity', t.replace(/^\d+\.\s*/, ''), where, url('vocabulary.html', hash, t.slice(0, 40)), strip(e.intro || '')); });
      };
      one(l.words, l.exercises, l.id, lt);
      (l.parts || []).forEach(p => { add('Lessons', '📘 Lesson part', lt + ' · ' + p.name, 'Lessons', url('vocabulary.html', l.id + '/' + p.id));
        one(p.words, p.exercises, l.id + '/' + p.id, lt + ' · ' + p.name); });
    });
    // Listening (test names; the tests themselves load on their page)
    for(let n = 1; n <= 32; n++) add('Listening', '🎧 Test', 'B1 Listening Test ' + n, 'Listening', url('listening.html', 'test-' + n));
    for(let n = 1; n <= 44; n++) add('Listening', '🎧 Test', 'KET Listening Test ' + n, 'Listening · New KET Listening tests', url('listening.html', 'ket-' + n), 'A2 Key');
    // Pronunciation
    (window.PRON_SOUNDS || []).forEach(x => {
      const st = '/' + x.ipa + '/ as in ' + x.key, h = 'sound/' + x.ipa;
      add('Pronunciation', '🔊 Sound', st, 'Pronunciation · ' + (x.group || ''), url('pronunciation.html', h), x.tip);
      (x.words || []).forEach(w => add('Pronunciation', '🔊 Word', w, 'Pronunciation · ' + st, url('pronunciation.html', h, w)));
      (x.phrases || []).concat(x.sentences || []).forEach(w => add('Pronunciation', '🔊 Phrase', w, 'Pronunciation · ' + st, url('pronunciation.html', h, w)));
    });
    (window.MIN_PAIRS || []).forEach(m => {
      const t = 'Minimal pairs /' + m.a + '/ – /' + m.b + '/ (' + m.ka + ' – ' + m.kb + ')', h = 'pairs/' + m.id;
      add('Pronunciation', '👂 Minimal pairs', t, 'Pronunciation', url('pronunciation.html', h), m.tip);
      (m.pairs || []).forEach(([a, b]) => add('Pronunciation', '👂 Word pair', a + ' – ' + b, t, url('pronunciation.html', h, a)));
    });
    // Speaking
    [[1, window.SPEAK_P1], [2, window.SPEAK_P2]].forEach(([p, list]) => (list || []).forEach(t => {
      const tl = 'Speaking Part ' + p + ' · ' + t.name, h = 'p' + p + '/' + t.id;
      add('Speaking', '🎤 Topic', t.name, 'Speaking Part ' + p, url('speaking.html', h));
      const qs = window.SPEAK_QS ? SPEAK_QS(p, t.text) : [];
      const blocks = p === 2 ? String(t.text).split(/\n\s*\n/).map(b => b.split('\n').slice(1).join(' ')) : [];
      qs.forEach((q, i) => add('Speaking', p === 2 ? '🃏 Cue card' : '❓ Question', q, tl, url('speaking.html', h, q), blocks[i] || ''));
      const r = window.REVIEWS && REVIEWS[p + ':' + t.id];
      ((r && r.vocab) || []).forEach(([w, vi, syn, ex]) => add('Speaking', '📚 Word', w + (vi ? ' – ' + vi : ''), tl + (syn ? ' · Synonyms: ' + syn.replace(/\*/g, '') : ''), url('speaking.html', h, w), ex));
      if(p === 2) qs.forEach((q, i) => { const c = window.CARD_LESSONS && CARD_LESSONS[q.trim().toLowerCase()];
        ((c && c.words) || []).forEach(([w, vi, syn, ex]) => add('Speaking', '📚 Word', w + ' – ' + vi, tl + ' · Cue card ' + (i + 1) + (syn ? ' · Synonyms: ' + syn : ''), url('speaking.html', h + '/' + (i + 1), w), ex)); });
      qs.forEach(q => { const sm = window.SAMPLES && SAMPLES[q.trim().toLowerCase()]; if(!sm) return;
        sm.v.forEach(([ph, vi]) => add('Speaking', '💡 Sample phrase', ph + (vi ? ' – ' + vi : ''), tl + ' · ' + q, url('speaking.html', h, q))); });
    }));
    return out;
  }
  // My word bank (this student's saved words, on this device)
  function bankItems(){
    let st = null; try{ st = JSON.parse(localStorage.getItem('rs_student') || 'null'); }catch(e){}
    if(!st) return [];
    let bank = []; try{ bank = JSON.parse(localStorage.getItem('rs_vocab_' + (st.name + '|' + st.cls).toLowerCase()) || '[]'); }catch(e){}
    return bank.map(w => ({sec:'My words', k:'⭐ My word', t: w.word + (w.vi ? ' – ' + w.vi : ''), s: 'My word bank' + (w.topic ? ' · ' + w.topic : ''), url: url('words.html', '', w.word), f: fold([w.word, w.vi, w.note, w.example].join(' ')), ft: fold(w.word)}));
  }
  const ORDER = {'⭐ My word':0, '🎤 Topic':1, '📘 Lesson':1, '📘 Lesson part':1, '🎧 Test':1, '🔊 Sound':2, '👂 Minimal pairs':2, '📚 Word':3, '❓ Question':4, '🃏 Cue card':4, '✍️ Activity':5, '🔊 Word':5, '👂 Word pair':6, '💡 Sample phrase':7, '🔊 Phrase':8};
  async function search(q, max){
    await load();
    const terms = fold(q).trim().split(/\s+/).filter(Boolean); if(!terms.length) return {terms, hits: []};
    const seen = new Set();
    const hits = bankItems().concat(index).filter(x => terms.every(t => x.f.includes(t)))
      .map(x => ({x, s: (x.ft.startsWith(terms[0]) ? 0 : x.ft.includes(terms.join(' ')) ? 5 : 10) + (ORDER[x.k] ?? 9)}))
      .sort((a, b) => a.s - b.s).map(a => a.x)
      .filter(x => { const key = x.k + '|' + x.t + '|' + x.url; if(seen.has(key)) return false; seen.add(key); return true; })
      .slice(0, max || 60);
    return {terms, hits};
  }
  function mark(text, terms){
    const f = fold(text); if(f.length !== String(text).length) return esc(text);
    const r = []; terms.forEach(t => { let i = f.indexOf(t); while(i >= 0 && t){ r.push([i, i + t.length]); i = f.indexOf(t, i + t.length); } });
    r.sort((a, b) => a[0] - b[0]); let o = '', at = 0;
    r.forEach(([a, b]) => { if(a < at) return; o += esc(text.slice(at, a)) + '<mark>' + esc(text.slice(a, b)) + '</mark>'; at = b; });
    return o + esc(text.slice(at));
  }
  function go(u){
    if(isTeacherPage){
      // the student pages need someone signed in: open them as "teacher" (same as the Student pages tab)
      try{ if(!localStorage.getItem('rs_student')) localStorage.setItem('rs_student', JSON.stringify({user:'teacher', name:'Teacher', cls:'L19', auth:'p1'})); }catch(e){}
      window.open(u, '_blank', 'noopener'); return;
    }
    const here = location.pathname.split('/').pop() || 'index.html', page = u.split(/[?#]/)[0];
    location.href = u;
    if(page === here) setTimeout(() => location.reload(), 50);   // same page: hash pages need a reload to jump and flash
  }
  // ---- the pop-up (button bottom left, or press "/") ----
  const CSS = `.ss-btn{position:fixed;left:14px;bottom:14px;z-index:70;width:56px;height:56px;border-radius:50%;border:0;background:#1f2a44;color:#fff;font-size:24px;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.3)}
.ss-btn:focus-visible{outline:3px solid #ff6b57;outline-offset:3px}
.ss-dlg{border:0;border-radius:22px;padding:0;width:min(720px,calc(100% - 24px));max-height:min(86vh,760px);background:#fffdf7;color:#1f2a44;box-shadow:0 20px 60px rgba(0,0,0,.35)}
.ss-dlg::backdrop{background:rgba(20,24,40,.45)}
.ss-in{display:flex;gap:8px;align-items:center;padding:14px 14px 10px;position:sticky;top:0;background:inherit;border-bottom:1px solid #eadfcb}
.ss-in input{flex:1;min-height:50px;border-radius:14px;border:2px solid #e3d8c4;padding:8px 14px;font:inherit;font-size:18px;background:#fff;color:inherit}
.ss-in input:focus-visible{outline:3px solid #ff6b57;outline-offset:1px}
.ss-in button{min-height:46px;border-radius:12px;border:2px solid #e3d8c4;background:none;font:inherit;font-weight:600;padding:0 14px;cursor:pointer;color:inherit}
.ss-out{padding:6px 8px 12px;overflow:auto;max-height:calc(min(86vh,760px) - 80px)}
.ss-sec{font-size:13px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;opacity:.55;margin:10px 12px 2px}
.ss-hit{display:grid;gap:1px;width:100%;text-align:left;border:0;background:none;color:inherit;font:inherit;padding:8px 12px;border-radius:12px;cursor:pointer}
.ss-hit:hover,.ss-hit:focus-visible{background:#fff1e0;outline:none}
.ss-hit .k{font-size:12.5px;font-weight:700;color:#e2513f}.ss-hit .t{font-size:16.5px;line-height:1.35}.ss-hit .s{font-size:13.5px;opacity:.7}
.ss-hit mark,.ss-flash mark{background:#ffe58a;color:inherit;border-radius:3px}
.ss-note{margin:12px;opacity:.75}
.ss-flash{outline:4px solid #ff6b57!important;outline-offset:3px;border-radius:6px;animation:ssflash 3s ease forwards}
@keyframes ssflash{0%,60%{outline-color:#ff6b57}100%{outline-color:transparent}}
@media (prefers-color-scheme: dark){.ss-dlg{background:#1d2333;color:#f2efe8}.ss-in{border-color:#384058}.ss-in input{background:#252c3f;border-color:#384058}.ss-hit:hover,.ss-hit:focus-visible{background:#2c3550}.ss-hit mark{background:#6b5a12}}`;
  let dlg = null, hits = [], terms = [];
  function ensureDlg(){
    if(dlg) return dlg;
    dlg = document.createElement('dialog'); dlg.className = 'ss-dlg'; dlg.setAttribute('aria-label', 'Search the whole site');
    dlg.innerHTML = `<div class="ss-in"><input type="search" id="ssQ" placeholder="Search lessons, words, sounds, speaking topics… (English or Vietnamese)" autocomplete="off" aria-label="Search"><button type="button" id="ssClose">Close</button></div><div class="ss-out" id="ssOut" role="list"><p class="ss-note">Type a word, a topic or a question – e.g. <b>gift</b>, <b>look after</b>, <b>sheep</b>, <b>quê hương</b>.</p></div>`;
    document.body.appendChild(dlg);
    const q = dlg.querySelector('#ssQ'), out = dlg.querySelector('#ssOut');
    let tm = null;
    q.addEventListener('input', () => { clearTimeout(tm); tm = setTimeout(() => render(q.value, out), 120); });
    q.addEventListener('keydown', e => { const b = out.querySelector('.ss-hit'); if(e.key === 'Enter' && hits[0]){ e.preventDefault(); go(hits[0].url); } else if(e.key === 'ArrowDown' && b){ e.preventDefault(); b.focus(); } });
    out.addEventListener('keydown', e => { const bs = [...out.querySelectorAll('.ss-hit')], i = bs.indexOf(document.activeElement);
      if(e.key === 'ArrowDown' && i < bs.length - 1){ e.preventDefault(); bs[i + 1].focus(); } else if(e.key === 'ArrowUp'){ e.preventDefault(); (i > 0 ? bs[i - 1] : q).focus(); } });
    dlg.querySelector('#ssClose').onclick = () => dlg.close();
    dlg.addEventListener('click', e => { if(e.target === dlg) dlg.close(); });
    return dlg;
  }
  async function render(v, out){
    if(fold(v).trim().length < 2){ out.innerHTML = '<p class="ss-note">Type at least 2 letters.</p>'; hits = []; return; }
    const r = await search(v); terms = r.terms;
    // keep each section together, sections in the order of their best result
    const secs = []; r.hits.forEach(x => { if(!secs.includes(x.sec)) secs.push(x.sec); });
    hits = secs.flatMap(sc => r.hits.filter(x => x.sec === sc));
    if(!hits.length){ out.innerHTML = '<p class="ss-note">Nothing found. Try another word.</p>'; return; }
    let sec = '', h = '';
    hits.forEach((x, i) => { if(x.sec !== sec){ sec = x.sec; h += `<div class="ss-sec">${esc(sec)}</div>`; }
      h += `<button type="button" class="ss-hit" data-i="${i}" role="listitem"><span class="k">${x.k}</span><span class="t">${mark(x.t, terms)}</span><span class="s">${mark(x.s, terms)}</span></button>`; });
    out.innerHTML = h;
    out.querySelectorAll('.ss-hit').forEach(b => b.onclick = () => go(hits[+b.dataset.i].url));
  }
  function open(){ const d = ensureDlg(); if(!d.open) d.showModal(); const q = d.querySelector('#ssQ'); q.focus(); q.select(); load(); }
  // ---- arriving with ?find=<text>: scroll to it and flash it ----
  function findOnPage(text){
    const want = fold(text).trim(); if(!want) return false;
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {acceptNode: n => {
      const p = n.parentElement; if(!p || p.closest('script,style,dialog,.ss-dlg,textarea,option')) return NodeFilter.FILTER_REJECT;
      return fold(n.nodeValue).includes(want) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP; }});
    let n; while((n = w.nextNode())){ const el = n.parentElement; if(el.offsetParent === null && getComputedStyle(el).position !== 'fixed') continue;
      el.scrollIntoView({behavior:'smooth', block:'center'}); el.classList.remove('ss-flash'); void el.offsetWidth; el.classList.add('ss-flash'); return true; }
    return false;
  }
  function onArrive(){
    const f = new URLSearchParams(location.search).get('find'); if(!f) return;
    // a page can handle it itself (e.g. Speaking opens the question); otherwise look for the text (pages draw a moment after load)
    if(typeof window.SITESEARCH_FIND === 'function' && window.SITESEARCH_FIND(f)) return;
    let n = 0; const t = setInterval(() => { if(findOnPage(f) || ++n > 12) clearInterval(t); }, 400);
  }
  function init(){
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    if(!window.SITESEARCH_NO_BUTTON){
      const b = document.createElement('button'); b.type = 'button'; b.className = 'ss-btn'; b.title = 'Search the whole site (press /)'; b.setAttribute('aria-label', 'Search the whole site'); b.textContent = '🔎';
      b.onclick = open; document.body.appendChild(b);
    }
    document.addEventListener('keydown', e => { if(e.key === '/' && !e.ctrlKey && !e.metaKey && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName) && !document.activeElement.isContentEditable){ e.preventDefault(); if(window.SITESEARCH_NO_BUTTON && window.SITESEARCH_FOCUS) window.SITESEARCH_FOCUS(); else open(); } });
    setTimeout(onArrive, 600);
  }
  window.SiteSearch = {load, search, mark, fold, go, open, findOnPage};
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
