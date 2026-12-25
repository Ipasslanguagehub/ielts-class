// One device, two students: this page belongs to the student who was logged in when it opened.
// If someone else logs in on another tab, a bar says so, and asks to reload before going on.
(function(){
  if(window.TEACHER_PREVIEW) return;
  const read = () => { try{ const s = JSON.parse(localStorage.getItem('rs_student') || 'null'); return s && s.name ? s : null; }catch(e){ return null; } };
  const me = read(), id = s => s ? (s.user || s.name) + '|' + s.cls : '';
  // "Recording as …" lines next to the record buttons: <p class="note" data-recwho></p>
  function fill(){ if(me) document.querySelectorAll('[data-recwho]').forEach(p => { if(p.firstChild) return;
    p.append('🎙️ Recording as '); const b = document.createElement('b'); b.textContent = me.name; const a = document.createElement('a'); a.href = 'index.html'; a.textContent = 'Not you? Log in with your own account.'; p.append(b, ' (' + me.cls + '). ', a); }); }
  function check(){
    const now = read(), old = document.getElementById('whoBar'); if(!me || id(now) === id(me)){ if(old) old.remove(); return; }
    const bar = old || document.body.appendChild(document.createElement('div')); bar.id = 'whoBar'; bar.setAttribute('role', 'alert'); bar.textContent = '';
    bar.style.cssText = 'position:fixed;left:0;right:0;top:0;z-index:9999;background:#ffe08a;color:#1d1b2e;padding:12px 16px;text-align:center;font-weight:600;box-shadow:0 2px 10px rgba(0,0,0,.25)';
    const b = document.createElement('button'); b.type = 'button'; b.style.cssText = 'margin-left:10px;min-height:40px;padding:4px 14px;font-weight:700';
    b.textContent = now ? 'Continue as ' + now.name : 'Go to log in'; b.onclick = () => { if(now) location.reload(); else location.href = 'index.html'; };
    bar.append(now ? `${now.name} has logged in on this device. This page still belongs to ${me.name}. ` : `${me.name} has logged out on this device. `, b);
  }
  addEventListener('storage', e => { if(e.key === 'rs_student' || e.key === null) check(); });
  addEventListener('pageshow', check); document.addEventListener('visibilitychange', () => { if(!document.hidden) check(); });
  const go = () => { fill(); check(); new MutationObserver(fill).observe(document.body, {childList: true, subtree: true}); };
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
