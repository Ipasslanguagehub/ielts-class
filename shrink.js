// Makes a long recording small enough to send to the teacher (the class sheet takes recordings up to about 2 MB).
// Phones often record at a high quality; this turns a big recording into a smaller WAV file (mono, lower sample rate –
// still clear for speech). shrinkAudio(blob) → Promise<Blob> (the same blob when it is already small enough).
window.shrinkAudio = async function(blob, maxBytes){
  maxBytes = maxBytes || 1900000;
  if(!blob || blob.size <= maxBytes) return blob;
  try{
    const AC = window.AudioContext || window.webkitAudioContext, ac = new AC();
    const buf = await new Promise((ok, bad) => blob.arrayBuffer().then(ab => ac.decodeAudioData(ab, ok, bad)).catch(bad)); try{ ac.close(); }catch(e){}
    const room = maxBytes - 100, dur = Math.max(1, buf.duration);
    let bytes = 2, rate = Math.min(16000, Math.floor(room / dur / 2));
    if(rate < 8000){ bytes = 1; rate = Math.min(16000, Math.floor(room / dur)); }
    if(rate < 4000) return blob;   // far too long – send nothing smaller than this
    const len = Math.ceil(dur * rate), off = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(1, len, rate);
    const src = off.createBufferSource(); src.buffer = buf; src.connect(off.destination); src.start(0);
    const pcm = (await off.startRendering()).getChannelData(0), n = pcm.length, out = new DataView(new ArrayBuffer(44 + n * bytes));
    const w = (o, t) => { for(let k = 0; k < t.length; k++) out.setUint8(o + k, t.charCodeAt(k)); };
    w(0, 'RIFF'); out.setUint32(4, 36 + n * bytes, true); w(8, 'WAVE'); w(12, 'fmt '); out.setUint32(16, 16, true); out.setUint16(20, 1, true); out.setUint16(22, 1, true);
    out.setUint32(24, rate, true); out.setUint32(28, rate * bytes, true); out.setUint16(32, bytes, true); out.setUint16(34, bytes * 8, true); w(36, 'data'); out.setUint32(40, n * bytes, true);
    for(let k = 0; k < n; k++){ const v = Math.max(-1, Math.min(1, pcm[k]));
      if(bytes === 2) out.setInt16(44 + k * 2, v < 0 ? v * 0x8000 : v * 0x7fff, true); else out.setUint8(44 + k, Math.round((v + 1) * 127.5)); }
    return new Blob([out.buffer], {type: 'audio/wav'});
  }catch(e){ return blob; }
};
