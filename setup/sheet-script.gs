// Roll & Speak – saves student work into this Google Sheet (one tab per topic).
// Paste this into the sheet: Extensions → Apps Script. See README.md, "Saving student work".

const SECRET = 'CHANGE-ME-to-your-password'; // ← keep YOUR password here (the same one as SHEET_SECRET in Cloudflare)
const TEACHER_PASSWORD = 'CHANGE-ME-teacher'; // ← the password YOU type on the teacher page (assignments + reports). Keep it secret.

const HEADERS = ['Date & time', 'Name', 'Class', 'Question group', 'Question', 'Times listened', 'Used hint',
  'Thinking time (s)', 'Speaking time (s)', 'Time limit (s)', 'Words', 'Student answer', 'Upgraded answer', 'ID'];
const COL_ANSWER = 12, COL_UPGRADED = 13, COL_ID = 14;

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return out({ ok: false, error: 'bad data' }); }
  // which sheet answered (helps the teacher find a wrong SHEET_URL); never says anything about the password itself
  const sheetName = (() => { try { return SpreadsheetApp.getActiveSpreadsheet().getName(); } catch (err) { return '?'; } })();
  if (/^CHANGE-ME/.test(SECRET)) return out({ ok: false, error: 'wrong secret', why: 'line 4 (SECRET) in Apps Script still says CHANGE-ME', sheet: sheetName, version: 7 });
  if (!d || String(d.secret || '').trim() !== SECRET.trim()) return out({ ok: false, error: 'wrong secret', why: 'SECRET (line 4) is not the same as SHEET_SECRET in Cloudflare', sheet: sheetName, version: 7 });
  if (d.type === 'gemini') return gemini(d);
  if (d.type === 'acc_get' || d.type === 'acc_set') return accounts(d);
  if (/^(asg_|res_|voice_)/.test(d.type || '')) return classroom(d);

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    if (d.type === 'words_get' || d.type === 'words_put') return words(ss, d);
    const tabName = safe(d.topic || 'Other').replace(/[\[\]\*\?\/\\:]/g, ' ').slice(0, 90) || 'Other';
    let sh = ss.getSheetByName(tabName);
    if (!sh) {
      sh = ss.insertSheet(tabName);
      sh.appendRow(HEADERS);
      sh.setFrozenRows(1);
      sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#ffe08a');
      sh.setColumnWidth(5, 320); sh.setColumnWidth(COL_ANSWER, 360); sh.setColumnWidth(COL_UPGRADED, 360);
    }

    if (d.type === 'upgrade') {
      // Find this attempt (search the newest rows first) and add the upgraded answer.
      const last = sh.getLastRow();
      const from = Math.max(2, last - 499);
      if (last >= 2) {
        const ids = sh.getRange(from, COL_ID, last - from + 1, 1).getValues();
        for (let i = ids.length - 1; i >= 0; i--) {
          if (ids[i][0] === d.id) {
            const r = from + i;
            if (d.answer) sh.getRange(r, COL_ANSWER).setValue(safe(d.answer));
            sh.getRange(r, COL_UPGRADED).setValue(safe(d.upgraded));
            return out({ ok: true });
          }
        }
      }
      return out({ ok: false, error: 'attempt not found' });
    }

    sh.appendRow([new Date(), safe(d.name), txt(d.cls), safe(d.group), safe(d.question),
      +d.listens || 0, safe(d.hint), +d.thinkSecs || 0, +d.speakSecs || 0, +d.limitSecs || 0,
      +d.words || 0, safe(d.answer), '', safe(d.id)]);
    return out({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

// "My words" banks: one row per student (name + class) in the tab "Word banks".
// The words are stored as text in the Data columns (split into pieces because a cell holds max 50,000 characters).
const WB_TAB = 'Word banks', WB_HEAD = ['Student key', 'Name', 'Class', 'Words', 'Last updated'], WB_PIECE = 45000, WB_PIECES = 9;
function words(ss, d) {
  let sh = ss.getSheetByName(WB_TAB);
  if (!sh) {
    sh = ss.insertSheet(WB_TAB);
    const head = WB_HEAD.concat(Array.from({ length: WB_PIECES }, (_, i) => 'Data ' + (i + 1) + ' (do not edit)'));
    sh.appendRow(head); sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, head.length).setFontWeight('bold').setBackground('#ffe08a');
  }
  const key = String(d.key || '').toLowerCase();
  if (!key) return out({ ok: false, error: 'no student' });
  const last = sh.getLastRow();
  let row = -1;
  if (last >= 2) {
    const keys = sh.getRange(2, 1, last - 1, 1).getValues();
    for (let i = 0; i < keys.length; i++) if (String(keys[i][0]).toLowerCase() === key) { row = i + 2; break; }
  }
  if (d.type === 'words_get') {
    if (row < 0) return out({ ok: true, data: '' });
    const parts = sh.getRange(row, WB_HEAD.length + 1, 1, WB_PIECES).getValues()[0];
    return out({ ok: true, data: parts.join('') });
  }
  const data = String(d.data || '');
  if (data.length > WB_PIECE * WB_PIECES) return out({ ok: false, error: 'word bank too big' });
  const parts = Array.from({ length: WB_PIECES }, (_, i) => data.slice(i * WB_PIECE, (i + 1) * WB_PIECE));
  const values = [["'" + key, txt(d.name), txt(d.cls), +d.count || 0, new Date()].concat(parts.map(p => p ? "'" + p : ''))];
  if (row < 0) row = sh.getLastRow() + 1;
  sh.getRange(row, 1, 1, values[0].length).setValues(values);
  return out({ ok: true });
}

// AI relay: Google sometimes refuses Gemini requests that come from Cloudflare ("User location is not supported").
// The Worker then sends the request here, and this script (running on Google's servers) passes it to Gemini.
function gemini(d) {
  const url = String(d.url || '');
  if (!/^https:\/\/generativelanguage\.googleapis\.com\//.test(url)) return out({ ok: false, error: 'bad url' });
  const r = UrlFetchApp.fetch(url, {
    method: 'post', contentType: 'application/json', muteHttpExceptions: true,
    headers: { 'x-goog-api-key': String(d.key || '') }, payload: String(d.body || ''),
  });
  return out({ ok: true, status: r.getResponseCode(), text: r.getContentText() });
}

// ================= Assignments & results (teacher page + students) =================
// Tabs: "Assignments" (one row per assignment) and "Results" (one row per student result).
const ASG_HEAD = ['ID', 'Title', 'Class', 'Items (do not edit)', 'Start', 'Deadline', 'Note', 'Created'];
const RES_HEAD = ['Date & time', 'Name', 'Class', 'Exercise ID', 'Exercise', 'Score', 'Out of', 'Answers (for the teacher page)', 'Saved answers (student page)'];
function tab(ss, name, head) {
  let sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); sh.appendRow(head); sh.setFrozenRows(1); sh.getRange(1, 1, 1, head.length).setFontWeight('bold').setBackground('#ffe08a'); }
  else if (sh.getLastColumn() < head.length) sh.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold').setBackground('#ffe08a');   // older tab: add new headings
  return sh;
}
function rows(sh) { const n = sh.getLastRow(); return n < 2 ? [] : sh.getRange(2, 1, n - 1, sh.getLastColumn()).getValues(); }
const iso = v => v instanceof Date ? v.toISOString() : String(v || '');
const normCls = c => String(c == null ? '' : c).trim().toLowerCase().replace(/^0+(?=\d)/, '');
const key = (n, c) => String(n || '').trim().toLowerCase().replace(/\s+/g, ' ') + '|' + normCls(c);
// Write as plain text, so Google Sheets doesn't turn "082026" into 82026 or "04.12.2026" into a date.
const txt = v => "'" + String(v == null ? '' : v);
function readAsg(ss) {
  return rows(tab(ss, 'Assignments', ASG_HEAD)).filter(r => r[0]).map(r => ({
    id: String(r[0]), title: r[1] instanceof Date ? Utilities.formatDate(r[1], Session.getScriptTimeZone(), 'dd.MM.yyyy') : String(r[1]),
    cls: typeof r[2] === 'number' ? String(r[2]).padStart(6, '0') : String(r[2]), items: (() => { try { return JSON.parse(r[3]); } catch (e) { return []; } })(),
    start: iso(r[4]), due: iso(r[5]), note: String(r[6] || ''), created: iso(r[7]) }));
}
// Teacher feedback (version 12), tab "Feedback". Kind: student = to one student; class = to the whole class; plan = the teacher's own notes for the next lesson (students never see these).
const FB_HEAD = ['ID', 'Date & time', 'Class', 'Student', 'About', 'Level', 'Well done', 'To improve', 'Kind', 'Read by student', 'Areas to work on'];
const unq = v => String(v == null ? '' : v).replace(/^'/, '');
function readFb(ss) {
  return rows(tab(ss, 'Feedback', FB_HEAD)).filter(r => r[0]).map(r => ({ id: unq(r[0]), t: iso(r[1]), cls: unq(r[2]), name: unq(r[3]), about: unq(r[4]), level: unq(r[5]),
    good: unq(r[6]), improve: unq(r[7]), kind: unq(r[8]) || 'student', read: iso(r[9]), areas: unq(r[10]) ? unq(r[10]).split(', ') : [] }));
}
function classroom(d) {
  const teacher = ['asg_save', 'asg_delete', 'asg_report', 'asg_all', 'voice_get'].includes(d.type);
  if (teacher && (/^CHANGE-ME/.test(TEACHER_PASSWORD) || String(d.tpass || '') !== TEACHER_PASSWORD))
    return out({ ok: false, error: /^CHANGE-ME/.test(TEACHER_PASSWORD) ? 'Set TEACHER_PASSWORD in Apps Script first' : 'wrong teacher password' });
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    if (d.type === 'asg_all') return out({ ok: true, assignments: readAsg(ss) });
    if (d.type === 'asg_save' && d.aifb) {   // teacher: keep the AI feedback of one recording (so each recording is analysed only once)
      const sh = tab(ss, 'Recordings', VOICE_HEAD), list = rows(sh), i = list.findIndex(r => unq(r[7]) === String(d.id));
      if (i < 0) return out({ ok: false, error: 'recording not found' });
      sh.getRange(i + 2, 10).setValue(txt(JSON.stringify(d.aifb).slice(0, 45000)));
      return out({ ok: true, id: String(d.id), version: 13 });
    }
    if (d.type === 'asg_save' && d.fb) {   // teacher: add or change one feedback
      const f = d.fb, sh = tab(ss, 'Feedback', FB_HEAD), id = f.id || ('F' + Date.now().toString(36));
      const list = rows(sh), i = list.findIndex(r => unq(r[0]) === id);
      const row = [txt(id), i >= 0 ? list[i][1] : new Date(), txt(f.cls), txt(f.name), txt(f.about), txt(f.level), txt(String(f.good || '').slice(0, 3000)), txt(String(f.improve || '').slice(0, 3000)), txt(f.kind || 'student'), i >= 0 ? list[i][9] : '', txt((Array.isArray(f.areas) ? f.areas : []).join(', '))];
      if (i >= 0) sh.getRange(i + 2, 1, 1, row.length).setValues([row]); else sh.appendRow(row);
      return out({ ok: true, id, version: 12 });
    }
    if (d.type === 'asg_delete' && d.fb) {
      const sh = tab(ss, 'Feedback', FB_HEAD), i = rows(sh).findIndex(r => unq(r[0]) === String(d.id));
      if (i >= 0) sh.deleteRow(i + 2);
      return out({ ok: true });
    }
    if (d.type === 'asg_list' && d.feedback) {   // student: feedback for me + messages to my class (and mark the ones I have opened as read)
      const me = key(d.name, d.cls), cls = normCls(d.cls), sh = tab(ss, 'Feedback', FB_HEAD);
      const read = new Set(Array.isArray(d.readIds) ? d.readIds.map(String) : []);
      if (read.size) rows(sh).forEach((r, k) => { if (read.has(unq(r[0])) && key(unq(r[3]), unq(r[2])) === me && !r[9]) sh.getRange(k + 2, 10).setValue(new Date()); });
      const feedback = readFb(ss).filter(f => normCls(f.cls) === cls && f.kind !== 'plan' && (f.kind === 'class' || key(f.name, f.cls) === me));
      return out({ ok: true, version: 12, assignments: [], results: [], feedback });
    }
    if (d.type === 'asg_save') {
      const a = d.assignment || {}, sh = tab(ss, 'Assignments', ASG_HEAD);
      const id = a.id || ('A' + Date.now().toString(36));
      const row = [id, txt(a.title), txt(a.cls), txt(JSON.stringify(a.items || [])), a.start ? new Date(a.start) : new Date(), a.due ? new Date(a.due) : '', txt(a.note), new Date()];
      const list = rows(sh); const i = list.findIndex(r => String(r[0]) === id);
      if (i >= 0) { row[7] = list[i][7]; sh.getRange(i + 2, 1, 1, row.length).setValues([row]); } else sh.appendRow(row);
      return out({ ok: true, id });
    }
    if (d.type === 'asg_delete') {
      const sh = tab(ss, 'Assignments', ASG_HEAD), list = rows(sh), i = list.findIndex(r => String(r[0]) === String(d.id));
      if (i >= 0) sh.deleteRow(i + 2);
      return out({ ok: true });
    }
    if (d.type === 'asg_list' && d.mine) {   // student (version 11): the newest saved work for every exercise, so answers come back after logging out / on another device
      const me = key(d.name, d.cls), m = {};
      rows(tab(ss, 'Results', RES_HEAD)).forEach(r => { if (key(r[1], r[2]) !== me) return; const it = String(r[3]).replace(/^'/, '');
        if (!m[it] || r[0] >= m[it][0]) m[it] = r; });
      const mine = Object.keys(m).map(it => { const r = m[it]; let state = null; try { state = r[8] ? JSON.parse(String(r[8]).replace(/^'/, '')) : null; } catch (e) { }
        return { t: iso(r[0]), item: it, score: +r[5], total: +r[6], state }; });
      return out({ ok: true, version: 11, assignments: [], results: [], mine });
    }
    if (d.type === 'asg_list') {   // student: current assignments of the class + this student's results
      const now = Date.now(), cls = normCls(d.cls);
      const list = readAsg(ss).filter(a => normCls(a.cls) === cls && new Date(a.start).getTime() <= now);
      const ids = new Set(list.flatMap(a => a.items)), me = key(d.name, d.cls);
      const res = rows(tab(ss, 'Results', RES_HEAD)).filter(r => key(r[1], r[2]) === me && ids.has(String(r[3])))
        .map(r => ({ t: iso(r[0]), item: String(r[3]), score: +r[5], total: +r[6] }));
      return out({ ok: true, assignments: list, results: res, now: new Date().toISOString() });
    }
    if (d.type === 'res_add') {
      const ans = Array.isArray(d.answers) ? JSON.stringify(d.answers).slice(0, 45000) : '';
      const state = d.state != null ? JSON.stringify(d.state).slice(0, 45000) : '';
      tab(ss, 'Results', RES_HEAD).appendRow([new Date(), txt(d.name), txt(d.cls), txt(d.item), txt(d.label), +d.score || 0, +d.total || 0, ans ? txt(ans) : '', state ? txt(state) : '']);
      return out({ ok: true });
    }
    if (d.type === 'voice_add') {   // student: one recording → a file in the teacher's Google Drive + a row in "Recordings"
      const bytes = Utilities.base64Decode(String(d.data || ''));
      if (!bytes.length || bytes.length > 3000000) return out({ ok: false, error: 'recording too big or empty' });
      const mime = /^audio\/[a-z0-9.+-]+$/i.test(d.mime || '') ? d.mime : 'audio/webm';
      const ext = /mp4|m4a|aac/.test(mime) ? 'm4a' : /ogg/.test(mime) ? 'ogg' : /mpeg|mp3/.test(mime) ? 'mp3' : 'webm';
      const who = String(d.name || '').trim().replace(/\s+/g, ' ').slice(0, 60) || 'Unknown';
      const stamp = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd HH.mm.ss');
      const file = studentFolder(who + ' (' + normCls(d.cls) + ')').createFile(Utilities.newBlob(bytes, mime, `${stamp} ${String(d.item).replace(':', ' ')} q${String(d.q).slice(0, 30)}.${ext}`));
      tab(ss, 'Recordings', VOICE_HEAD).appendRow([new Date(), txt(who), txt(d.cls), txt(d.item), txt(d.q), txt(String(d.text || '').slice(0, 400)), txt(String(d.heard || '').slice(0, 2000)), txt(file.getId()), file.getUrl()]);
      return out({ ok: true });
    }
    if (d.type === 'voice_get') {   // teacher: play one recording
      const b = DriveApp.getFileById(String(d.id)).getBlob();
      return out({ ok: true, mime: b.getContentType() || 'audio/webm', data: Utilities.base64Encode(b.getBytes()) });
    }
    if (d.type === 'asg_report' && /^ALL:/.test(String(d.id))) {   // teacher page "Student results": ALL work of one class (version 10)
      const cls = normCls(String(d.id).slice(4));
      const res = rows(tab(ss, 'Results', RES_HEAD)).filter(r => normCls(r[2]) === cls)
        .map(r => ({ t: iso(r[0]), name: String(r[1]), item: String(r[3]), label: String(r[4]), score: +r[5], total: +r[6], answers: (() => { try { return r[7] ? JSON.parse(String(r[7]).replace(/^'/, '')) : null; } catch (e) { return null; } })(),
          state: (() => { try { return r[8] ? JSON.parse(String(r[8]).replace(/^'/, '')) : null; } catch (e) { return null; } })() }));
      const latest = {};   // the newest recording for each student + exercise + question
      rows(tab(ss, 'Recordings', VOICE_HEAD)).filter(r => normCls(r[2]) === cls).forEach(r => {
        const k = key(r[1], r[2]) + '|' + r[3] + '|' + r[4]; if (!latest[k] || r[0] > latest[k][0]) latest[k] = r; });
      const voices = Object.values(latest).map(r => ({ t: iso(r[0]), name: String(r[1]), item: String(r[3]), q: String(r[4]), text: String(r[5]), heard: String(r[6]), id: String(r[7]), ai: (() => { try { return r[9] ? JSON.parse(unq(r[9])) : null; } catch (e) { return null; } })() }));
      const feedback = readFb(ss).filter(f => normCls(f.cls) === cls);
      return out({ ok: true, version: 13, assignment: { id: d.id, title: 'All work', cls, items: [] }, results: res, students: [], voices, feedback });
    }
    if (d.type === 'asg_report') {   // teacher: everything needed for one assignment's report
      const a = readAsg(ss).find(x => x.id === String(d.id)); if (!a) return out({ ok: false, error: 'not found' });
      const items = new Set(a.items), cls = normCls(a.cls);
      const res = rows(tab(ss, 'Results', RES_HEAD)).filter(r => items.has(String(r[3])) && normCls(r[2]) === cls)
        .map(r => ({ t: iso(r[0]), name: String(r[1]), item: String(r[3]), score: +r[5], total: +r[6], answers: (() => { try { return r[7] ? JSON.parse(String(r[7]).replace(/^'/, '')) : null; } catch (e) { return null; } })() }));
      // known students of this class (from word banks and all results), so students who did nothing also appear
      const names = {};
      const wb = ss.getSheetByName(WB_TAB); if (wb) rows(wb).forEach(r => { if (normCls(r[2]) === cls) names[key(r[1], r[2])] = String(r[1]); });
      rows(tab(ss, 'Results', RES_HEAD)).forEach(r => { if (normCls(r[2]) === cls) names[key(r[1], r[2])] = String(r[1]); });
      const latest = {};   // the newest recording for each student + exercise + question
      rows(tab(ss, 'Recordings', VOICE_HEAD)).filter(r => items.has(String(r[3])) && normCls(r[2]) === cls).forEach(r => {
        const k = key(r[1], r[2]) + '|' + r[3] + '|' + r[4]; if (!latest[k] || r[0] > latest[k][0]) latest[k] = r; });
      const voices = Object.values(latest).map(r => ({ t: iso(r[0]), name: String(r[1]), item: String(r[3]), q: String(r[4]), text: String(r[5]), heard: String(r[6]), id: String(r[7]), ai: (() => { try { return r[9] ? JSON.parse(unq(r[9])) : null; } catch (e) { return null; } })() }));
      return out({ ok: true, version: 8, assignment: a, results: res, students: Object.values(names), voices });
    }
    return out({ ok: false, error: 'unknown type' });
  } finally { lock.releaseLock(); }
}

// Recordings are saved in YOUR Google Drive: folder "IELTS L19-L20 – Student recordings", one folder per student. They are private.
const VOICE_HEAD = ['Date & time', 'Name', 'Class', 'Exercise ID', 'Question', 'Question / text', 'Computer heard', 'File ID (do not edit)', 'Link', 'AI feedback (teacher page)'];
function studentFolder(name) {
  const it = DriveApp.getFoldersByName('IELTS L19-L20 – Student recordings');
  const root = it.hasNext() ? it.next() : DriveApp.createFolder('IELTS L19-L20 – Student recordings');
  const sub = root.getFoldersByName(name);
  return sub.hasNext() ? sub.next() : root.createFolder(name);
}
// Run this once in Apps Script (choose "authorizeDrive" at the top, then ▶ Run) so the script may save recordings in your Drive.
function authorizeDrive() { DriveApp.getRootFolder(); }

// Open the Web app link in a browser to check which version is running.
function doGet() {
  const ready = !/^CHANGE-ME/.test(SECRET);
  const tReady = !/^CHANGE-ME/.test(TEACHER_PASSWORD);
  return ContentService.createTextOutput('Roll & Speak sheet script is running (version 13 – word banks + AI relay + assignments + answers + voice recordings + student passwords + all-work report + saved answers + teacher feedback + AI feedback on recordings). Password set: ' + (ready ? 'YES' : 'NO - change the SECRET line') + '. Teacher password set: ' + (tReady ? 'YES' : 'NO - change the TEACHER_PASSWORD line'));
}

// Stops text that starts with = + - @ from being treated as a formula.
function safe(v) {
  const s = String(v == null ? '' : v);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}
// Student passwords (version 9): one row per student who changed the starting password (tab "Accounts").
// Only a fingerprint of the password is kept. To reset a student to the starting password, delete their row.
const ACC_HEAD = ['Username', 'Full name', 'Class', 'Password fingerprint (do not edit)', 'Changed on'];
function accounts(d) {
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const sh = tab(SpreadsheetApp.getActiveSpreadsheet(), 'Accounts', ACC_HEAD);
    const user = String(d.user || '').trim().toLowerCase();
    if (!user) return out({ ok: false, error: 'no user' });
    const list = rows(sh), i = list.findIndex(r => String(r[0]).replace(/^'/, '').toLowerCase() === user);
    if (d.type === 'acc_get') return out({ ok: true, hash: i >= 0 ? String(list[i][3]).replace(/^'/, '') : '' });
    if (!/^[0-9a-f]{64}$/.test(String(d.hash || ''))) return out({ ok: false, error: 'bad password' });
    const row = [txt(user), txt(d.name), txt(d.cls), txt(d.hash), new Date()];
    if (i >= 0) sh.getRange(i + 2, 1, 1, row.length).setValues([row]); else sh.appendRow(row);
    return out({ ok: true });
  } finally { lock.releaseLock(); }
}

function out(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
