# IELTS L19 · L20

Class website for students and the teacher.

- Student page: `index.html`. Students choose their class, enter the class password, pick their name, then see homework, Pronunciation and Speaking (vocabulary by topic, Part 1, Part 2).
- Teacher page: `teacher.html`. Saving uses a GitHub fine-grained access token with Contents read/write on this repository.

Data lives in `data/`. `L19.json` and `L20.json` are encrypted with each class password (AES-GCM, PBKDF2), so student names are not readable in this repository. `lib.json` is the shared Pronunciation and Speaking content.
