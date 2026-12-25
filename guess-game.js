// 🗣️ Guess the word! – a class game for the big screen (exercise type "guess" in vocab-lessons.js).
// Half of the class sees the word and explains it in English; the other half can't see the screen and guesses. The halves swap every turn.
// Cards = the lesson's words: [word, meaning, vi, ipa, example, "object" | "adjective", simple explanation to read aloud]. Rules from DD's file "Guess the word – Game cards".
// GuessGame.open(id, words) opens it over the page. The game is kept in this tab (sessionStorage), so a reload or ✕ doesn't lose the points.
window.GuessGame = (() => {
  "use strict";
  const PASSES = 2, POINTS = {object: 1, adjective: 2}, TEAMS = ['Team A', 'Team B'], TIMES = [60, 90, 120];
  const PHRASES = {object: ["It's a thing you use to…", "You wear it on your…", "It's made of…", "You can find it in…"],
    adjective: ["It describes something that…", "It's the opposite of…", "You say this when…"],
    any: ["For example, …", "It's similar to…", "You give this to someone who…"]};
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const shuffle = a => { a = [...a]; for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

  let box = null, id = '', W = [], S = null, tick = null, audio = null;
  // S = {phase: start|ready|count|play|recap|final|gift, secs, deck: [card numbers], card, turn, score: [a, b], turns: [a, b], got: [], passes, left (ms), paused, undo}
  const KEY = () => 'guess_' + id;
  const save = () => { try{ sessionStorage.setItem(KEY(), JSON.stringify(S)); }catch(e){} };
  const load = () => { try{ return JSON.parse(sessionStorage.getItem(KEY()) || 'null'); }catch(e){ return null; } };
  const fresh = secs => ({phase: 'start', secs: secs || TIMES[0], deck: shuffle(W.map((_, i) => i)), card: null, turn: 0, score: [0, 0], turns: [0, 0], got: [], passes: 0, left: 0, paused: false, undo: null});
  const explains = () => S.turn % 2, guesses = () => 1 - S.turn % 2;
  const kind = i => W[i][5] === 'adjective' ? 'adjective' : 'object';
  const pts = i => POINTS[kind(i)];

  function beep(f, len, at){
    try{ const t = audio.currentTime + (at || 0), o = audio.createOscillator(), g = audio.createGain(); o.frequency.value = f; o.connect(g); g.connect(audio.destination);
      g.gain.setValueAtTime(.25, t); g.gain.exponentialRampToValueAtTime(.001, t + len); o.start(t); o.stop(t + len); }catch(e){}
  }
  const stopTick = () => { clearInterval(tick); tick = null; };

  // ---- the turn ----
  function startTurn(){
    try{ audio = audio || new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); }catch(e){}
    stopTick(); S.phase = 'count'; let n = 3; draw(n); beep(520, .15);
    tick = setInterval(() => { n--; if(n){ beep(520, .15); draw(n); return; }
      beep(880, .3); S.phase = 'play'; S.got = []; S.passes = 0; S.undo = null; S.paused = false; S.left = S.secs * 1000; S.card = S.deck.shift(); S.help = null; run(); draw(); }, 1000);
  }
  function run(){   // the clock: real time that has passed, so a slow computer doesn't make a turn longer
    stopTick(); let last = Date.now(), sec = Math.ceil(S.left / 1000);
    tick = setInterval(() => { const now = Date.now(); S.left = Math.max(0, S.left - (now - last)); last = now;
      const s = Math.ceil(S.left / 1000); if(s !== sec){ sec = s; clock(); if(s && s <= 5) beep(660, .08); save(); }
      if(!S.left) endTurn(true); }, 100);
  }
  function clock(){ const s = Math.ceil(S.left / 1000), t = box.querySelector('.gg-time'), b = box.querySelector('.gg-bar i'); if(!t) return;
    t.textContent = s; t.classList.toggle('low', s <= 10); b.style.width = S.left / (S.secs * 10) + '%'; }
  // got = right answer; pass = too difficult (2 a turn); said = said the word by accident (card goes back, no points lost)
  function move(what){
    if(S.phase !== 'play' || S.paused || (what === 'pass' && S.passes >= PASSES)) return;
    S.undo = {deck: [...S.deck], card: S.card, got: [...S.got], passes: S.passes, score: [...S.score]};
    if(what === 'got'){ S.got.push(S.card); S.score[guesses()] += pts(S.card); beep(990, .12); }
    else { S.deck.push(S.card); if(what === 'pass') S.passes++; }
    S.card = S.deck.length ? S.deck.shift() : null; S.help = null;
    if(S.card === null) endTurn(); else draw();
  }
  function endTurn(byTime){
    stopTick(); if(byTime) [0, .25, .5].forEach(t => beep(330, .22, t));
    if(S.card !== null) S.deck.push(S.card);   // the word nobody guessed goes back and is not shown
    S.card = null; S.undo = null; S.turns[guesses()]++; S.phase = 'recap'; S.byTime = !!byTime; draw();
  }

  // ---- screens ----
  const btn = (act, label, cls, more) => `<button type="button" class="gg-btn ${cls || ''}" data-gg="${act}" ${more || ''}>${label}</button>`;
  const team = t => `<b class="gg-t${t}">${TEAMS[t]}</b>`;
  const board = () => `<div class="gg-score">${[0, 1].map(t => `<span class="gg-t${t}">${TEAMS[t]} <b>${S.score[t]}</b></span>`).join('')}</div>`;
  const SCREENS = {
    start: () => `<h2>Guess the word!</h2><p class="gg-lead">Explain the word in English. Your team-mates listen and guess what it is.</p>
      <div class="gg-cols"><div><h3>How to play</h3><ol>
        <li>Two teams: ${team(0)} and ${team(1)}. One team looks at the screen, the other team turns round.</li>
        <li>Can you see the word? Explain it. Can't you see it? Guess it.</li>
        <li>Right answer? Take the next card. When the time is up, the teams swap.</li>
        <li>The team that guesses gets <b>1 point</b> for an object and <b>2 points</b> for an adjective.</li></ol></div>
      <div><h3>The rules</h3><ul>
        <li>Don't say the word or any part of it. For “photo album”, you can't say “photo”.</li>
        <li>Don't say it in Vietnamese.</li>
        <li>Said the word by accident? No problem. Take a new card.</li>
        <li>Can't explain it? Ask your teacher for the 💡 explanation and read it aloud.</li>
        <li>Too difficult? You can pass two cards in each turn.</li>
        <li>Don't worry about grammar!</li></ul></div></div>
      <p class="gg-eg"><b>An object:</b> “It's soft. You put your head on it when you sleep.” → pillow<br><b>An adjective:</b> “It describes something that is difficult to lift. For example, a big box of books.” → heavy</p>
      <div class="gg-row"><span>Time for each turn:</span>${TIMES.map(s => btn('secs', s + ' s', 'line' + (S.secs === s ? ' on' : ''), `data-s="${s}" aria-pressed="${S.secs === s}"`)).join('')}</div>
      <div class="gg-row">${btn('ready', '▶ Start the game', 'big')}${btn('gift', '🎁 Bonus round', 'line')}</div>`,
    ready: () => `${board()}<p class="gg-lead">Turn ${S.turn + 1} · ${plural(S.deck.length, 'card')} left</p>
      <div class="gg-who"><div class="gg-p${explains()}"><span>👀</span><h2>${TEAMS[explains()]}</h2><p>Look at the screen.<br><b>Explain the words.</b></p></div>
      <div class="gg-p${guesses()}"><span>🙈</span><h2>${TEAMS[guesses()]}</h2><p>Turn round. Don't look!<br><b>Guess the words.</b></p></div></div>
      <div class="gg-row">${btn('go', `▶ Start (${S.secs} seconds)`, 'big')}${S.turn ? btn('final', '🏁 Finish the game', 'line') : ''}</div>`,
    count: n => `<div class="gg-count" aria-live="assertive">${n}</div><p class="gg-lead">${team(guesses())}, don't look!</p>`,
    play: () => { const [w, , vi, ipa, , , help] = W[S.card], k = kind(S.card);
      return `<div class="gg-top"><span class="gg-time"></span><div class="gg-bar"><i></i></div><span class="gg-got">✓ ${S.got.length}</span></div>
      ${S.paused ? `<div class="gg-card"><p class="gg-word">⏸ Paused</p><p class="gg-lead">The word is hidden.</p></div><div class="gg-row">${btn('pause', '▶ Go on', 'big')}${btn('stopturn', 'End this turn', 'line')}</div>`
      : `<div class="gg-card ${k}"><span class="gg-kind">${k} · ${plural(pts(S.card), 'point')}</span><p class="gg-word">${esc(w)}</p><p class="gg-ipa">${esc(ipa)} · ${esc(vi)}</p></div>
      ${S.help === S.card && help ? `<p class="gg-help"><b>📢 Read this aloud:</b> ${esc(help)}</p>` : `<p class="gg-say">${[...PHRASES[k], ...PHRASES.any].map(p => `<span>${p}</span>`).join('')}</p>`}
      <div class="gg-row">${btn('got', '✓ Right!', 'big green')}${help ? btn('help', S.help === S.card ? '💡 Hide explanation' : '💡 Explanation', 'line') : ''}${btn('pass', `Pass (${PASSES - S.passes} left)`, 'line', S.passes >= PASSES ? 'disabled' : '')}${btn('said', 'Said the word', 'line')}${btn('undo', '↩ Undo', 'line', S.undo ? '' : 'disabled')}${btn('pause', '⏸ Pause', 'line')}</div>
      <p class="gg-keys">Keyboard: Space = right · E = explanation · P = pass · S = said the word · U = undo</p>`}`; },
    recap: () => { const n = S.got.reduce((a, i) => a + pts(i), 0), more = S.deck.length > 0;
      return `${board()}<h2>${!more ? 'No more cards!' : S.byTime ? "Time's up!" : 'End of the turn'}</h2><p class="gg-lead">${team(guesses())} guessed ${plural(S.got.length, 'word')}: <b>+${plural(n, 'point')}</b></p>
      <div class="gg-words">${S.got.map(i => `<span class="${kind(i)}">${esc(W[i][0])}</span>`).join('')}</div>
      <div class="gg-row">${more ? btn('swap', '🔄 Swap teams', 'big') + btn('final', '🏁 Finish the game', 'line') : btn('final', '🏁 See the result', 'big')}</div>`; },
    final: () => { const [a, b] = S.score, win = a === b ? -1 : a > b ? 0 : 1;
      return `<h2 class="gg-win">${win < 0 ? "🤝 It's a draw!" : `🏆 ${TEAMS[win]} wins!`}</h2>${board()}
      ${S.turns[0] !== S.turns[1] ? `<p class="gg-lead">${TEAMS[0]} guessed in ${plural(S.turns[0], 'turn')}, ${TEAMS[1]} in ${plural(S.turns[1], 'turn')}.</p>` : ''}
      <div class="gg-row">${btn('gift', '🎁 Bonus round', 'big')}${btn('new', '🔁 Play again', 'line')}</div>`; },
    gift: () => { const [o, a] = S.gift, many = /[^s]s$/.test(W[o][0]), an = /^[/ˈˌ]*[aeiouæɑɒɔəɜɪʊʌ]/.test(W[a][3]);
      return `<h2>🎁 Describe the gift</h2><div class="gg-card adjective"><p class="gg-word gift">${many ? '' : an ? 'an ' : 'a '}${esc(W[a][0])} ${esc(W[o][0])}</p><p class="gg-ipa">${esc(W[a][2])} + ${esc(W[o][2])}</p></div>
      <p class="gg-lead">Who would you give it to? Why? Tell your group. Strange gifts are welcome!</p>
      <div class="gg-row">${btn('gift', '🎲 New gift', 'big')}${btn('back', '‹ Back', 'line')}</div>`; }
  };
  function draw(arg){
    if(!box) return; box.dataset.phase = S.phase; box.querySelector('.gg-main').innerHTML = SCREENS[S.phase](arg); if(S.phase === 'play') clock(); if(S.phase !== 'count') save();
  }
  function act(k, b){
    if(k === 'close') return close();
    if(k === 'full') return full();
    if(k === 'secs'){ S.secs = +b.dataset.s; draw(); }
    else if(k === 'ready'){ S.phase = 'ready'; draw(); }
    else if(k === 'go') startTurn();
    else if(k === 'got' || k === 'pass' || k === 'said') move(k);
    else if(k === 'help'){ S.help = S.help === S.card ? null : S.card; draw(); }   // the simple explanation of this card, only when the teacher opens it
    else if(k === 'undo'){ if(S.undo && !S.paused){ Object.assign(S, S.undo, {undo: null}); draw(); } }
    else if(k === 'pause'){ S.paused = !S.paused; if(S.paused) stopTick(); else run(); draw(); }
    else if(k === 'stopturn') endTurn();
    else if(k === 'swap'){ S.turn++; S.phase = 'ready'; draw(); }
    else if(k === 'final'){ S.phase = 'final'; draw(); }
    else if(k === 'new'){ S = fresh(S.secs); draw(); }
    else if(k === 'gift'){ if(S.phase !== 'gift') S.from = S.phase; const one = t => shuffle(W.map((_, i) => i).filter(i => kind(i) === t))[0]; S.gift = [one('object'), one('adjective')]; S.phase = 'gift'; draw(); }
    else if(k === 'back'){ S.phase = S.from || 'start'; draw(); }
  }
  function full(){ try{ const p = document.fullscreenElement ? document.exitFullscreen() : box.requestFullscreen(); if(p) p.catch(() => {}); }catch(e){} }
  function onKey(e){
    if(!box || e.ctrlKey || e.metaKey || e.altKey) return;
    e.stopPropagation();   // not the page's own shortcuts
    const k = S.phase === 'play' && !S.paused && {' ': 'got', e: 'help', p: 'pass', s: 'said', u: 'undo'}[e.key.toLowerCase()];
    if(k){ e.preventDefault(); if(!e.repeat) act(k); }
  }
  function open(lessonId, words){
    close(); id = lessonId; W = words; S = load();
    if(!S || !SCREENS[S.phase] || [...S.deck, ...S.got, S.card].some(i => i !== null && !W[i])) S = fresh();
    if(S.phase === 'play') S.paused = true;
    box = document.createElement('div'); box.className = 'gg'; box.tabIndex = -1; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Guess the word! game');
    box.innerHTML = `<div class="gg-tools">${btn('full', '⛶ Full screen', 'line')}${btn('close', '✕ Close', 'line')}</div><div class="gg-main"></div>`;
    box.addEventListener('click', e => { const b = e.target.closest('[data-gg]'); if(b){ act(b.dataset.gg, b); if(box) box.focus({preventScroll: true}); } });
    document.body.appendChild(box); document.documentElement.style.overflow = 'hidden'; document.addEventListener('keydown', onKey, true);
    draw(); box.focus(); full();
  }
  function close(){
    if(!box) return; stopTick(); if(S.phase === 'count') S.phase = 'ready'; save();
    if(document.fullscreenElement) document.exitFullscreen().catch(() => {});
    document.removeEventListener('keydown', onKey, true); document.documentElement.style.overflow = ''; box.remove(); box = null;
  }
  return {open, close};
})();
