// Where listening-print.html gets a test from (L19-20 site): "ket-5" = New KET test 5, "test-5" = B1 test 5.
// HANDOUT.load(id) → {title, pair, parts}; HANDOUT.pic(url) → a copy of a picture on our own site
// (KET pictures: IELTS site, ket/pics; B1 pictures: b1-pics here). See listening-print.html for the shape of a part.
document.write('<script src="listening-data.js"><\/script>');
window.HANDOUT = {
  pic: url => (url.includes('/uploads/ket/') ? '/ieltsmsdung082026/ket/pics/' : 'b1-pics/') + url.split('/').pop(),
  async load(id){
    const m = /^(ket|test)-(\d+)$/.exec(id) || [];
    if(m[1] === 'ket'){
      const r = await fetch(`ket/test${m[2].padStart(2, '0')}.json`);
      if(!r.ok) throw new Error('HTTP ' + r.status);
      return {title: 'KET Test ' + m[2], pair: true, parts: (await r.json()).parts};
    }
    const T = (window.B1_LISTEN || {})[m[2]];
    if(!T) throw new Error('unknown test');
    const text = h => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent.trim(); };
    return {title: 'B1 Test ' + m[2], parts: T.parts.map((P, i) => {
      const lines = String(P.instr || '').split(/<br\s*\/?>/).map(text).filter(Boolean), instr = lines.pop() || '', intro = lines.join(' ');
      if(P.kind === 'gap') return {n: i + 1, count: P.nums.length, instr: [intro, instr].filter(Boolean).join(' '),
        blocks: [{html: P.notes.replace(/\{(\d+)\}/g, '<b>$1</b><span class="gap"></span>')}]};
      return {n: i + 1, instr: [intro, instr].filter(Boolean).join(' '), questions: P.items.map(q => ({n: q.no, q: q.stem || '', context: q.context, ...(q.pics ? {pics: q.pics} : {opts: q.opts})}))};
    })};
  }
};
