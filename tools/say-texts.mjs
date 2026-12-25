// Lists every fixed text the Speaking and Pronunciation pages read aloud (JSON: {"<text>": "gb" | "us"}).
// Used by tools/make-say-audio.py. Run: node tools/say-texts.mjs
import fs from 'fs';
import vm from 'vm';
const root = new URL('../', import.meta.url);
const w = {document: {getElementById: () => null}, localStorage: {getItem: () => null}};
w.window = w; vm.createContext(w);
for(const f of ['speaking-data.js', 'speaking-samples.js', 'speaking-audio.js', 'speaking-reviews.js', 'speaking-cards.js', 'pron-data.js', 'say.js'])
  vm.runInContext(fs.readFileSync(new URL(f, root), 'utf8'), w, {filename: f});
// minpairs.js also draws the page: only its data (the first statement) is needed here
const mp = fs.readFileSync(new URL('minpairs.js', root), 'utf8');
vm.runInContext(mp.slice(mp.indexOf('window.MIN_PAIRS'), mp.indexOf('\n];') + 3), w);

const out = {};
const add = (t, v) => { const k = w.SAY.clean(t); if(k && !out[k]) out[k] = v; };
// Pronunciation: American voice
for(const s of w.PRON_SOUNDS) [s.key, ...s.words, ...s.phrases, ...s.sentences].forEach(t => add(t, 'us'));
for(const s of w.MIN_PAIRS) [...s.pairs.flat(), ...s.sentences.flat(), ...s.practice].forEach(t => add(t, 'us'));
// Speaking: British voice (the same as the sample answers)
for(const t of w.SPEAK_P1) w.SPEAK_QS(1, t.text).forEach(q => add(q, 'gb'));
for(const t of w.SPEAK_P2) for(const block of t.text.split(/\n\s*\n/)){   // the same words as card.say in speaking.html
  const L = block.split('\n').map(x => x.trim()).filter(Boolean), title = w.SPEAK_QS(2, block)[0]; if(!title) continue;
  const bullets = L.filter(x => /^[-•*–]\s*/.test(x)).map(x => x.replace(/^[-•*–]\s*/, ''));
  add(title + ' You should say: ' + bullets.join('. ') + '. ' + (L.find(x => /^and\s/i.test(x)) || ''), 'gb');
}
for(const [q, s] of Object.entries(w.SAMPLES)) if(!w.SAMPLE_AUDIO[q]) add(s.a, 'gb');
const word = x => { add(w.SAY.word(x[0]), 'gb'); };
for(const r of Object.values(w.REVIEWS)){ (r.ideas || []).forEach(i => i.say && add(i.say, 'gb')); (r.vocab || []).forEach(word); }
for(const c of Object.values(w.CARD_LESSONS)){ c.points.forEach(p => add(p.say, 'gb')); c.words.forEach(word);
  if(c.gaps) add(c.gaps.map((g, i) => (i+1) + '. ' + g.replace(/\{([^}]+)\}/, '$1')).join('\n'), 'gb'); }   // "Complete the sentences": the full answer
add('Why do some people enjoy looking at paintings and sculptures?', 'gb');   // "Test voice"
console.log(JSON.stringify(out));
