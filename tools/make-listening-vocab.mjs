// Builds listening-vocab.js: the vocabulary beside every part of the Listening tests (the box, the 📚 Vocabulary tab and the word quiz).
// Usage: node tools/make-listening-vocab.mjs [--show]
// The same file works on both sites:
//   ielts-class          PET (B1) tests from listening-data.js; the KET tests' vocabulary is copied from the ieltsmsdung082026 site (tools/ket-vocab.json)
//   Ieltsspeakingmsdung  Cambridge IELTS tests from listening/c<book>t<test>.json
// Lists: tools/listening-vocab-words.txt    word|part of speech|IPA|Vietnamese|meaning|example|other forms (a;b)
//        tools/listening-vocab-phrases.txt  phrase|kind|Vietnamese|meaning|example ({...} = the missing part in the quiz)|pattern that finds it in the audioscript
//        lines after "# basic" are easier words, used only when a part has too few others.
// The words must never give the answers away (DD's rule): gap-fill answers are never shown, nor words from the sentence that proves an answer
// (picture questions: nor from its explanation), unless they are printed in the options – then all the options' words in the list are shown, right or wrong.
import fs from 'node:fs';
import vm from 'node:vm';
const at = p => new URL('../' + p, import.meta.url), read = p => fs.readFileSync(at(p), 'utf8');
const CAM = fs.existsSync(at('listening/c15t1.json'));
const strip = s => String(s || '').replace(/<[^>]+>/g, ' ').replace(/&#8217;|&rsquo;|[’‘]/g, "'").replace(/&amp;/g, '&').replace(/&nbsp;|\u00a0/g, ' ').replace(/\s+/g, ' ');
const rx = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ /g, '[\\s-]+');

// ---------- lists ----------
// words with more than one meaning: only these patterns mean the word in our list
const ONLY = {rock: /\brocks\b/i, stand: /\bstands\b/i, exchange: /exchange it|exchange office/i, excuse: /\bexcuses\b/i, act: /\bacts\b/i, object: /\bobjects\b/i, store: /\bstoring|store (them|it)\b/i, wood: /\b(cut|of|made of) wood\b/i, branch: /\bbranch (from|of a|fell)/i, plain: /\bplain\b/, wave: /\bwaves?\b/i,
  register: /\bregister (by|for|in|your|before|as|with)\b|\bregistration\b/i, fan: /\bfans\b/i, role: /\broles?\b/i, track: /\btrack\b(?! suit)/i, mouse: /kind of mouse/i, bat: /\bbats\b/i, issue: /\b(first|second|this|latest) issue\b/i, degree: /\b(my|a|your|his|her|university|the end of your) degree\b/i, wide: /\bwide\b/, manage: /\bmanag(ed|e) to\b/i, scene: /\bscenes?\b/i, filling: /\bfillings\b/i,
  similar: /\bsimilar\b/i, bend: /\bbent\b/i, scratch: /scratch(ed|es)/i, access: /\baccess\b/i, competition: /\bcompetitions?\b/i};
function list(file, f){ let basic = false; const out = []; for(const l of read(file).split('\n')){ if(/^# basic/.test(l)) basic = true; if(l && l[0] !== '#') out.push({...f(l.split('|')), basic}); } return out; }
const W = list('tools/listening-vocab-words.txt', ([word, pos, ipa, vi, def, ex, more]) => { const f = [word, ...(more ? more.split(';') : [])].map(rx).join('|');
  return {word, pos, ipa, vi, def, ex, re: ONLY[word] || new RegExp(`\\b(${f})\\b`, 'i'), any: new RegExp(`\\b(${f})(s|es|d|ed|ing)?\\b`, 'i')}; });
const P = list('tools/listening-vocab-phrases.txt', f => { const [word, pos, vi, def, ex] = f, gap = [...ex.matchAll(/\{([^}]+)\}/g)].map(m => m[1]);
  return {word, pos, vi, def, ex: ex.replace(/[{}]/g, ''), gap, re: new RegExp('(?:^|[^a-z])(?:' + f.slice(5).join('|').replace(/’/g, "'") + ')', 'i')}; });
{ const s = new Set(); [...W, ...P].forEach(x => { if(s.has(x.word)) throw new Error('twice in the lists: ' + x.word); s.add(x.word); });
  P.forEach(x => { if(!x.gap.length && !x.ex.toLowerCase().includes(x.word.toLowerCase())) throw new Error('example without its phrase: ' + x.word); }); }

// register / registration, predict / unpredictable: one of the family is enough in a part
const kin = (a, b) => { const x = a.word.toLowerCase().replace(/-/g, " "), y = b.word.toLowerCase().replace(/-/g, " "), n = 6; return x === y || x.length >= n && y.length >= n ? x.slice(0, n) === y.slice(0, n) : x.startsWith(y + ' ') || y.startsWith(x + ' '); };

// "part of a team" is close to "as part of a team", but "full-time" is not "part-time job": loose matches are used only when a part has nothing better
const PAST = {came: 'come', went: 'go', took: 'take', made: 'make', gave: 'give', got: 'get', held: 'hold', sold: 'sell', fell: 'fall', found: 'find', left: 'leave', wrote: 'write', thought: 'think', won: 'win', stood: 'stand', caught: 'catch', sank: 'sink', laid: 'lay', felt: 'feel', did: 'do', had: 'have', spent: 'spend', lost: 'lose', was: 'be', dying: 'die', using: 'use'};
const SMALL = new Set('someone something someones yourself yourselves be is your my the a an to of have get it doing do in at on s i m'.split(' '));
const loose = (x, talk) => { const said = x.re.exec(talk)[0].toLowerCase().split(/[^a-z]+/).map(w => PAST[w] || w), k = w => w.slice(0, Math.max(3, Math.min(w.length, 5)));
  return !x.word.toLowerCase().split(/[^a-z]+/).filter(w => w && !SMALL.has(w)).every(w => said.some(y => y.startsWith(k(w)) || (y.length > 2 && w.startsWith(k(y))))); };

// ---------- tests: {id, answers, parts: [{talk, proof, opts}]} ----------
// the sentence before each answer mark – "(12)" or "(Q12)" – proves that answer
const proofs = html => { const t = strip(html.replace(/\(\s*(?:Q\s*)?\d+(?:\s*[-–&,/]\s*(?:Q\s*)?\d+)*\s*\)/gi, ' \u0001 ')), out = [];
  let i = -1; while((i = t.indexOf('\u0001', i + 1)) >= 0){ const before = t.slice(0, i).trimEnd(); const cut = Math.max(...['. ', '? ', '! '].map(c => before.slice(0, -1).lastIndexOf(c))); out.push(before.slice(cut + 1)); const after = t.slice(i + 1).match(/^[^.?!]*/); if(after && !/[.?!]['"]?$/.test(before)) out.push(after[0]); }
  return out.join(' . '); };
const talkOf = html => html.replace(/<p[^>]*>\s*(?:<strong>)?\s*(?:<em>|\d+\s*\.)[\s\S]*?<\/p>/g, ' ').replace(/<strong>[\s\S]*?<\/strong>/g, ' ').replace(/<p[^>]*>\s*(?:<b>)?[A-Z][A-Z .'’]{1,25}:/g, ' ');
function pet(){
  const ctx = {window: {}}; vm.createContext(ctx); vm.runInContext(read('listening-data.js'), ctx);
  return Object.entries(ctx.window.B1_LISTEN).map(([k, t]) => ({id: 'b1-test' + k,
    answers: t.parts.filter(p => p.kind === 'gap').flatMap(p => p.answers.map(a => a.key.replace(/\|/g, ' . '))).join(' . '),
    parts: t.parts.map(p => ({talk: strip(talkOf(p.script)), proof: proofs(p.script) + ' . ' + (p.kind !== 'pic' ? '' : strip(p.answers.map(a => a.why).join(' . '))), opts: strip((p.items || []).flatMap(q => q.opts || []).join(' . '))}))}));
}
function cambridge(){
  return fs.readdirSync(at('listening/')).filter(f => /^c\d+t\d\.json$/.test(f)).sort().map(f => { const t = JSON.parse(read('listening/' + f)), full = t.fullScript ? splitFull(t.parts[0].script) : null;
    return {id: t.id, answers: Object.values(t.key).filter(k => k.t === 'gap').flatMap(k => k.a).join(' . '),
      parts: t.parts.map((p, i) => { const s = full ? full[i] : p.script;
        // an answer without a mark in the script: keep out every sentence that has the words of a right gap answer
        const gaps = Object.entries(t.key).filter(([n, k]) => Math.ceil(n / 10) === i + 1 && k.t === 'gap').flatMap(([, k]) => k.a).filter(a => a.length > 2);
        const said = strip(s).split(/(?<=[.?!])\s/).filter(x => gaps.some(a => new RegExp('\\b' + rx(a) + '\\b', 'i').test(x)));
        return {talk: strip(talkOf(s)), proof: proofs(s) + ' . ' + strip((s.match(/<u>[\s\S]*?<\/u>/g) || []).join(' . ')) + ' . ' + said.join(' . '), opts: strip([...String(p.html).matchAll(/<label>[\s\S]*?<\/label>/g)].map(m => m[0]).join(' . '))}; })}; });
}
// one script for all 4 parts: cut it at the headings "PART 1" / "Section 1"
export function splitFull(html){
  const re = /<(p|h\d)[^>]*>(?:\s|<[^>]+>)*(?:audio\s*scripts?\s*)?(?:part|section)\s*([1-4])\b(?:(?!<\/\1>)[\s\S])*<\/\1>/gi, cut = [0, 0, 0, 0]; let m; const pos = {};
  while(m = re.exec(html)) if(!(m[2] in pos)) pos[m[2]] = m.index;
  return [1, 2, 3, 4].map(n => html.slice(n === 1 ? 0 : pos[n], pos[n + 1] ?? html.length));
}

if(process.argv[1] && process.argv[1].endsWith('make-listening-vocab.mjs')){
const tests = CAM ? cambridge() : pet(), IN = 8, PH = 5, show = process.argv.includes('--show'), short = [], used = {}, out = {};
const df = {}; tests.forEach(t => t.parts.forEach(p => W.forEach(w => { if(w.re.test(p.talk + ' . ' + p.opts)) df[w.word] = (df[w.word] || 0) + 1; })));
for(const t of tests){
  const answers = ' ' + strip(t.answers) + ' ', seen = new Set(), mine = new Set();
  const parts = t.parts.map(p => {
    const inOpts = W.filter(w => !w.basic && w.re.test(p.opts) && !w.any.test(answers));   // all of them, so nothing shows which option is right
    const heard = W.filter(w => w.re.test(p.talk) && !w.any.test(answers) && !w.any.test(p.proof) && !inOpts.includes(w))
      .sort((a, b) => (seen.has(a.word) - seen.has(b.word)) || (a.basic - b.basic) || df[a.word] - df[b.word])
      .filter((w, i, all) => !inOpts.some(x => kin(w, x)) && !all.slice(0, i).some(x => kin(w, x))).slice(0, Math.max(3, IN - inOpts.length));
    const ins = [...inOpts, ...heard]; ins.forEach(w => seen.add(w.word));
    return {p, ins, inOpts, pool: P.filter(x => x.re.test(p.talk) && !x.re.test(p.proof) && !answers.toLowerCase().includes(' ' + x.word.toLowerCase() + ' '))};
  });
  // the part with the fewest phrases chooses first; a phrase is not repeated in the same test unless there is nothing else
  parts.slice().sort((a, b) => a.pool.length - b.pool.length).forEach(x => {
    x.ph = x.pool.slice().sort((a, b) => (loose(a, x.p.talk) - loose(b, x.p.talk)) || (mine.has(a.word) - mine.has(b.word)) || (a.basic - b.basic) || (used[a.word] || 0) - (used[b.word] || 0)).slice(0, PH);
    x.ph.forEach(y => { mine.add(y.word); used[y.word] = (used[y.word] || 0) + 1; });
  });
  out[t.id] = parts.map((x, i) => { const n = x.ph.filter(y => !y.basic).length, m = x.ins.filter(y => !y.basic).length; if(x.ph.length < PH || x.ins.length < 4 || (show && (n < 3 || m < 3))) short.push(`${t.id}:${i + 1} words ${m}/${x.ins.length}, phrases ${n}/${x.ph.length}`);
    if(show) console.log(`${t.id}:${i + 1}\n   WORDS ${x.ins.map(w => (x.inOpts.includes(w) ? w.word.toUpperCase() : w.word) + (w.basic ? '*' : '')).join(', ')}\n   PHRASES ${x.ph.map(y => y.word + (y.basic ? '*' : '') + (loose(y, x.p.talk) ? '~' : '') + ' <' + x.p.talk.match(y.re)[0].trim() + '>').join('; ')}`);
    return [x.ins.map(w => w.word), x.ph.map(y => y.word)]; });
}
const inUse = new Set(Object.values(out).flat(3));
const words = Object.fromEntries([...W.map(w => [w.word, [w.pos, w.ipa, w.vi, w.def, w.ex]]), ...P.map(x => [x.word, [x.pos, '', x.vi, x.def, x.ex, ...(x.gap.length ? [x.gap] : [])]])].filter(([w]) => inUse.has(w)));
if(!CAM){ const ket = JSON.parse(read('tools/ket-vocab.json')); Object.assign(out, ket.practices); for(const w in ket.words) words[w] = words[w] || ket.words[w]; }
fs.writeFileSync(at('listening-vocab.js'), `// Vocabulary beside every Listening part. Made by tools/make-listening-vocab.mjs from the lists in tools/ – don't edit by hand.
// words: word -> [part of speech, IPA, Vietnamese, meaning, example, (phrases) the words of the example that are the phrase]; practices: test id -> one [words, 5 phrases] for each part.
window.LISTENING_VOCAB = {"words": {
${Object.entries(words).map(([k, v]) => JSON.stringify(k) + ': ' + JSON.stringify(v)).join(',\n')}
}, "practices": {
${Object.entries(out).map(([k, v]) => JSON.stringify(k) + ': ' + JSON.stringify(v)).join(',\n')}
}};
`);
if(short.length) console.log('SHORT (' + short.length + '):\n' + short.join('\n'));
console.log(Object.keys(words).length + ' words and phrases; not used: ' + [...W, ...P].filter(x => !x.basic && !inUse.has(x.word)).map(x => x.word).join(', '));
}
