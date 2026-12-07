# IELTS L19 · L20

Class website for students and the teacher.

- Student page: `index.html`. Students choose their class, enter the class password, pick their name, then see homework, Pronunciation and Speaking (vocabulary by topic, Part 1, Part 2).
- Teacher page: `teacher.html`. Saving uses a GitHub fine-grained access token with Contents read/write on this repository.

Data lives in `data/`. `L19.json` and `L20.json` hold each class list, homework and ticks.

Pronunciation (`pronunciation.html`, `pron-data.js`) and Speaking (`speaking.html` with `speaking-*.js` and `audio/speaking/`) are copied from the ieltsmsdung082026 site and use the same look. They open after a student logs in on `index.html`.

## Student accounts and the Google Sheet

- `accounts.js` lists every student (username, name, class, password fingerprint). The starting passwords are in the teacher's private list, not in this repository.
- `setup/worker.js` is the Cloudflare Worker **ielts-l19-l20** (log-ins, password changes, AI feedback, saving work). It reads `accounts.js` from this site.
- `setup/sheet-script.gs` goes into the new Google Sheet (Extensions → Apps Script). It keeps changed passwords, student work and recordings for L19 and L20 only.
- Until the Worker is set up, students can still log in with their starting password.
