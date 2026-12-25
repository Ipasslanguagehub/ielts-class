// IELTS L19 · L20 site – Cloudflare Worker "ielts-l19-l20". Same as the 082026 lessons Worker, but:
//   • student accounts come from THIS site's accounts.js (ielts-class)
//   • it saves to its OWN Google Sheet (set SHEET_URL and SHEET_SECRET below to the new sheet)
// Paste ALL of this into Cloudflare → Workers → ielts-l19-l20 → Edit code → Deploy.
//
// Roll & Speak – AI upgrade service (Cloudflare Worker)
// Keeps your Gemini API key secret. The website sends the question + student answer here,
// this Worker asks Gemini, and sends back the upgraded answer as JSON.
//
// Settings (Cloudflare dashboard → your Worker → Settings → Variables and Secrets):
//   GEMINI_API_KEY  (Secret, required)  – your key from https://aistudio.google.com/apikey
//   ALLOWED_ORIGIN  (Text, optional)    – e.g. https://ipasslanguagehub.github.io  (blocks other websites)
//   MODEL           (Text, optional)    – defaults to gemini-flash-lite-latest (Flash-Lite: the biggest free daily limit, so more students can use the AI)
//   BACKUP_MODEL    (Text, optional)    – models to try when the main one is busy, comma-separated; default gemini-2.5-flash-lite,gemini-flash-latest
//   SHEET_URL       (Secret, optional)  – your Google Apps Script web app link (saves student work to Google Sheets)
//   SHEET_SECRET    (Secret, optional)  – the same password you typed in the Apps Script (SECRET = "...")
//   ACCOUNTS_URL    (Text, optional)    – where accounts.js is; defaults to this lessons website

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    // Accept the address with or without a trailing "/" and in any letter case.
    const allowed = (env.ALLOWED_ORIGIN || "*").trim().replace(/\/+$/, "").toLowerCase() || "*";
    const cors = {
      "Access-Control-Allow-Origin": allowed === "*" ? "*" : (origin.toLowerCase() === allowed ? origin : allowed),
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    if (request.method !== "POST") return json({ error: "Use POST" }, 405, cors);
    if (allowed !== "*" && origin.toLowerCase() !== allowed) return json({ error: "Not allowed", origin, allowed }, 403, cors);
    if (!env.GEMINI_API_KEY) return json({ error: "Missing GEMINI_API_KEY" }, 500, cors);

    let body;
    try { body = JSON.parse(await request.text()); } catch { return json({ error: "Bad JSON" }, 400, cors); }

    // Student work log → Google Sheets (through Apps Script). The sheet link and password stay secret here.
    if (new URL(request.url).pathname === "/log") {
      if (!env.SHEET_URL || !env.SHEET_SECRET) return json({ ok: false, error: "Sheet not connected" }, 200, cors);
      const clip = (v, n) => String(v == null ? "" : v).slice(0, n);
      const row = {
        secret: String(env.SHEET_SECRET).trim(),
        type: body.type === "upgrade" ? "upgrade" : "attempt",
        id: clip(body.id, 40), name: clip(body.name, 60), cls: clip(body.cls, 40),
        topic: clip(body.topic, 60), group: clip(body.group, 80), question: clip(body.question, 400),
        listens: +body.listens || 0,
        hint: body.hint && body.outline ? "Yes + outline" : body.outline ? "Outline" : body.hint ? "Yes" : "No",
        thinkSecs: +body.thinkSecs || 0, speakSecs: +body.speakSecs || 0, limitSecs: +body.limitSecs || 0,
        words: +body.words || 0, answer: clip(body.answer, 3000), upgraded: clip(body.upgraded, 3000),
      };
      try {
        const r = await fetch(env.SHEET_URL, { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify(row) });
        const txt = await r.text();
        let reply; try { reply = JSON.parse(txt); } catch { reply = null; }
        if (reply && typeof reply.ok === "boolean") return json(reply, 200, cors);
        // Not JSON: usually a wrong SHEET_URL, or the Apps Script was not deployed for "Anyone".
        return json({ ok: false, error: "sheet link problem", status: r.status, detail: txt.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").slice(0, 200) }, 200, cors);
      } catch (e) {
        return json({ ok: false, error: e.message }, 200, cors);
      }
    }

    // "My words" bank sync: the same student (name + class) gets the same words on every device.
    if (new URL(request.url).pathname === "/words") {
      if (!env.SHEET_URL || !env.SHEET_SECRET) return json({ ok: false, error: "Sheet not connected" }, 200, cors);
      const name = String(body.name || "").trim().slice(0, 60), cls = String(body.cls || "").trim().slice(0, 40);
      if (!name || !cls) return json({ ok: false, error: "name and class needed" }, 200, cors);
      const put = body.action === "put";
      const data = put ? String(body.data || "") : "";
      if (put && data.length > 400000) return json({ ok: false, error: "word bank too big" }, 200, cors);
      const msg = { secret: String(env.SHEET_SECRET).trim(), type: put ? "words_put" : "words_get",
        key: (name + "|" + cls).toLowerCase(), name, cls, data, count: +body.count || 0 };
      try {
        const r = await fetch(env.SHEET_URL, { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify(msg) });
        const txt = await r.text();
        let reply; try { reply = JSON.parse(txt); } catch { reply = null; }
        if (reply && typeof reply.ok === "boolean") return json(reply, 200, cors);
        return json({ ok: false, error: "sheet link problem", status: r.status }, 200, cors);
      } catch (e) {
        return json({ ok: false, error: e.message }, 200, cors);
      }
    }

    // Assignments & results (lesson site): forward to the Google Sheet script, which checks the teacher password.
    if (new URL(request.url).pathname === "/class") {
      if (!env.SHEET_URL || !env.SHEET_SECRET) return json({ ok: false, error: "Sheet not connected" }, 200, cors);
      const allowed = ["asg_list", "res_add", "asg_all", "asg_save", "asg_delete", "asg_report", "voice_add", "voice_get"];
      if (!allowed.includes(body.type)) return json({ ok: false, error: "bad type" }, 200, cors);
      const msg = { ...body, secret: String(env.SHEET_SECRET).trim() };
      if (JSON.stringify(msg).length > (body.type === "voice_add" ? 3000000 : 200000)) return json({ ok: false, error: "too big" }, 200, cors);
      try {
        const r = await fetch(env.SHEET_URL, { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify(msg) });
        const txt = await r.text();
        let reply; try { reply = JSON.parse(txt); } catch { reply = null; }
        if (reply && typeof reply.ok === "boolean") return json(reply, 200, cors);
        return json({ ok: false, error: "sheet link problem – is the sheet script version 5?", status: r.status }, 200, cors);
      } catch (e) {
        return json({ ok: false, error: e.message }, 200, cors);
      }
    }

    // Recorded answer → the teacher's Google Drive (folder "Roll & Speak recordings"), linked from the answer row.
    if (new URL(request.url).pathname === "/audio") {
      if (!env.SHEET_URL || !env.SHEET_SECRET) return json({ ok: false, error: "Sheet not connected" }, 200, cors);
      const clip = (v, n) => String(v == null ? "" : v).slice(0, n);
      const data = String(body.data || "");
      if (!data || data.length > 4200000 || !/^[A-Za-z0-9+/=]+$/.test(data)) return json({ ok: false, error: "bad recording" }, 200, cors);
      const mime = /^audio\/[a-z0-9.+-]+(;\s*codecs=[a-z0-9.,-]+)?$/i.test(String(body.mime || "")) ? String(body.mime) : "audio/webm";
      const msg = { secret: String(env.SHEET_SECRET).trim(), type: "audio", id: clip(body.id, 40), name: clip(body.name, 60),
        cls: clip(body.cls, 40), topic: clip(body.topic, 60), question: clip(body.question, 400), mime, data };
      return forwardToSheet(env, msg, cors);
    }

    // Teacher page (Roll & Speak): list answers and play recordings. The sheet script checks the teacher password.
    if (new URL(request.url).pathname === "/teacher") {
      if (!env.SHEET_URL || !env.SHEET_SECRET) return json({ ok: false, error: "Sheet not connected" }, 200, cors);
      if (!["rs_list", "rs_audio"].includes(body.type)) return json({ ok: false, error: "bad type" }, 200, cors);
      const msg = { type: body.type, tpass: String(body.tpass || "").slice(0, 200), cls: String(body.cls || "").slice(0, 40),
        days: Math.min(Math.max(parseInt(body.days) || 14, 1), 365), file: String(body.file || "").slice(0, 100),
        secret: String(env.SHEET_SECRET).trim() };
      return forwardToSheet(env, msg, cors);
    }

    // Student accounts: check a log-in, or change a password. Default passwords come from accounts.js on the website;
    // changed ones are kept (as fingerprints only) in the Google Sheet tab "Accounts" and never sent to the browser.
    if (new URL(request.url).pathname === "/account") {
      if (!env.SHEET_URL || !env.SHEET_SECRET) return json({ acc: true, ok: false, error: "Sheet not connected" }, 200, cors);
      const user = String(body.user || "").trim().toLowerCase().slice(0, 60);
      const hex = v => /^[0-9a-f]{64}$/.test(String(v || "")) ? String(v) : "";
      const hash = hex(body.hash), newHash = hex(body.newHash);
      const reset = body.action === "reset";   // teacher page → Student accounts → Reset password (needs the teacher password)
      if (!user || (!hash && !reset)) return json({ acc: true, ok: false, error: "missing" }, 200, cors);
      const sheet = async msg => {
        const r = await fetch(env.SHEET_URL, { method: "POST", headers: { "Content-Type": "text/plain" },
          body: JSON.stringify({ ...msg, secret: String(env.SHEET_SECRET).trim() }) });
        try { return JSON.parse(await r.text()); } catch { return { ok: false, error: "sheet link problem" }; }
      };
      try {
        const list = await defaultAccounts(env);
        const acc = list.find(a => a.user === user);
        if (!acc) return json({ acc: true, ok: false, error: "no such user" }, 200, cors);
        if (reset) {
          // The sheet script checks the teacher password; then the saved password becomes the class password again.
          const chk = await sheet({ type: "asg_all", tpass: String(body.tpass || "").slice(0, 200) });
          if (!chk.ok) return json({ acc: true, reset: true, ok: false, error: chk.error || "sheet problem" }, 200, cors);
          const put = await sheet({ type: "acc_set", user, name: acc.name, cls: acc.cls, hash: acc.hash });
          return json({ acc: true, reset: true, ok: !!put.ok, error: put.ok ? undefined : (put.error || "sheet problem") }, 200, cors);
        }
        const got = await sheet({ type: "acc_get", user });
        if (!got.ok) return json({ acc: true, ok: false, error: got.error || "sheet problem – is the sheet script version 9?" }, 200, cors);
        const current = got.hash || acc.hash;
        if (hash !== current) return json({ acc: true, ok: false, error: "wrong password" }, 200, cors);
        if (body.action === "change") {
          if (!newHash) return json({ acc: true, ok: false, error: "missing" }, 200, cors);
          const put = await sheet({ type: "acc_set", user, name: acc.name, cls: acc.cls, hash: newHash });
          return json({ acc: true, ok: !!put.ok, error: put.ok ? undefined : (put.error || "sheet problem") }, 200, cors);
        }
        return json({ acc: true, ok: true, isDefault: current === acc.hash }, 200, cors);
      } catch (e) {
        return json({ acc: true, ok: false, error: e.message }, 200, cors);
      }
    }

    // Estimated band score from several answers in one topic.
    if (new URL(request.url).pathname === "/score") {
      const items = (Array.isArray(body.answers) ? body.answers : []).slice(0, 8).map((x, i) => {
        const words = String(x.answer || "").trim().split(/\s+/).filter(Boolean).length;
        const secs = Math.max(1, parseInt(x.secs) || 0);
        return `${i + 1}. QUESTION: ${String(x.question || "").slice(0, 600)}\n   ANSWER (${secs}s, ${words} words, about ${Math.round(words / secs * 60)} words per minute): ${String(x.answer || "").slice(0, 1600)}`;
      });
      if (items.length < 3) return json({ error: "Need more answers" }, 400, cors);
      const sp = [1, 2, 3].includes(+body.part) ? `IELTS Speaking Part ${+body.part}` : "IELTS Speaking";
      const scorePrompt = `You are an experienced, fair IELTS Speaking examiner. Estimate band scores for a Vietnamese student from ${items.length} ${sp} answers on the topic "${String(body.topic || "").slice(0, 60)}".
The answers are speech-to-text transcripts: ignore punctuation and capital letters, and remember that filler sounds and short pauses are usually not shown. Use the length, speed (words per minute), development of ideas, linking, repetition and self-correction you can see as evidence for fluency.

Use the official public IELTS Speaking band descriptors (Fluency and Coherence, Lexical Resource, Grammatical Range and Accuracy). Key differences:
FLUENCY AND COHERENCE – 9: fluent, fully developed, coherent; 8: fluent, rare repetition, coherent and relevant development; 7: speaks at length without noticeable effort, some hesitation or self-correction, flexible use of linking words; 6: willing to speak at length, but repetition, hesitation or self-correction sometimes affects coherence, a range of linking words not always used well; 5: keeps going mainly through repetition, self-correction or slow speech, overuses some linking words, more complex ideas cause problems; 4: noticeable pauses, slow speech, simple sentences linked with repetitive connectives, coherence sometimes breaks down; 3: long pauses, rarely more than simple answers.
LEXICAL RESOURCE – 9: fully flexible, precise, idiomatic; 8: wide, flexible, precise, skilful less common and idiomatic items with only occasional collocation slips; 7: flexible across topics, some less common/idiomatic words, awareness of style and collocation with some inappropriate choices, effective paraphrase; 6: enough vocabulary to discuss at length, some inappropriate words but meaning is clear, paraphrase generally works; 5: enough for familiar and unfamiliar topics but limited flexibility, paraphrase not always successful; 4: enough for familiar topics only, frequent wrong word choice; 3: simple vocabulary, mainly personal information.
GRAMMATICAL RANGE AND ACCURACY – 9: precise and accurate; 8: wide range, most sentences error-free; 7: range of complex structures used flexibly, frequent error-free sentences, a few basic errors; 6: mix of simple and complex sentences, limited flexibility, frequent errors in complex structures that rarely stop communication; 5: basic sentences fairly well controlled, complex structures limited and nearly always contain errors; 4: basic sentences, rare subordinate clauses, frequent errors; 3: numerous errors except memorised phrases.
A band is only given if its positive features are fully shown. Judge the student's typical level across all answers. Do not be generous: very short answers cannot show higher bands. Pronunciation cannot be judged from text, so do not score it.

ANSWERS:
${items.join("\n")}

Return ONLY JSON:
{"fc":{"band":whole number 1-9,"why":"1-2 simple sentences with evidence from their answers"},
"lr":{"band":whole number 1-9,"why":"..."},
"gra":{"band":whole number 1-9,"why":"..."},
"strengths":["2 short, specific strengths"],
"next":["3 short, specific things to do to reach the next band, with an example from their answers where possible"],
"comment":"one warm, encouraging sentence"}
Write in simple English (B1 level).`;
      return askGemini(env, scorePrompt, cors);
    }

    // Teacher page: AI feedback on one recorded speaking answer (the AI listens to the recording, so it can also comment on pronunciation).
    if (body.mode === "feedback") {
      const q = String(body.question || "").slice(0, 900), heard = String(body.answer || "").slice(0, 3000);
      const au = typeof body.audio === "string" && body.audio.length < 9000000 && /^[A-Za-z0-9+/=]+$/.test(body.audio) ? body.audio : "";
      const mime = /^audio\/(wav|mp3|mpeg|aac|ogg|flac|webm|mp4)$/i.test(String(body.mime || "")) ? String(body.mime).toLowerCase() : "audio/wav";
      if (!au && !heard) return json({ error: "Missing recording" }, 400, cors);
      const pt = [1, 2, 3].includes(+body.part) ? `IELTS Speaking Part ${+body.part}` : "a speaking task";
      const fbPrompt = `You are an experienced, fair IELTS Speaking teacher helping a teacher give feedback to a Vietnamese high-school student (target band 6-6.5).
The student answered ${pt}${q ? ` – QUESTION/TASK: ${q}` : ""}.
${au ? "Listen to the attached recording carefully." : "Only a speech-to-text transcript is available (pronunciation cannot be judged)."}${heard ? `\nThe browser's speech-to-text heard (may contain recognition mistakes): ${heard}` : ""}
Use the public IELTS Speaking band descriptors. Be specific and quote the student's own words. Do not be generous: short answers cannot show higher bands.
Return ONLY JSON:
{"transcript":"what the student actually said${au ? "" : " (copy the transcript)"}",
"band":"estimated overall band, e.g. 5.5",
"fc":{"band":whole number,"note":"one short sentence with evidence"},
"lr":{"band":whole number,"note":"..."},
"gra":{"band":whole number,"note":"..."},
"pron":{"band":${au ? "whole number" : "null"},"note":"${au ? "specific sounds, word stress or intonation problems with example words" : "cannot be judged from text"}"},
"good":["2-3 specific things the student did well"],
"improve":["2-3 specific, practical things to work on, each with an example from the answer and a better version"],
"errors":[{"said":"exact phrase","better":"corrected phrase"}]}
Give at most 5 errors. Write in simple, clear English (B1 level) because the teacher may copy it to the student.`;
      return askGemini(env, fbPrompt, cors, au ? [{ inline_data: { mime_type: mime, data: au } }] : []);
    }

    // Which version of this file is running (to check that the newest one was pasted and deployed).
    if (body.mode === "version") return json({ version: "2026-12-25 reset-password" }, 200, cors);

    // Teacher page → Test design: a printable test on the words / grammar points the teacher picked.
    if (body.mode === "test") {
      const clip = (v, n) => String(v == null ? "" : v).replace(/\s+/g, " ").trim().slice(0, n);
      const items = (Array.isArray(body.items) ? body.items : []).slice(0, 60).map(x => ({ w: clip(x.w, 80), m: clip(x.m, 200), vi: clip(x.vi, 100), ex: clip(x.ex, 240), src: clip(x.src, 60) })).filter(x => x.w);
      const grammar = (Array.isArray(body.grammar) ? body.grammar : []).slice(0, 12).map(g => ({ name: clip(g.name, 120), note: clip(g.note, 400), src: clip(g.src, 60) })).filter(g => g.name);
      if (!items.length && !grammar.length) return json({ error: "Nothing chosen" }, 400, cors);
      const TYPES = {
        gap: 'kind "box": sentences with one gap "___" each; complete them with words from a box. Put the answers (base form) plus 2 extra words from the list in "box". If an answer needs a different form (e.g. past tense), the "answer" is the exact form and add "Change the form if necessary." to the instructions.',
        mcq: 'kind "mcq": a sentence with one gap "___" (or a short question) and three options A, B, C; exactly one is correct. Wrong options must be believable (similar words, wrong particles/prepositions, wrong word forms, common Vietnamese learners\' mistakes).',
        meaning: 'kind "letters": give an English definition; the student writes the word or phrase. "q" is the definition only; "hint" is the first letter of each word of the answer (e.g. "l… a…" for "look after") ONLY for difficult answers (3 or more words, long or less common words); for easy answers "hint" is "".',
        vi: 'kind "lines": translation of whole sentences from Vietnamese into English. "q" is a natural Vietnamese sentence (8-18 words) whose English translation must use one chosen item; "answer" is a good English translation that uses the item; "item" is the item.',
        error: 'kind "lines": each sentence has ONE mistake with a chosen word or grammar point; the student finds and corrects it. "answer" is "wrong → right".',
        rewrite: 'kind "lines": sentence transformation: "q" is the first sentence plus a new beginning or a KEY word in capitals; the student completes the second sentence so it means the same. "answer" is the full second sentence (or the missing part).',
        para: 'kind "para": ONE IELTS Speaking Part 2 style sample answer (with the cue card in "intro": question + 3-4 bullet points) containing numbered gaps. Write the text in "text" and put every gap as {answer} in curly brackets. Put all answers (shuffled) in "box". Use each chosen item at most once.',
      };
      const types = (Array.isArray(body.types) ? body.types : []).filter(t => TYPES[t]);
      if (!types.length) types.push("gap", "mcq");
      const count = Math.min(Math.max(parseInt(body.count) || items.length + grammar.length * 3 || 10, 4), 50);
      const level = clip(body.level || "Vietnamese high-school students, about B1-B2, IELTS target band 6-6.5", 160);
      const extra = clip(body.note, 400);
      const testPrompt = `You are an experienced English teacher in Vietnam writing a printed classroom test for ${level}.
The test must focus ONLY on the items the teacher chose below. Every chosen vocabulary item must be tested at least once (if there are more items than questions, test as many as possible); grammar points should get several questions each.
${items.length ? `VOCABULARY ITEMS (word | meaning | Vietnamese | example from the lesson | lesson):\n${items.map((x, i) => `${i + 1}. ${x.w} | ${x.m} | ${x.vi} | ${x.ex} | ${x.src}`).join("\n")}` : ""}
${grammar.length ? `GRAMMAR POINTS:\n${grammar.map((g, i) => `${i + 1}. ${g.name}${g.note ? " – " + g.note : ""}${g.src ? " (" + g.src + ")" : ""}`).join("\n")}` : ""}
${extra ? `TEACHER'S NOTE: ${extra}` : ""}
Write about ${count} questions in total, split into parts in this order, one part per type:
${types.map((t, i) => `Part ${i + 1}: ${TYPES[t]}`).join("\n")}
Rules: write NEW sentences (do not copy the lesson examples), natural and about school life, hobbies, family and everyday topics for teenagers. Each question has one clear correct answer. Keep sentences short (8-20 words). Use British English. Do not number the questions yourself.
Return ONLY JSON:
{"title":"short test title in capitals, e.g. VOCABULARY TEST – PHRASAL VERBS",
"parts":[{"type":"one of ${types.join(", ")}","kind":"box|mcq|letters|lines|para","instructions":"clear instructions for students","box":["only for box and para"],"intro":"only for para","text":"only for para",
"questions":[{"q":"the question; a gap is ___","options":["only for mcq: 3 options without letters"],"answer":"for mcq the letter A, B or C; otherwise the correct answer","hint":"only for letters","item":"which chosen item it tests"}]}]}
For a para part, "questions" may be empty (the gaps are in "text").`;
      return askGemini(env, testPrompt, cors);
    }

    const question = String(body.question || "").slice(0, 900);
    const part = [1, 2, 3].includes(+body.part) ? +body.part : 0;
    const answer = String(body.answer || "").slice(0, 3000);
    // Spoken answer (lessons): a WAV recording instead of text. The AI writes what the student said, then upgrades it.
    const audio = typeof body.audio === "string" && body.audio.length < 9000000 && /^[A-Za-z0-9+/=]+$/.test(body.audio) ? body.audio : "";
    const audioMime = /^audio\/(wav|mp3|mpeg|aac|ogg|flac|webm|mp4)$/i.test(String(body.mime || "")) ? String(body.mime).toLowerCase() : "audio/wav";
    const level = String(body.level || "IELTS Speaking, target band 6-6.5 (B2)").slice(0, 120);
    const secs = Math.min(Math.max(parseInt(body.secs) || 60, 15), 300);
    if (!question || (!answer && !audio)) return json({ error: "Missing question or answer" }, 400, cors);

    const partNote = part === 1 ? "\nThis is IELTS Speaking Part 1 (short interview about the student's own life)."
      : part === 2 ? "\nThis is IELTS Speaking Part 2 (long turn). The question is a cue card: the student had 1 minute to prepare and should speak for up to 2 minutes, covering every point on the card."
      : part === 3 ? "\nThis is IELTS Speaking Part 3 (two-way discussion about wider, more abstract ideas)." : "";
    const lengthRule = part === 1 ? "about 35-60 words for B1 and above, 25-40 words for A1-A2"
      : part === 2 ? "about 200-260 words for B1 and above, 120-160 words for A1-A2"
      : secs >= 60 ? "about 70-120 words for B1 and above, 30-50 words for A1-A2" : "about 40-70 words for B1 and above, 30-50 words for A1-A2";
    const structure = part === 1 ? "Use a natural, friendly structure: direct answer, then a reason or a short personal detail. Do not make it sound like an essay."
      : part === 2 ? "Tell it as a story that covers each point on the card in order and ends with the 'explain' point; use past tenses where it fits and a few linking phrases (To begin with, What I remember most is, The reason why...)."
      : "For IELTS-style levels, use a clear structure: direct answer, reason, example, short conclusion.";
    const prompt = `You are a warm, encouraging English speaking teacher for Vietnamese students, level: ${level}.
A student was asked this speaking question and answered out loud in ${secs} seconds.${partNote} The text is a speech-to-text transcript, so ignore missing punctuation and capital letters.

QUESTION: ${question}
STUDENT'S ANSWER: ${audio ? "(in the attached audio recording – first write down exactly what they said, in English, as \"transcript\")" : answer}

Write an upgraded version of THEIR answer: keep their own ideas and facts, fix grammar, add better words, linking words and one extra detail or reason. Keep it at a level just above theirs, natural for speaking aloud. Length: ${lengthRule}. ${structure} Do not invent big new stories.
Return ONLY JSON with this shape:
{${audio ? '"transcript":"exactly what the student said in the recording",\n' : ""}"praise":"one short sentence praising something specific they did well",
"upgraded":"the upgraded answer",
"changes":[{"from":"short phrase they said","to":"better phrase","why":"very simple reason, max 10 words"}],
"words":[{"word":"useful new word or phrase from the upgraded answer","vi":"Vietnamese meaning"}],
"tip":"one short speaking tip for next time"}
Give 2-4 changes and 3-5 words. If the answer is off-topic or nearly empty, still be kind and write a simple model answer using any words they said.`;

    return askGemini(env, prompt, cors, audio ? [{ inline_data: { mime_type: audioMime, data: audio } }] : []);
  },
};

// Google refuses Gemini requests from some Cloudflare data centers ("User location is not supported",
// e.g. Hong Kong). When that happens, send the same request through the teacher's Google Apps Script
// (it runs on Google's own servers, so the location is always accepted). Needs SHEET_URL + SHEET_SECRET
// and the sheet script version 4 or newer.
let viaSheet = false;   // remembered while this Worker instance is running
async function callGemini(env, model, reqBody) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
  if (!viaSheet) {
    const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY }, body: reqBody });
    if (r.status !== 400 || !env.SHEET_URL || !env.SHEET_SECRET) return r;
    const t = await r.text();
    if (!/location is not supported/i.test(t)) return new Response(t, { status: r.status });
    viaSheet = true;
  }
  const relay = await fetch(env.SHEET_URL, {
    method: "POST", headers: { "Content-Type": "text/plain" },
    body: JSON.stringify({ secret: String(env.SHEET_SECRET).trim(), type: "gemini", key: env.GEMINI_API_KEY, url, body: reqBody }),
  });
  const raw = await relay.text();
  let j = null; try { j = JSON.parse(raw); } catch {}
  if (!j || typeof j.status !== "number") {
    viaSheet = false;   // the sheet script is old or not reachable – try directly next time
    const why = j ? (j.why || j.error || "")
      : /<html|<!doctype/i.test(raw) ? "the sheet script sent a web page instead of an answer (it crashed, or it is not allowed to connect to Gemini yet)" : "no answer";
    const fix = j && j.fix ? j.fix : "Open the sheet > Extensions > Apps Script. Paste the newest sheet-script.gs, choose the function authorizeAI, press Run and Allow. Then Deploy > Manage deployments > Edit > Version: New version > Deploy.";
    return new Response(JSON.stringify({ error: "Gemini does not accept requests from Cloudflare's location, and the Google Sheet relay failed: " + why + ". Fix: " + fix, relayStatus: relay.status }), { status: 400 });
  }
  return new Response(j.text || "", { status: j.status });
}

async function askGemini(env, prompt, cors, extraParts = []) {
  // Flash-Lite only (it has by far the biggest free limit), so the whole class shares one big quota.
  // Each call to Google counts as one request (even failed ones): other models are only tried when Google is busy.
  // When the per-MINUTE limit is hit (many students clicking at once), tell the app to wait and try again
  // ("kind":"minute"), instead of saying the daily limit is used up.
  const main = (env.MODEL || "gemini-flash-lite-latest").trim();
  // When Google says the model is overloaded (503 "high demand") or this model's per-minute limit is full, wait a little
  // and try again, then move to other models (each has its own free limit): the stable Flash-Lite, then Flash.
  const backups = (env.BACKUP_MODEL || "gemini-2.5-flash-lite,gemini-flash-latest").split(",").map(x => x.trim()).filter(x => x && x !== main);
  const reqBody = JSON.stringify({
    contents: [{ role: "user", parts: [{ text: prompt }, ...extraParts] }],
    generationConfig: { responseMimeType: "application/json", temperature: 0.7 },
  });
  const plan = [main, main, ...backups.flatMap(b => [b])];
  const busy = l => l.status === 500 || l.status === 503 || l.status === 0 || l.unreadable || (l.status === 429 && !l.perDay);

  let last = { status: 0, detail: "" };
  for (let i = 0; i < plan.length; i++) {
    const model = plan[i];
    if (i > 0) {
      if (!busy(last)) break;   // only try again when Google was busy, a per-minute limit was hit, or the reply could not be read
      if (last.status === 429 && plan[i - 1] === model) continue;   // per-minute limit: go straight to the next model
      await sleep(plan[i - 1] === model ? 2500 : 800);
    }
    let r;
    try {
      r = await callGemini(env, model, reqBody);
    } catch (e) {
      last = { status: 0, detail: `${model}: ${e.message}` };
      continue;
    }
    if (r.ok) {
      const data = await r.json().catch(() => ({}));
      const cand = data.candidates?.[0] || {};
      // the AI's reply (thinking notes left out); sometimes wrapped in ```json fences or with text around it
      const text = (cand.content?.parts || []).filter(p => !p.thought).map(p => p.text || "").join("").trim();
      const tries = [text, text.replace(/^```(?:json)?\s*|\s*```$/g, ""), text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1)];
      let parsed = null;
      for (const t of tries) { try { const v = JSON.parse(t); parsed = Array.isArray(v) ? v[0] : v; if (parsed && typeof parsed === "object") break; parsed = null; } catch {} }
      if (parsed) return json(parsed, 200, cors);
      const why = !text ? `empty reply (finishReason ${cand.finishReason || "none"}${data.promptFeedback?.blockReason ? ", blocked: " + data.promptFeedback.blockReason : ""})`
        : `reply was not complete (finishReason ${cand.finishReason || "?"}): ${text.slice(0, 120)}`;
      last = { status: 200, detail: `${model}: ${why}`, unreadable: true };
      continue;
    }
    const errText = await r.text();
    if (model !== main && (r.status === 400 || r.status === 404)) continue;   // a backup model this key can't use: keep the main model's answer
    last = { status: r.status, detail: `${model}: ${errText.slice(0, 300)}` };
    if (r.status === 401 || r.status === 403) return json({ error: "AI key problem", status: r.status, detail: last.detail }, 502, cors);
    if (r.status === 429) {
      // Google names the limit that was hit, e.g. "...PerDay..." or "...PerMinute...", and often a "retryDelay".
      const perDay = /per\s*day|PerDay|daily/i.test(errText) && !/PerMinute|per\s*minute/i.test(errText);
      const m = errText.match(/"retryDelay"\s*:\s*"(\d+(?:\.\d+)?)s"/);
      last.perDay = perDay; last.retryAfter = Math.min(60, Math.max(10, m ? Math.ceil(+m[1]) : 20)); last.limit = true;
      if (perDay && model === main) last.perDay = false;   // the main model's daily limit is used up: the other models may still have theirs
    }
  }
  if (last.limit) return json({ error: "Too many requests", kind: last.perDay ? "day" : "minute", retryAfter: last.retryAfter || 20, detail: last.detail }, 429, cors);
  if (last.unreadable) return json({ error: "AI reply unreadable", kind: "unreadable", detail: last.detail }, 502, cors);
  if (last.status === 400 || last.status === 404) return json({ error: "AI setup problem", status: last.status, detail: last.detail }, 502, cors);
  return json({ error: "AI busy", status: last.status, detail: last.detail }, 503, cors);
}

function sleep(ms) { return new Promise(res => setTimeout(res, ms)); }

async function forwardToSheet(env, msg, cors) {
  try {
    const r = await fetch(env.SHEET_URL, { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify(msg) });
    const txt = await r.text();
    let reply; try { reply = JSON.parse(txt); } catch { reply = null; }
    if (reply && typeof reply.ok === "boolean") return json(reply, 200, cors);
    return json({ ok: false, error: "sheet link problem – is the sheet script version 9?", status: r.status }, 200, cors);
  } catch (e) {
    return json({ ok: false, error: e.message }, 200, cors);
  }
}

// The student list (with default password fingerprints) is read from the website's accounts.js, kept for 1 minute.
let accCache = null, accTime = 0;
async function defaultAccounts(env) {
  if (accCache && Date.now() - accTime < 60000) return accCache;
  const url = env.ACCOUNTS_URL || "https://ipasslanguagehub.github.io/ielts-class/accounts.js";
  const r = await fetch(url + "?t=" + Date.now(), { cf: { cacheTtl: 0 } });
  if (!r.ok) throw new Error("could not read accounts.js");
  const text = await r.text(), out = [];
  const re = /user:\s*"([^"]+)"[^}]*?name:\s*"([^"]*)"[^}]*?cls:\s*"([^"]*)"[^}]*?hash:\s*"([0-9a-f]{64})"/g;
  for (const m of text.matchAll(re)) out.push({ user: m[1].toLowerCase(), name: m[2], cls: m[3], hash: m[4] });
  accCache = out; accTime = Date.now();
  return out;
}

function json(obj, status, cors) {
  return new Response(JSON.stringify(obj), { status, headers: { ...cors, "Content-Type": "application/json" } });
}
