"""Record everything the Speaking and Pronunciation pages read aloud with natural (neural) voices.

Usage:  pip install edge-tts
        python tools/make-say-audio.py      (needs node too)
Texts come from tools/say-texts.mjs. Writes audio/say/<name>.mp3, audio/say/texts.json (what each clip says, so only new
texts are recorded) and say-list.js (the names, read by say.js). Runs on GitHub by itself (.github/workflows/say-audio.yml).
"""
import asyncio, json, pathlib, subprocess
import edge_tts

VOICES = {"gb": "en-GB-RyanNeural", "us": "en-US-AriaNeural"}   # Speaking (same as the sample answers) / Pronunciation
# How to spell a text for the voice when the normal spelling is read in the wrong way (one word alone has no context)
SPOKEN = {"live": "liv", "lead": "leed", "use": "yooz"}
spoken = lambda t: SPOKEN.get(t, t).replace("(Why/Why not?)", "Why, or why not?")
ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "audio" / "say"
NAMES = "const fs=require('fs');globalThis.window=globalThis;eval(fs.readFileSync('say.js','utf8'));" \
        "const t=JSON.parse(fs.readFileSync(0,'utf8'));console.log(JSON.stringify(Object.keys(t).map(x=>[window.SAY.name(x),x,t[x]])))"

async def record(gate, name, text, voice):
    async with gate:
        for attempt in range(6):
            try:
                await edge_tts.Communicate(text, VOICES[voice], rate="-8%").save(str(OUT / (name + ".mp3"))); return
            except Exception as e:
                print("retry", name, e); await asyncio.sleep(5 * (attempt + 1))
        raise SystemExit("could not record " + name + ": " + text)

async def main():
    OUT.mkdir(parents=True, exist_ok=True)
    texts = subprocess.run(["node", "tools/say-texts.mjs"], cwd=ROOT, check=True, capture_output=True).stdout
    rows = json.loads(subprocess.run(["node", "-e", NAMES], cwd=ROOT, check=True, capture_output=True, input=texts).stdout)
    want = {n: [v, spoken(t)] for n, t, v in rows}
    assert len(want) == len(rows), "two texts got the same file name"
    log = OUT / "texts.json"
    have = json.loads(log.read_text(encoding="utf-8")) if log.exists() else {}
    ok = lambda n: (OUT / (n + ".mp3")).exists() and (OUT / (n + ".mp3")).stat().st_size > 1000
    todo = [n for n in want if have.get(n) != want[n] or not ok(n)]
    gate = asyncio.Semaphore(6)
    await asyncio.gather(*(record(gate, n, want[n][1], want[n][0]) for n in todo))
    bad = [n for n in want if not ok(n)]
    if bad: raise SystemExit(f"{len(bad)} recordings are missing or empty: {bad[:5]}")
    for f in OUT.glob("*.mp3"):
        if f.stem not in want: f.unlink()
    log.write_text(json.dumps(want, ensure_ascii=False, indent=0), encoding="utf-8")
    (ROOT / "say-list.js").write_text("// Made by tools/make-say-audio.py - don't edit by hand.\nwindow.SAY_LIST = \"" + " ".join(sorted(want)) + "\";\n", encoding="utf-8")
    print(len(todo), "recorded,", len(want), "clips in total")

asyncio.run(main())
