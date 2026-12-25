/* Shared helpers for the student and teacher pages. */
const CLASSES = ["L19", "L20"];
const $ = s => document.querySelector(s);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const clean = s => String(s || "").normalize("NFC").replace(/\s+/g, " ").trim();
const coll = new Intl.Collator("vi");
const store = {
  get(k) { try { return localStorage.getItem(k) } catch (e) { return null } },
  set(k, v) { try { localStorage.setItem(k, v) } catch (e) { } },
  del(k) { try { localStorage.removeItem(k) } catch (e) { } }
};
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const today = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0") };
// deadline with optional time ("dueTime" HH:MM). Without a time, the end of that day.
const fmtDue = t => t.due ? fmtDate(t.due) + (t.dueTime ? ", " + t.dueTime : "") : "";
const isLate = t => { if (!t.due) return false; const [y, m, d] = t.due.split("-").map(Number); const [h, mi] = (t.dueTime || "23:59").split(":").map(Number); return Date.now() > new Date(y, m - 1, d, h, mi, 59).getTime() };
const fmtDate = s => { if (!s) return ""; const [y, m, d] = s.split("-").map(Number); if (!y) return esc(s); return new Date(y, m - 1, d).toLocaleDateString("vi-VN", { weekday: "short", day: "numeric", month: "numeric" }) };
let toastT; const toast = m => { const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2400) };
const sortStudents = list => [...(list || [])].sort((a, b) => coll.compare(a.first, b.first) || coll.compare(a.given, b.given));
const full = s => clean(s.given + " " + s.first);

// is this homework for this student? (t.only = ids of the chosen students; without it, everyone in the class)
const isFor = (t, id) => !t.only || (!!id && t.only.includes(id));

/* ---- encryption: class data is stored encrypted with the class password ---- */
const b64 = buf => btoa(String.fromCharCode(...new Uint8Array(buf)));
const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
async function keyFor(pw, salt) {
  const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(pw), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "PBKDF2", salt, iterations: 200000, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}
async function decryptData(box, pw) {
  const key = await keyFor(pw, unb64(box.salt));
  const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(box.iv) }, key, unb64(box.ct));
  return JSON.parse(new TextDecoder().decode(plain));
}
async function encryptData(obj, pw) {
  const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await keyFor(pw, salt);
  const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(JSON.stringify(obj)));
  return { v: 1, salt: b64(salt), iv: b64(iv), ct: b64(ct) };
}
function normClass(name, v) {
  v = v || {};
  return {
    name,
    students: Array.isArray(v.students) ? v.students.map(s => ({ id: String(s.id), given: clean(s.given), first: clean(s.first) })) : [],
    tasks: Array.isArray(v.tasks) ? v.tasks.map(t => { const x = { id: String(t.id), title: clean(t.title), due: String(t.due || ""), dueTime: String(t.dueTime || ""), note: clean(t.note), created: String(t.created || "") };
      if (t.link) x.link = String(t.link);   // homework links: one (link) or several from different sections (items)
      if (Array.isArray(t.items) && t.items.length) x.items = t.items.filter(i => i && i.link).map(i => ({ link: String(i.link), label: clean(i.label || i.link) }));
      if (Array.isArray(t.only)) x.only = t.only.map(String);   // homework for chosen students only (their ids); no list = the whole class
      return x }) : [],
    done: v.done && typeof v.done === "object" ? JSON.parse(JSON.stringify(v.done)) : {}
  };
}

/* ---- pronunciation & speaking content ---- */
const KINDS = { pron: "Pronunciation", vocab: "Vocabulary by topic", p1: "Speaking Part 1", p2: "Speaking Part 2" };
const lib = { pron: [], vocab: [], p1: [], p2: [] };
function setLib(v) {
  v = v || {};
  Object.keys(KINDS).forEach(k => lib[k] = Array.isArray(v[k]) ? v[k].map(it => ({ id: String(it.id), title: clean(it.title), lines: Array.isArray(it.lines) ? it.lines.map(clean).filter(Boolean) : [] })) : []);
}
const canSay = typeof speechSynthesis !== "undefined" && typeof SpeechSynthesisUtterance !== "undefined";
function say(t) {
  try {
    speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = "en-GB"; u.rate = .9;
    const v = speechSynthesis.getVoices().find(x => /^en(-|_)GB/i.test(x.lang)) || speechSynthesis.getVoices().find(x => /^en/i.test(x.lang)); if (v) u.voice = v;
    speechSynthesis.speak(u)
  } catch (e) { toast("Audio isn't available on this device") }
}
const sayBtn = t => canSay ? `<button class="say" data-say="${esc(t)}" aria-label="Listen: ${esc(t)}">🔊</button>` : "";
const split = l => { const m = l.split(/\s+[-–—:]\s+/); return [clean(m[0]), clean(m.slice(1).join(" - "))] };
const emptyLib = k => `<p class="status">No ${KINDS[k]} yet. Your teacher will add it soon.</p>`;
const ui = { sub: store.get("sub") || "vocab", timer: null, rerender: () => { } };

function pronHTML() {
  if (!lib.pron.length) return emptyLib("pron");
  return lib.pron.map(it => {
    const tips = it.lines.filter(l => /^tip:/i.test(l)), ws = it.lines.filter(l => !/^tip:/i.test(l));
    return `<div class="lib"><h3>${esc(it.title)}</h3>${tips.map(t => `<p class="note" style="margin:0 0 4px">${esc(t)}</p>`).join("")}
    <div class="chips">${ws.map(l => { const [w, n] = split(l); return `<span class="chip">${esc(w)}${n ? `<small>${esc(n)}</small>` : ""}${sayBtn(w)}</span>` }).join("")}</div></div>`
  }).join("") + (canSay ? `<p class="note">Tap 🔊 to hear a word, then say it yourself.</p>` : "");
}
function timerText() { const t = ui.timer; if (!t) return ""; const left = Math.max(0, Math.ceil((t.end - Date.now()) / 1000)); return (t.phase === "prep" ? "Prep " : "Speak ") + Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0") }
function speakHTML() {
  const sub = `<div class="sub">${["vocab", "p1", "p2"].map(k => `<button data-sub="${k}" class="${ui.sub === k ? "on" : ""}">${k === "vocab" ? "Vocabulary by topic" : k === "p1" ? "Part 1" : "Part 2"}</button>`).join("")}</div>`;
  const k = ui.sub;
  if (!lib[k].length) return sub + emptyLib(k);
  if (k === "vocab") return sub + lib.vocab.map(it => `<div class="lib"><h3>${esc(it.title)}</h3><table class="vt"><tbody>${it.lines.map(l => { const [w, m] = split(l); return `<tr><td>${esc(w)} ${sayBtn(w)}</td><td>${esc(m)}</td></tr>` }).join("")}</tbody></table></div>`).join("");
  if (k === "p1") return sub + `<p class="note">Answer each question in 2 or 3 sentences: answer, reason, example.</p>` + lib.p1.map(it => `<div class="lib"><h3>${esc(it.title)}</h3><ol>${it.lines.map(q => `<li>${esc(q)} ${sayBtn(q)}</li>`).join("")}</ol></div>`).join("");
  return sub + `<p class="note">Take 1 minute to make notes, then speak for up to 2 minutes.</p>` + lib.p2.map(it => {
    const head = it.lines.filter(l => /:$/.test(l)), bul = it.lines.filter(l => !/:$/.test(l));
    return `<div class="cue"><h3>${esc(it.title)}</h3>${head.map(x => `<div class="note">${esc(x)}</div>`).join("")}<ul>${bul.map(b => `<li>${esc(b)}</li>`).join("")}</ul>
    <div class="inline"><button class="pri" data-timer="${esc(it.id)}">${ui.timer?.id === it.id ? "Stop" : "Start 1-minute prep"}</button><span class="timer" id="tm-${esc(it.id)}">${ui.timer?.id === it.id ? timerText() : ""}</span></div></div>`
  }).join("");
}
setInterval(() => {
  const t = ui.timer; if (!t) return;
  if (Date.now() >= t.end) { if (t.phase === "prep") { t.phase = "speak"; t.end = Date.now() + 120000 } else { ui.timer = null; toast("Time's up!"); ui.rerender(); return } }
  const el = document.getElementById("tm-" + t.id); if (el) el.textContent = timerText();
}, 250);
document.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.say !== undefined) { say(b.dataset.say); return }
  if (b.dataset.sub) { ui.sub = b.dataset.sub; store.set("sub", ui.sub); ui.rerender(); return }
  if (b.dataset.timer) { ui.timer = ui.timer?.id === b.dataset.timer ? null : { id: b.dataset.timer, phase: "prep", end: Date.now() + 60000 }; ui.rerender(); return }
});
