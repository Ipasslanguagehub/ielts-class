"""Record everything the Speaking and Pronunciation pages read aloud with natural (neural) voices.

Usage:  pip install edge-tts
        python tools/make-say-audio.py      (needs node too)
Texts come from tools/say-texts.mjs. Writes audio/say/<name>.mp3, audio/say/texts.json (what each clip says, so only new
texts are recorded) and say-list.js (the names, read by say.js). Runs on GitHub by itself (.github/workflows/say-audio.yml).
"""
import asyncio, json, pathlib, subprocess
import edge_tts

VOICES = {"gb": "en-GB-RyanNeural", "us": "en-US-AriaNeural"}   # Speaking (same as the sample answers) / Pronunciation
# How to spell a text for the voice when the normal spelling is read in the wrong way (one word alone has no context).
# "to |live" = the voice reads "to live", only what comes after the | is kept ("live" alone is read as in "live music").
SPOKEN = {"live": "to |live", "lead": "leed", "use": "yooz"}
spoken = lambda t: SPOKEN.get(t, t).replace("(Why/Why not?)", "Why, or why not?")
ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "audio" / "say"
NAMES = "const fs=require('fs');globalThis.window=globalThis;eval(fs.readFileSync('say.js','utf8'));" \
        "const t=JSON.parse(fs.readFileSync(0,'utf8'));console.log(JSON.stringify(Object.keys(t).map(x=>[window.SAY.name(x),x,t[x]])))"

async def speech(text, voice):
    before, _, after = text.rpartition("|")
    data, starts = b"", []
    async for c in edge_tts.Communicate(before + after, voice, rate="-8%", boundary="WordBoundary").stream():
        if c["type"] == "audio": data += c["data"]
        elif c["type"] == "WordBoundary": starts.append(c["offset"] / 1e7)
    if before:   # MP3 at 48 kbit/s: every frame is 144 bytes and 24 ms, so it can be cut between two frames
        data = data[round(starts[len(before.split())] / 0.024) * 144:]
        assert data[:1] == b"\xff", "not cut at the start of an MP3 frame"
    return data

async def record(gate, name, text, voice):
    async with gate:
        for attempt in range(6):
            try:
                (OUT / (name + ".mp3")).write_bytes(await speech(text, VOICES[voice])); return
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
