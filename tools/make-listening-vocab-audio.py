"""Record the Listening vocabulary (each word and its example sentence) with a natural (neural) voice.

Usage:  pip install edge-tts
        python tools/make-listening-vocab-audio.py
Reads listening-vocab.js, writes audio/lvocab/<word>.mp3 and <word>-x.mp3 (example), and texts.json (what each clip says,
so only new or changed texts are recorded again). Runs on GitHub by itself (.github/workflows/listening-vocab-audio.yml).
"""
import asyncio, json, pathlib, re
import edge_tts

VOICE = "en-GB-RyanNeural"   # British male neural voice (same as Speaking and the vocabulary lessons)
ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "audio" / "lvocab"
slug = lambda w: re.sub(r"[^a-z0-9]+", "-", w.lower()).strip("-")   # the same as slug() in listen-vocab.js

async def record(gate, name, text):
    async with gate:
        for attempt in range(5):
            try:
                await edge_tts.Communicate(text, VOICE, rate="-5%").save(str(OUT / name)); return
            except Exception as e:
                print("retry", name, e); await asyncio.sleep(5 * (attempt + 1))
        raise SystemExit("could not record " + name)

async def main():
    OUT.mkdir(parents=True, exist_ok=True)
    src = (ROOT / "listening-vocab.js").read_text(encoding="utf-8")
    words = json.loads(src[src.index("{"):src.rindex("}") + 1])["words"]
    want = {}
    for w, x in words.items():
        want[slug(w) + ".mp3"] = w; want[slug(w) + "-x.mp3"] = x[4].replace('"', "")
    log = OUT / "texts.json"
    have = json.loads(log.read_text(encoding="utf-8")) if log.exists() else {}
    todo = [(n, t) for n, t in want.items() if have.get(n) != t or not (OUT / n).exists()]
    gate = asyncio.Semaphore(4)
    await asyncio.gather(*(record(gate, n, t) for n, t in todo))
    for f in OUT.glob("*.mp3"):
        if f.name not in want: f.unlink()
    log.write_text(json.dumps(want, ensure_ascii=False, indent=0), encoding="utf-8")
    print(len(todo), "recorded,", len(want), "clips in total")

asyncio.run(main())
