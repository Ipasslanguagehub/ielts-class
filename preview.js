// Teacher preview: when a student page is shown inside this site's teacher page (tab "👀 Student view"),
// it runs in PREVIEW mode:
//  - it is signed in as the student the teacher picked (or "Teacher (preview)"), not as whoever uses this browser;
//  - everything it keeps in this browser goes to separate "tpv:" keys, so the teacher's / a real student's own data is untouched;
//  - nothing is saved to the Google Sheet: results, recordings, answers, word banks, log-ins and "feedback read" marks are NOT sent.
//    Reading (homework list, feedback, words) and the AI buttons still work (the AI is not counted against the student).
// Must be loaded as the FIRST script of every student page. Outside the teacher page it does nothing.
(function(){
  let inTeacher = false;
  try{
    const dir = p => p.replace(/[^/]*$/, '');
    inTeacher = window.top !== window && /\/teacher\.html$/.test(window.top.location.pathname) && dir(window.top.location.pathname) === dir(location.pathname);
  }catch(e){}
  if(!inTeacher) return;
  window.TEACHER_PREVIEW = true;

  const P = Storage.prototype, real = {get: P.getItem, set: P.setItem, del: P.removeItem};
  const who = () => {
    let s = null; try{ s = JSON.parse(real.get.call(sessionStorage, 'tpv_student') || 'null'); }catch(e){}
    return s && s.name ? s : {user: 'teacher', name: 'Teacher (preview)', cls: ''};
  };
  const isLocal = st => { try{ return st === window.localStorage; }catch(e){ return false; } };
  P.getItem = function(k){
    if(!isLocal(this)) return real.get.call(this, k);
    if(k === 'rs_student') return JSON.stringify({...who(), auth: 'p1'});
    return real.get.call(this, 'tpv:' + k);
  };
  P.setItem = function(k, v){
    if(!isLocal(this)) return real.set.call(this, k, v);
    if(k === 'rs_student') return;   // log-in / log-out does nothing in preview
    return real.set.call(this, 'tpv:' + k, v);
  };
  P.removeItem = function(k){
    if(!isLocal(this)) return real.del.call(this, k);
    if(k === 'rs_student') return;
    return real.del.call(this, 'tpv:' + k);
  };

  // the preview "Teacher" must count as a student of the site (account lists in accounts.js)
  ['LESSON_ACCOUNTS', 'ROLL_SPEAK_ACCOUNTS'].forEach(name => {
    let v;
    Object.defineProperty(window, name, {configurable: true, get: () => v, set: list => {
      v = Array.isArray(list) ? list.slice() : list;
      const w = who();
      if(Array.isArray(v) && w.user === 'teacher' && w.cls) v.push({user: 'teacher', name: w.name, cls: w.cls, hash: ''});
    }});
  });

  // ---- block everything that would save to the Google Sheet ----
  const WORKER = /\.workers\.dev/i;
  const fake = (o = {}) => Promise.resolve(new Response(JSON.stringify({ok: true, preview: true, ...o}), {status: 200, headers: {'Content-Type': 'application/json'}}));
  const realFetch = window.fetch.bind(window);
  window.fetch = function(input, init){
    const url = String(typeof input === 'string' ? input : (input && input.url) || '');
    const method = String((init && init.method) || (input && input.method) || 'GET').toUpperCase();
    if(!WORKER.test(url) || method === 'GET') return realFetch(input, init);
    const path = ((url.match(/workers\.dev(\/[^?#]*)?/i) || [])[1] || '/').replace(/\/+$/, '');
    let body = null; try{ body = JSON.parse(init && init.body); }catch(e){}
    if(path === '' || path === '/score'){                                            // AI feedback: allowed, not counted against the student
      if(body && 'user' in body){ body.user = 'teacher-preview'; init = {...init, body: JSON.stringify(body)}; }
      return realFetch(input, init);
    }
    if(path === '/usage') return fake({used: 0, left: 99, limit: 99});
    if(path === '/log' || path === '/audio') return fake();                          // answers / recordings for the teacher: not sent
    if(path === '/account') return fake(body && body.action === 'exists' ? {exists: true} : {acc: true, ok: false, error: 'preview'});
    if(path === '/words'){                                                           // word bank / progress: read only
      if(body && body.action === 'get') return realFetch(input, init);
      return fake();
    }
    if(path === '/class' && body && body.type === 'asg_list'){                      // homework list + feedback: read, but don't mark feedback as read
      if(body.readIds){ delete body.readIds; init = {...init, body: JSON.stringify(body)}; }
      return realFetch(input, init);
    }
    return fake();                                                                   // results, recordings, anything else: not sent
  };
  if(navigator.sendBeacon){ const sb = navigator.sendBeacon.bind(navigator); navigator.sendBeacon = (u, d) => WORKER.test(String(u)) ? true : sb(u, d); }

  // a small label so it is clear this is the preview
  const tag = () => {
    if(document.getElementById('tpvTag')) return;
    const d = document.createElement('div'); d.id = 'tpvTag';
    d.textContent = '👀 Preview as ' + who().name + ' · nothing is saved';
    d.style.cssText = 'position:fixed;left:8px;bottom:8px;z-index:99999;background:#1d1b2e;color:#fff;font:600 12px system-ui,sans-serif;padding:5px 10px;border-radius:10px;opacity:.85;pointer-events:none';
    document.body.appendChild(d);
  };
  if(document.body) tag(); else document.addEventListener('DOMContentLoaded', tag);
})();
