// Students' last recording for each question, kept on this device (IndexedDB) so they can hear it again when they come back.
// key = "<user>|<exercise>|<question>". The teacher's copy is sent separately; the teacher's Student view keeps nothing here.
(function(){
  const off = () => !!window.TEACHER_PREVIEW || !window.indexedDB;
  const open = () => new Promise((ok, bad) => { const r = indexedDB.open('ielts_class_recordings', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('rec'); r.onsuccess = () => ok(r.result); r.onerror = () => bad(r.error); });
  async function run(mode, fn){
    const db = await open();
    try{ return await new Promise((ok, bad) => { const tx = db.transaction('rec', mode), q = fn(tx.objectStore('rec')); tx.oncomplete = () => ok(q.result); tx.onerror = tx.onabort = () => bad(tx.error); }); }
    finally{ db.close(); }
  }
  window.RecStore = {
    // bytes instead of a Blob: some iPhones cannot keep Blobs
    async put(key, blob, secs){ if(off() || !blob) return; try{ const buf = await blob.arrayBuffer(); await run('readwrite', s => s.put({buf, type: blob.type, secs, t: new Date().toISOString()}, key)); }catch(e){} },
    async get(key){ if(off()) return null; try{ const x = await run('readonly', s => s.get(key)); return x ? {blob: new Blob([x.buf], {type: x.type}), secs: x.secs, t: x.t} : null; }catch(e){ return null; } }
  };
})();
